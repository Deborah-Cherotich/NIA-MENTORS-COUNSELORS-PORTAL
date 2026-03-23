/* ============================================================
   NIA PORTAL — DASHBOARD JS
   dashboard.js  |  Same folder
   ============================================================ */

/* ============================================================
   STATE
   ============================================================ */
const D = {
  role:        'mentor',
  name:        'Alex Mwangi',
  initials:    'AM',
  activeSection: 'dashboard'
};

/* ============================================================
   BOOT
   ============================================================ */
document.addEventListener('DOMContentLoaded', () => {
  /* Read role from URL — in production read from JWT/session */
  const p = new URLSearchParams(window.location.search);
  D.role = (p.get('role') === 'counsellor') ? 'counsellor' : 'mentor';

  /* In production: read from token
     const token = localStorage.getItem('nia_token');
     const user  = parseJwt(token);
     D.role     = user.role;
     D.name     = user.name;
     D.initials = initials(user.name);
  */

  applyRole();
  buildNav();
  navigateTo('dashboard');
});

/* ============================================================
   ROLE CONFIG
   ============================================================ */
function applyRole() {
  const isMentor = D.role === 'mentor';
  const label    = isMentor ? 'Mentor' : 'Counsellor';

  /* Avatars & names */
  document.querySelectorAll('.js-user-name').forEach(el => el.textContent = D.name);
  document.querySelectorAll('.js-user-initials').forEach(el => el.textContent = D.initials);
  document.querySelectorAll('.js-user-role').forEach(el => el.textContent = label);

  /* Role-specific page titles */
  document.getElementById('dash-welcome').textContent =
    `Welcome back, ${D.name.split(' ')[0]}`;
  document.getElementById('dash-subtitle').textContent =
    isMentor
      ? 'Here\'s an overview of your mentorship activity today.'
      : 'Here\'s an overview of your counselling sessions today.';
}

/* ============================================================
   NAVIGATION
   ============================================================ */
const NAV_MENTOR = [
  {
    group: 'Main',
    items: [
      { id: 'dashboard',    label: 'Dashboard',     icon: 'grid' },
      { id: 'appointments', label: 'Appointments',  icon: 'calendar', badge: 3 },
      { id: 'timeslots',    label: 'Time Slots',    icon: 'clock' },
      { id: 'students',     label: 'My Students',   icon: 'users' },
    ]
  },
  {
    group: 'Profile',
    items: [
      { id: 'profile',      label: 'My Profile',    icon: 'user' },
      { id: 'settings',     label: 'Account',       icon: 'settings' },
    ]
  }
];

const NAV_COUNSELLOR = [
  {
    group: 'Main',
    items: [
      { id: 'dashboard',    label: 'Dashboard',     icon: 'grid' },
      { id: 'appointments', label: 'Appointments',  icon: 'calendar', badge: 2 },
      { id: 'timeslots',    label: 'Time Slots',    icon: 'clock' },
      { id: 'students',     label: 'My Students',   icon: 'users' },
    ]
  },
  {
    group: 'Profile',
    items: [
      { id: 'profile',      label: 'My Profile',    icon: 'user' },
      { id: 'settings',     label: 'Account',       icon: 'settings' },
    ]
  }
];

