/* ============================================================
   MAP PAGE — JavaScript
   ============================================================ */

const UNITS = [
  { id:1,  icon:'🏛️', name:'รู้จักความซื่อสัตย์', color:'blue',   desc:'พื้นฐานคุณธรรมและจริยธรรม' },
  { id:2,  icon:'🚫', name:'การทุจริตคืออะไร',    color:'red',    desc:'ประเภทและผลกระทบของการทุจริต' },
  { id:3,  icon:'⚖️', name:'กฎหมายป้องกันทุจริต', color:'purple', desc:'กฎหมาย ป.ป.ช. และหน่วยงาน' },
  { id:4,  icon:'💡', name:'ผลประโยชน์ทับซ้อน',   color:'orange', desc:'การระบุและหลีกเลี่ยงความขัดแย้ง' },
  { id:5,  icon:'📢', name:'การแจ้งเบาะแส',        color:'green',  desc:'ช่องทางและความกล้าหาญในการรายงาน' },
  { id:6,  icon:'🏢', name:'ธรรมาภิบาลองค์กร',     color:'blue',   desc:'หลักบริหารจัดการที่ดี' },
  { id:7,  icon:'🌐', name:'ทุจริตในระดับโลก',     color:'purple', desc:'มาตรฐานและอนุสัญญาสากล' },
  { id:8,  icon:'📊', name:'ความโปร่งใส',           color:'orange', desc:'การเปิดเผยข้อมูลและความรับผิดชอบ' },
  { id:9,  icon:'🤝', name:'วัฒนธรรมคุณธรรม',      color:'green',  desc:'สร้างสังคมซื่อสัตย์ยั่งยืน' },
  { id:10, icon:'🎓', name:'ภารกิจสุดท้าย',        color:'yellow', desc:'ทดสอบความรู้ทั้งหมด' },
];

const COLOR_MAP = {
  blue:   { bg:'linear-gradient(135deg,#4A90D9,#2B6CB0)', border:'#2B6CB0', shadow:'#1A4F8A' },
  red:    { bg:'linear-gradient(135deg,#FC8181,#E53E3E)', border:'#E53E3E', shadow:'#9B2C2C' },
  purple: { bg:'linear-gradient(135deg,#B794F4,#805AD5)', border:'#805AD5', shadow:'#553C9A' },
  orange: { bg:'linear-gradient(135deg,#FFB56B,#F6893A)', border:'#F6893A', shadow:'#E07320' },
  green:  { bg:'linear-gradient(135deg,#68D391,#38A169)', border:'#38A169', shadow:'#276749' },
  yellow: { bg:'linear-gradient(135deg,#F6E05E,#ECC94B)', border:'#ECC94B', shadow:'#B7791F' },
};

let currentUser = null;

document.addEventListener('DOMContentLoaded', () => {
  currentUser = Auth.requireAuth();
  if (!currentUser) return;
  renderNav();
  renderUnits();
  renderLeaderboard();
  checkDailyQuests();
});

function renderNav() {
  const u = currentUser;
  document.getElementById('user-initial').textContent = u.name.charAt(0).toUpperCase();
  document.getElementById('user-name').textContent    = u.name;
  document.getElementById('streak-val').textContent   = u.streak || 0;
  document.getElementById('coin-val').textContent     = (u.coins || 0).toLocaleString();
  document.getElementById('xp-val').textContent       = (u.xp || 0).toLocaleString();

  // Profile sidebar
  document.getElementById('profile-avatar').textContent = u.name.charAt(0).toUpperCase();
  document.getElementById('profile-name').textContent   = u.name;
  document.getElementById('profile-sub').textContent    = 'เลเวล ' + calcLevel(u.xp || 0);
  document.getElementById('stat-streak').textContent    = u.streak || 0;
  document.getElementById('stat-coins').textContent     = (u.coins || 0).toLocaleString();

  const xpPct = Math.min(((u.xp || 0) % 500) / 500 * 100, 100);
  document.getElementById('profile-xp-bar').style.width = xpPct + '%';
  document.getElementById('profile-xp-text').textContent = (u.xp || 0) + ' XP';
  document.getElementById('profile-level-text').textContent = 'เลเวล ' + calcLevel(u.xp || 0);
}

function calcLevel(xp) { return Math.floor(xp / 500) + 1; }

