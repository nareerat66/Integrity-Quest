/* ============================================================
   INTEGRITY QUEST — AUTH MODULE
   ============================================================ */

const Auth = {
  USERS_KEY: 'iq_users',
  SESSION_KEY: 'iq_session',

  // Demo accounts pre-loaded
  DEMO_USERS: [
    { id: 'u1', username: 'student1', password: 'demo123', name: 'นักเรียน คนดี', role: 'student', xp: 1250, streak: 7, coins: 340, joinDate: '2026-01-15', progress: { 1: { levels: { 1: 3, 2: 3, mid: 3, 3: 2, 4: 0 }, cardsRead: [1,2,3], complete: false }, 2: { levels: {}, cardsRead: [], complete: false } } },
    { id: 'u2', username: 'admin',    password: 'admin123', name: 'ผู้ดูแลระบบ', role: 'admin',   xp: 9999, streak: 30, coins: 9999, joinDate: '2025-12-01', progress: {} },
    { id: 'u3', username: 'teacher',  password: 'teach123', name: 'อาจารย์ ใจดี', role: 'teacher', xp: 4200, streak: 15, coins: 1200, joinDate: '2026-01-01', progress: {} },
  ],

  init() {
    const existing = localStorage.getItem(this.USERS_KEY);
    if (!existing) {
      localStorage.setItem(this.USERS_KEY, JSON.stringify(this.DEMO_USERS));
    }
  },

  getUsers() {
    return JSON.parse(localStorage.getItem(this.USERS_KEY) || '[]');
  },

  saveUsers(users) {
    localStorage.setItem(this.USERS_KEY, JSON.stringify(users));
  },

  login(username, password) {
    const users = this.getUsers();
    const user = users.find(u => u.username === username && u.password === password);
    if (!user) return { ok: false, msg: 'ชื่อผู้ใช้หรือรหัสผ่านไม่ถูกต้อง' };
    // Update streak
    const today = new Date().toDateString();
    const last  = user.lastLogin;
    if (last !== today) {
      const yesterday = new Date(Date.now() - 86400000).toDateString();
      user.streak = (last === yesterday) ? (user.streak || 0) + 1 : 1;
      user.lastLogin = today;
    }
    localStorage.setItem(this.SESSION_KEY, JSON.stringify(user));
    this._updateUser(user);
    return { ok: true, user };
  },

  register(username, password, name) {
    const users = this.getUsers();
    if (users.find(u => u.username === username))
      return { ok: false, msg: 'ชื่อผู้ใช้นี้มีอยู่แล้ว' };
    if (username.length < 3)
      return { ok: false, msg: 'ชื่อผู้ใช้ต้องมีอย่างน้อย 3 ตัวอักษร' };
    if (password.length < 6)
      return { ok: false, msg: 'รหัสผ่านต้องมีอย่างน้อย 6 ตัวอักษร' };
    if (!name.trim())
      return { ok: false, msg: 'กรุณากรอกชื่อแสดง' };
    const user = {
      id: 'u' + Date.now(),
      username, password, name,
      role: 'student', xp: 0, streak: 1, coins: 50,
      joinDate: new Date().toISOString().split('T')[0],
      lastLogin: new Date().toDateString(),
      progress: {},
      avatar: { hat: '🎓', body: '👕', weapon: '⚔️' }
    };
    users.push(user);
    this.saveUsers(users);
    localStorage.setItem(this.SESSION_KEY, JSON.stringify(user));
    return { ok: true, user };
  },

  getSession() {
    const s = localStorage.getItem(this.SESSION_KEY);
    return s ? JSON.parse(s) : null;
  },

  logout() {
    localStorage.removeItem(this.SESSION_KEY);
    window.location.href = 'index.html';
  },

  requireAuth() {
    const s = this.getSession();
    if (!s) { window.location.href = 'index.html'; return null; }
    return s;
  },

  _updateUser(updated) {
    const users = this.getUsers();
    const idx = users.findIndex(u => u.id === updated.id);
    if (idx >= 0) { users[idx] = updated; this.saveUsers(users); }
    localStorage.setItem(this.SESSION_KEY, JSON.stringify(updated));
  },

  addXP(amount) {
    const user = this.getSession();
    if (!user) return;
    user.xp = (user.xp || 0) + amount;
    user.coins = (user.coins || 0) + Math.floor(amount / 5);
    this._updateUser(user);
    return user;
  },

  saveProgress(unitId, levelKey, stars) {
    const user = this.getSession();
    if (!user) return;
    if (!user.progress) user.progress = {};
    if (!user.progress[unitId]) user.progress[unitId] = { levels: {}, cardsRead: [], complete: false };
    const prev = user.progress[unitId].levels[levelKey] || 0;
    user.progress[unitId].levels[levelKey] = Math.max(prev, stars);
    // Check unit complete
    const done = ['1','2','mid','3','4','final'];
    user.progress[unitId].complete = done.every(k => (user.progress[unitId].levels[k] || 0) > 0);
    this._updateUser(user);
    return user;
  },

  markCardRead(unitId, cardIdx) {
    const user = this.getSession();
    if (!user) return;
    if (!user.progress) user.progress = {};
    if (!user.progress[unitId]) user.progress[unitId] = { levels: {}, cardsRead: [], complete: false };
    if (!user.progress[unitId].cardsRead.includes(cardIdx))
      user.progress[unitId].cardsRead.push(cardIdx);
    this._updateUser(user);
  },

  getUnitProgress(unitId) {
    const user = this.getSession();
    if (!user || !user.progress || !user.progress[unitId]) return null;
    return user.progress[unitId];
  },

  getLeaderboard() {
    const users = this.getUsers();
    return users
      .filter(u => u.role === 'student')
      .sort((a, b) => (b.xp || 0) - (a.xp || 0))
      .slice(0, 10)
      .map((u, i) => ({ rank: i+1, name: u.name, xp: u.xp || 0, id: u.id }));
  },

  getStats() {
    const users = this.getUsers();
    return {
      total: users.filter(u => u.role === 'student').length,
      active: users.filter(u => u.xp > 0).length,
    };
  }
};

// Initialize on load
Auth.init();