const ICONS = {
  grid:     `<svg viewBox="0 0 18 18" fill="none"><rect x="2" y="2" width="6" height="6" rx="1" stroke-width="1.6"/><rect x="10" y="2" width="6" height="6" rx="1" stroke-width="1.6"/><rect x="2" y="10" width="6" height="6" rx="1" stroke-width="1.6"/><rect x="10" y="10" width="6" height="6" rx="1" stroke-width="1.6"/></svg>`,
  calendar: `<svg viewBox="0 0 18 18" fill="none"><rect x="2" y="3.5" width="14" height="12" rx="1.5" stroke-width="1.6"/><path d="M2 7.5h14" stroke-width="1.6"/><path d="M6 2v3M12 2v3" stroke-width="1.6" stroke-linecap="round"/><path d="M5.5 11h1.5M8.5 11H10M5.5 13.5h1.5" stroke-width="1.6" stroke-linecap="round"/></svg>`,
  clock:    `<svg viewBox="0 0 18 18" fill="none"><circle cx="9" cy="9" r="7" stroke-width="1.6"/><path d="M9 5.5v4l2.5 2.5" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  users:    `<svg viewBox="0 0 18 18" fill="none"><circle cx="7" cy="6" r="3" stroke-width="1.6"/><path d="M1.5 15c0-3 2.5-5 5.5-5s5.5 2 5.5 5" stroke-width="1.6" stroke-linecap="round"/><path d="M12 3.5c1.657 0 3 1.343 3 3 0 1.42-.98 2.61-2.31 2.92" stroke-width="1.6" stroke-linecap="round"/><path d="M14.5 15c0-1.5-.5-2.9-1.5-3.9" stroke-width="1.6" stroke-linecap="round"/></svg>`,
  user:     `<svg viewBox="0 0 18 18" fill="none"><circle cx="9" cy="6.5" r="3.5" stroke-width="1.6"/><path d="M2.5 16c0-3.5 2.9-6 6.5-6s6.5 2.5 6.5 6" stroke-width="1.6" stroke-linecap="round"/></svg>`,
  settings: `<svg viewBox="0 0 18 18" fill="none"><circle cx="9" cy="9" r="2.5" stroke-width="1.6"/><path d="M9 2v1.5M9 14.5V16M2 9h1.5M14.5 9H16M3.7 3.7l1 1M13.3 13.3l1 1M3.7 14.3l1-1M13.3 4.7l1-1" stroke-width="1.6" stroke-linecap="round"/></svg>`,
  logout:   `<svg viewBox="0 0 18 18" fill="none"><path d="M7 16H3.5A1.5 1.5 0 0 1 2 14.5v-11A1.5 1.5 0 0 1 3.5 2H7" stroke-width="1.6" stroke-linecap="round"/><path d="M12 13l4-4-4-4M16 9H7" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
};

function buildNav() {
  const navConfig = D.role === 'mentor' ? NAV_MENTOR : NAV_COUNSELLOR;
  const container = document.getElementById('sidebar-nav-items');
  container.innerHTML = '';

  navConfig.forEach(group => {
    const label = document.createElement('div');
    label.className = 'nav-group-label';
    label.textContent = group.group;
    container.appendChild(label);

    group.items.forEach(item => {
      const btn = document.createElement('button');
      btn.className    = 'nav-item';
      btn.dataset.page = item.id;
      btn.onclick      = () => navigateTo(item.id);
      btn.innerHTML    = `
        ${ICONS[item.icon] || ''}
        ${item.label}
        ${item.badge ? `<span class="nav-badge">${item.badge}</span>` : ''}
      `;
      container.appendChild(btn);
    });
  });

  /* Bottom nav items */
  const bottom = document.getElementById('sidebar-bottom-items');
  bottom.innerHTML = `
    <button class="nav-item" onclick="navigateTo('settings')">
      ${ICONS.settings} Account Settings
    </button>
    <button class="nav-item" onclick="doLogout()" style="color:#CC4444;">
      ${ICONS.logout} Sign Out
    </button>
  `;
}

function navigateTo(page) {
  D.activeSection = page;

  /* Update nav active states */
  document.querySelectorAll('.nav-item[data-page]').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.page === page);
  });

  /* Show correct section */
  document.querySelectorAll('.section-page').forEach(s => s.classList.remove('active'));
  const target = document.getElementById('page-' + page);
  if (target) target.classList.add('active');

  /* Topbar title */
  const titles = {
    dashboard:    'Dashboard',
    appointments: 'Appointments',
    timeslots:    'Time Slots',
    students:     'My Students',
    profile:      'My Profile',
    settings:     'Account Settings',
  };
  document.getElementById('topbar-title').textContent = titles[page] || page;

  /* Close mobile sidebar */
  closeMobileSidebar();
}

/* ============================================================
   MOBILE SIDEBAR
   ============================================================ */
function openMobileSidebar() {
  document.getElementById('sidebar').classList.add('open');
  document.getElementById('sidebar-overlay').classList.add('open');
}

function closeMobileSidebar() {
  document.getElementById('sidebar').classList.remove('open');
  document.getElementById('sidebar-overlay').classList.remove('open');
}

/* ============================================================
   APPOINTMENT ACTIONS
   ============================================================ */
