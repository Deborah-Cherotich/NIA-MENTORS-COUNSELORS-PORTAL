/* ============================================================
   NIA PORTAL — LOGIN JS
   login.js  |  Same folder
   ============================================================ */

let activeTab = 'login';

/* ---- Tab switching ---- */
function switchTab(tab) {
  activeTab = tab;
  document.querySelectorAll('.auth-tab').forEach(b =>
    b.classList.toggle('active', b.dataset.tab === tab));
  document.querySelectorAll('.auth-panel').forEach(p =>
    p.classList.toggle('active', p.id === 'panel-' + tab));
}

/* ---- Password toggle ---- */
function togglePw(id, btn) {
  const el = document.getElementById(id);
  el.type  = el.type === 'password' ? 'text' : 'password';
  btn.textContent = el.type === 'password' ? 'SHOW' : 'HIDE';
}

/* ============================================================
   LOGIN SUBMIT
   BACKEND INTEGRATION:
   POST /api/auth/login  →  { email, password }
   Response: { success, role: 'mentor'|'counsellor', token }
   On success → redirect to dashboard.html?role=<role>
   ============================================================ */
function handleLogin(e) {
  e.preventDefault();
  const email    = document.getElementById('l-email').value.trim();
  const password = document.getElementById('l-password').value;
  const btn      = document.getElementById('btn-login');

  if (!email || !password) {
    showLoginError('Please enter your email and password.');
    return;
  }

  hideLoginError();
  btn.disabled    = true;
  btn.textContent = 'Signing in…';

  /* ------ Replace this block with real fetch ------ */
  setTimeout(() => {
    btn.disabled    = false;
    btn.textContent = 'Sign In';

    /* Simulate role detection — backend will return real role */
    const simulatedRole = email.includes('counsellor') ? 'counsellor' : 'mentor';
    window.location.href = `dashboard.html?role=${simulatedRole}`;

    /* Real implementation:
    fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    })
    .then(r => r.json())
    .then(d => {
      if (d.success) {
        localStorage.setItem('nia_role',  d.role);
        localStorage.setItem('nia_token', d.token);
        localStorage.setItem('nia_name',  d.name);
        window.location.href = 'dashboard.html?role=' + d.role;
      } else {
        showLoginError(d.message || 'Invalid email or password.');
      }
    })
    .catch(() => showLoginError('Network error. Please try again.'))
    .finally(() => { btn.disabled = false; btn.textContent = 'Sign In'; });
    */
  }, 1000);
}

function showLoginError(msg) {
  const el   = document.getElementById('login-error');
  const span = el.querySelector('span');
  if (span) span.textContent = msg;
  else el.textContent = msg;
  el.style.display = 'flex';
}
function hideLoginError() {
  document.getElementById('login-error').style.display = 'none';
}

/* ============================================================
   SIGN UP SUBMIT
   BACKEND INTEGRATION:
   POST /api/auth/signup  →  { full_name, email, password, role }
   On success → redirect to register.html?role=<role>
   ============================================================ */
function handleSignup(e) {
  e.preventDefault();
  const name     = document.getElementById('s-name').value.trim();
  const email    = document.getElementById('s-email').value.trim();
  const pw       = document.getElementById('s-password').value;
  const confirm  = document.getElementById('s-confirm').value;
  const role     = document.querySelector('input[name="s-role"]:checked')?.value;
  const btn      = document.getElementById('btn-signup');

  if (!name || !email || !pw) { showSignupError('Please fill in all fields.'); return; }
  if (pw !== confirm)          { showSignupError('Passwords do not match.'); return; }
  if (!role)                   { showSignupError('Please select your role.'); return; }
  if (pw.length < 8)           { showSignupError('Password must be at least 8 characters.'); return; }

  hideSignupError();
  btn.disabled    = true;
  btn.textContent = 'Creating account…';

  setTimeout(() => {
    btn.disabled    = false;
    btn.textContent = 'Create Account';
    window.location.href = `register.html?role=${role}`;

    /* Real implementation:
    fetch('/api/auth/signup', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ full_name: name, email, password: pw, role })
    })
    .then(r => r.json())
    .then(d => {
      if (d.success) window.location.href = 'register.html?role=' + role;
      else showSignupError(d.message || 'Account creation failed.');
    })
    .catch(() => showSignupError('Network error. Please try again.'))
    .finally(() => { btn.disabled = false; btn.textContent = 'Create Account'; });
    */
  }, 1000);
}

function showSignupError(msg) {
  const el   = document.getElementById('signup-error');
  const span = el.querySelector('span');
  if (span) span.textContent = msg;
  else el.textContent = msg;
  el.style.display = 'flex';
}
function hideSignupError() {
  document.getElementById('signup-error').style.display = 'none';
}

/* ---- Role pill selection ---- */
function selectRole(role) {
  document.querySelectorAll('.role-pill').forEach(p =>
    p.classList.toggle('selected', p.dataset.role === role));
  document.querySelector(`input[name="s-role"][value="${role}"]`).checked = true;
}