function renderUnits() {
  const container = document.getElementById('unit-nodes');
  const progress  = currentUser.progress || {};
  let totalComplete = 0;
  let totalLevels   = 0;

  container.innerHTML = '';
  UNITS.forEach((unit, idx) => {
    const unitProg  = progress[unit.id];
    const isFirst   = idx === 0;
    const prevDone  = idx === 0 || (progress[UNITS[idx-1].id] && progress[UNITS[idx-1].id].complete);
    const isLocked  = !isFirst && !prevDone;
    const isComplete= unitProg && unitProg.complete;
    const isActive  = !isLocked && !isComplete;

    // Count levels for overall progress
    const done = unitProg ? Object.values(unitProg.levels || {}).filter(s => s > 0).length : 0;
    totalComplete += done;
    totalLevels   += 5;
    if (isComplete) document.getElementById('stat-units') && (document.getElementById('stat-units').textContent = parseInt(document.getElementById('stat-units').textContent || 0) + 1);

    const col = COLOR_MAP[unit.color] || COLOR_MAP.blue;
    let circleClass = isLocked ? 'locked' : isComplete ? 'complete' : (idx === 0 || isActive) ? 'active' : '';
    let circleStyle = '';
    if (!isLocked && !isComplete) {
      circleStyle = `background:${col.bg};border-color:${col.border};box-shadow:0 4px 0 ${col.shadow};`;
    }
    if (isComplete) {
      circleStyle = '';
    }

    const stars = unitProg ? Object.values(unitProg.levels || {}).reduce((s,v)=>s+v,0) : 0;
    const starsMax = 25;
    const starsDisplay = isComplete ? '⭐'.repeat(Math.min(Math.round(stars/starsMax*3),3)) : '';

    const node = document.createElement('div');
    node.className = 'unit-node animate-fadeIn';
    node.style.animationDelay = (idx * 0.06) + 's';
    node.innerHTML = `
      <div class="unit-circle ${circleClass}" style="${circleStyle}" onclick="${isLocked ? 'showLockedMsg()' : `openUnit(${unit.id})`}">
        ${isComplete ? `<div class="unit-icon" style="color:white">✅</div>` :
          isLocked   ? `<div class="unit-icon">🔒</div>` :
          `<div class="unit-icon">${unit.icon}</div><div class="unit-number" style="color:white;font-size:.7rem">บทที่ ${unit.id}</div>`}
        ${!isLocked && !isComplete ? `<div class="unit-chest" style="animation-delay:${idx*.3}s">✨</div>` : ''}
      </div>
      <div class="unit-label">
        <div class="unit-num">บทที่ ${unit.id}</div>
        <div class="unit-name">${unit.name}</div>
        ${starsDisplay ? `<div style="font-size:.75rem">${starsDisplay}</div>` : ''}
        ${isComplete ? `<span class="badge badge-green" style="font-size:.65rem">สำเร็จ</span>` : ''}
        ${isLocked   ? `<span class="badge badge-blue" style="font-size:.65rem">ล็อค</span>` : ''}
      </div>
    `;
    container.appendChild(node);
  });

  // Overall progress
  const pct = Math.round(totalComplete / totalLevels * 100);
  document.getElementById('overall-pct').textContent = pct + '%';
  document.getElementById('overall-bar').style.width  = pct + '%';
}

function renderLeaderboard() {
  const list = document.getElementById('leaderboard-list');
  const lb   = Auth.getLeaderboard();
  const rankIcons = ['🥇','🥈','🥉'];
  list.innerHTML = lb.slice(0,5).map((p,i) => {
    const isMe = p.id === currentUser.id;
    const rankClass = i === 0 ? 'gold' : i === 1 ? 'silver' : i === 2 ? 'bronze' : '';
    const colors = ['#F6893A','#4A90D9','#38A169','#805AD5','#ED64A6'];
    return `
      <div class="lb-item ${isMe ? 'me' : ''}">
        <div class="lb-rank ${rankClass}">${rankIcons[i] || p.rank}</div>
        <div class="lb-avatar" style="background:${colors[i%colors.length]}">${p.name.charAt(0)}</div>
        <div class="lb-name">${p.name} ${isMe ? '(คุณ)' : ''}</div>
        <div class="lb-score">${p.xp.toLocaleString()} XP</div>
      </div>`;
  }).join('');
  if (!lb.length) list.innerHTML = '<div style="text-align:center;color:var(--text-light);font-size:.85rem;padding:1rem">ยังไม่มีข้อมูล</div>';
}

function checkDailyQuests() {
  const prog = currentUser.progress || {};
  const hasPlayed = Object.values(prog).some(u => Object.keys(u.levels || {}).length > 0);
  const hasRead   = Object.values(prog).some(u => (u.cardsRead || []).length > 0);
  const has3stars = Object.values(prog).some(u => Object.values(u.levels || {}).some(s => s === 3));
  if (hasPlayed) document.getElementById('q1').textContent = '✅';
  if (hasRead)   document.getElementById('q2').textContent = '✅';
  if (has3stars) document.getElementById('q3').textContent = '✅';
}

function openUnit(unitId) {
  const unit = UNITS.find(u => u.id === unitId);
  if (!unit) return;
  window.location.href = `unit.html?unit=${unitId}`;
}

function showLockedMsg() {
  showToastGlobal('🔒 ทำบทก่อนหน้าให้สำเร็จก่อนนะ!', 'warn');
}

function toggleUserMenu() {
  const m = document.getElementById('user-menu');
  m.style.display = m.style.display === 'none' ? 'block' : 'none';
  if (currentUser && m.style.display === 'block') {
    document.getElementById('menu-user-info').textContent = currentUser.name + ' · ' + currentUser.xp + ' XP';
  }
}
document.addEventListener('click', (e) => {
  const btn  = document.getElementById('user-btn');
  const menu = document.getElementById('user-menu');
  if (!btn.contains(e.target) && !menu.contains(e.target)) {
    menu.style.display = 'none';
  }
});

function closeUnitModal(e) {
  if (!e || e.target.classList.contains('modal-overlay')) {
    document.getElementById('unit-modal').style.display = 'none';
  }
}

function showToastGlobal(msg, type = 'success') {
  const container = document.getElementById('toast-container');
  const toast = document.createElement('div');
  const icons = { success:'✅', error:'❌', info:'ℹ️', warn:'⚠️' };
  toast.className = `toast toast-${type === 'success' ? '' : type}`;
  toast.innerHTML = `<span class="toast-icon">${icons[type]||'✅'}</span><span>${msg}</span>`;
  container.appendChild(toast);
  setTimeout(() => toast.remove(), 3500);
}