function approveAppt(id) {
  const row = document.getElementById('appt-' + id);
  if (!row) return;
  const badge = row.querySelector('.badge');
  if (badge) { badge.className = 'badge approved'; badge.innerHTML = `<span></span>Approved`; }
  const btns = row.querySelector('.appt-actions');
  if (btns) btns.innerHTML = `<span style="font-size:0.78rem;color:var(--green);font-weight:600;">✓ Confirmed</span>`;
  /*
   * BACKEND INTEGRATION POINT
   * PATCH /api/appointments/${id}/approve
   */
  console.log('[Nia] Approve appointment', id);
}

function declineAppt(id) {
  const row = document.getElementById('appt-' + id);
  if (!row) return;
  const badge = row.querySelector('.badge');
  if (badge) { badge.className = 'badge cancelled'; badge.innerHTML = `<span></span>Declined`; }
  const btns = row.querySelector('.appt-actions');
  if (btns) btns.innerHTML = `<span style="font-size:0.78rem;color:var(--red);font-weight:600;">✗ Declined</span>`;
  console.log('[Nia] Decline appointment', id);
}

/* ============================================================
   TIME SLOTS
   ============================================================ */
function toggleSlot(el) {
  if (el.classList.contains('booked')) return;
  el.classList.toggle('available');
  const label = el.querySelector('.timeslot-label');
  if (el.classList.contains('available')) {
    label.textContent = 'Available';
    label.style.color = 'var(--green)';
  } else {
    label.textContent = 'Off';
    label.style.color = '';
  }
  /*
   * BACKEND INTEGRATION POINT
   * POST /api/timeslots/toggle  →  { day, time, available }
   */
}

function saveSlots() {
  const slots = [];
  document.querySelectorAll('.timeslot.available').forEach(el => {
    slots.push({ time: el.dataset.time, day: el.dataset.day });
  });
  alert('[Dev] Save ' + slots.length + ' available slots to /api/timeslots/save\n' + JSON.stringify(slots));
}

/* ============================================================
   PROFILE — SHARE
   ============================================================ */
function shareProfile() {
  const url = `${window.location.origin}/profile.html?id=${D.role}-001`;
  if (navigator.clipboard) {
    navigator.clipboard.writeText(url).then(() => alert('Profile link copied to clipboard!'));
  } else {
    prompt('Copy your profile link:', url);
  }
  /*
   * BACKEND INTEGRATION POINT
   * GET /api/profile/share-link  →  { url }
   */
}

/* ============================================================
   ACCOUNT SETTINGS
   ============================================================ */
function saveSettings(e) {
  e.preventDefault();
  const btn = document.getElementById('btn-save-settings');
  btn.disabled    = true;
  btn.textContent = 'Saving…';
  /*
   * BACKEND INTEGRATION POINT
   * PATCH /api/account/update  →  FormData
   */
  setTimeout(() => {
    btn.disabled    = false;
    btn.textContent = 'Save Changes';
    showToast('Account updated successfully.');
  }, 900);
}

function changePassword(e) {
  e.preventDefault();
  const cur = document.getElementById('pw-current').value;
  const nw  = document.getElementById('pw-new').value;
  const cf  = document.getElementById('pw-confirm').value;
  if (!cur || !nw || !cf) { alert('Please fill in all password fields.'); return; }
  if (nw !== cf) { alert('New passwords do not match.'); return; }
  const btn = document.getElementById('btn-change-pw');
  btn.disabled    = true;
  btn.textContent = 'Updating…';
  /*
   * BACKEND INTEGRATION POINT
   * POST /api/account/change-password  →  { current_password, new_password }
   */
  setTimeout(() => {
    btn.disabled    = false;
    btn.textContent = 'Update Password';
    document.getElementById('pw-current').value = '';
    document.getElementById('pw-new').value     = '';
    document.getElementById('pw-confirm').value  = '';
    showToast('Password updated successfully.');
  }, 900);
}

/* ============================================================
   TOAST
   ============================================================ */
function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.style.opacity   = '1';
  t.style.transform = 'translateY(0)';
  setTimeout(() => {
    t.style.opacity   = '0';
    t.style.transform = 'translateY(16px)';
  }, 3000);
}

/* ============================================================
   LOGOUT
   ============================================================ */
function doLogout() {
  if (confirm('Sign out of Nia Portal?')) {
    /*
     * BACKEND INTEGRATION POINT
     * POST /api/auth/logout
     * localStorage.removeItem('nia_token');
     */
    window.location.href = 'login.html';
  }
}