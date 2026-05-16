/* ============================================================
   LOGIN PAGE — JavaScript
   ============================================================ */

// Redirect if already logged in
(function () {
  const s = Auth.getSession();
  if (s) {
    window.location.href = s.role === 'admin' ? 'admin.html' : 'map.html';
  }
})();

function switchTab(tab) {
  const loginForm = document.getElementById('login-form');
  const regForm   = document.getElementById('register-form');
  const demoHint  = document.getElementById('demo-hint');
  const tabLogin  = document.getElementById('tab-login');
  const tabReg    = document.getElementById('tab-register');
  hideError();
  if (tab === 'login') {
    loginForm.style.display = '';
    regForm.style.display   = 'none';
    demoHint.style.display  = '';
    tabLogin.classList.add('active');
    tabReg.classList.remove('active');
  } else {
    loginForm.style.display = 'none';
    regForm.style.display   = '';
    demoHint.style.display  = 'none';
    tabLogin.classList.remove('active');
    tabReg.classList.add('active');
  }
}

function handleLogin(e) {
  e.preventDefault();
  hideError();
  const btn = document.getElementById('login-btn');
  const username = document.getElementById('login-username').value.trim();
  const password = document.getElementById('login-password').value;
  btn.classList.add('loading');
  setTimeout(() => {
    const result = Auth.login(username, password);
    btn.classList.remove('loading');
    if (!result.ok) {
      showError(result.msg);
      return;
    }
    showToast('ยินดีต้อนรับ! ' + result.user.name + ' 🎉', 'success');
    setTimeout(() => {
      window.location.href = result.user.role === 'admin' ? 'admin.html' : 'map.html';
    }, 800);
  }, 600);
}

function handleRegister(e) {
  e.preventDefault();
  hideError();
  const btn      = document.getElementById('reg-btn');
  const name     = document.getElementById('reg-name').value.trim();
  const username = document.getElementById('reg-username').value.trim();
  const password = document.getElementById('reg-password').value;
  btn.classList.add('loading');
  setTimeout(() => {
    const result = Auth.register(username, password, name);
    btn.classList.remove('loading');
    if (!result.ok) {
      showError(result.msg);
      return;
    }
    showToast('สมัครสมาชิกสำเร็จ! ยินดีต้อนรับ 🎊', 'success');
    setTimeout(() => {
      window.location.href = 'map.html';
    }, 800);
  }, 600);
}

function togglePw() {
  const inp = document.getElementById('login-password');
  const btn = document.getElementById('toggle-pw');
  if (inp.type === 'password') {
    inp.type = 'text';
    btn.textContent = '🙈';
  } else {
    inp.type = 'password';
    btn.textContent = '👁️';
  }
}

function showForgot() {
  showToast('💡 ติดต่อผู้ดูแลระบบเพื่อรีเซ็ตรหัสผ่าน', 'info');
}

function showError(msg) {
  const el = document.getElementById('error-msg');
  el.textContent = '⚠️ ' + msg;
  el.classList.add('show');
}
function hideError() {
  const el = document.getElementById('error-msg');
  el.classList.remove('show');
}

function showToast(msg, type = 'success') {
  const container = document.getElementById('toast-container');
  const toast = document.createElement('div');
  const icons = { success: '✅', error: '❌', info: 'ℹ️', warn: '⚠️' };
  toast.className = `toast toast-${type === 'success' ? '' : type}`;
  toast.innerHTML = `<span class="toast-icon">${icons[type] || '✅'}</span><span>${msg}</span>`;
  container.appendChild(toast);
  setTimeout(() => toast.remove(), 3000);
}
