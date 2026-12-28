// ============================================================================
// 1. AUTHENTICATION GUARD (Preserves existing Sunlo JWT verification)
// ============================================================================
(function () {
  try {
    const jwt = JSON.parse(localStorage.getItem('sunlo.jwt') || '""');
    const payload = JSON.parse(decodeURIComponent(atob(jwt.split('.')[1])));
    if (!(payload.exp > Date.now() / 1000)) throw 0;
  } catch (e) {
    location.replace('login.html');
  }
})();

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

const lsGet = (k, d) => {
  try {
    return JSON.parse(localStorage.getItem(k)) ?? d;
  } catch (e) {
    return d;
  }
};
const lsSet = (k, v) => {
  try {
    localStorage.setItem(k, JSON.stringify(v));
  } catch (e) {}
};
const esc = s =>
  String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

const I = {
  play: ['f', 'M8 5v14l11-7z'],
  pause: ['f', 'M6 5h4v14H6zM14 5h4v14h-4z'],
  next: ['f', 'M6 18l8.5-6L6 6zM16 6h2v12h-2z'],
  prev: ['f', 'M18 6v12l-8.5-6zM6 6h2v12H6z'],
  heart: [
    '',
    'M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z'
  ],
  home: ['', 'M3 11l9-8 9 8v9a1 1 0 01-1 1h-5v-6H9v6H4a1 1 0 01-1-1z'],
  mix: ['', 'M12 3l1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2z'],
  pls: ['', 'M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01'],
  hist: ['', 'M12 7v5l3 2M21 12a9 9 0 11-18 0 9 9 0 0118 0z'],
  gear: [
    '',
    'M12 15a3 3 0 100-6 3 3 0 000 6zM19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 01-2.83 2.83l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09a1.65 1.65 0 00-1-1.51 1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l.06-.06a1.65 1.65 0 00.33-1.82 1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09a1.65 1.65 0 001.51-1 1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06a1.65 1.65 0 001.82.33H9a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06a1.65 1.65 0 00-.33 1.82V9c.26.6.77 1.02 1.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z'
  ],
  down: ['', 'M6 9l6 6 6-6'],
  x: ['', 'M6 6l12 12M18 6L6 18'],
  sun: [
    '',
    'M12 16a4 4 0 100-8 4 4 0 000 8zM12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5L19 19M5 19l1.5-1.5M17.5 6.5L19 5'
  ],
  moon: ['', 'M21 12.8A9 9 0 1111.2 3a7 7 0 009.8 9.8z']
};
I.fav = I.heart;

const ic = (n, fill) =>
  `<svg class="${I[n][0]}" viewBox="0 0 24 24"${fill ? ' style="fill:currentColor"' : ''}><path d="${I[n][1]}"/></svg>`;

const S = [
  ['Golden Hour Drive', 'Nira Vale', 'Neon Roads', 222, 'Happy', 0.8, 38, 10],
  ['Midnight Rain', 'Kabir Moon', 'Quiet Hours', 245, 'Chill', 0.25, 172, 192],
  ['Deep Focus', 'Aria Lane', 'Flow State', 198, 'Focus', 0.4, 140, 165],
  ['Run It Up', 'Dev Rayan', 'Adrenaline', 176, 'Workout', 0.95, 4, 28],
  ['Slow Dance', 'Meera & Co', 'Velvet', 230, 'Romantic', 0.35, 345, 12],
  ['Lullaby Sky', 'Sana Ora', 'Dreamfall', 302, 'Sleep', 0.1, 20, 345],
  ['Friday Lights', 'The Parallels', 'Afterparty', 201, 'Party', 0.9, 30, 350],
  ['Sunlit Window', 'Nira Vale', 'Neon Roads', 213, 'Chill', 0.3, 46, 20]
].map((a, i) => ({
  id: i, title: a[0], artist: a[1], album: a[2], dur: a[3], mood: a[4], en: a[5], h1: a[6], h2: a[7]
}));

const SC = {
  'Neon Roads': '<circle cx="50" cy="44" r="21" fill="#fff" opacity=".92"/><g fill="#000" opacity=".22"><rect y="40" width="100" height="3"/><rect y="47" width="100" height="2"/><rect y="53" width="100" height="1.5"/></g><path d="M0 100V58h100v42z" fill="#000" opacity=".4"/><path d="M42 58h16l22 42H20z" fill="#000" opacity=".6"/><path d="M50 61v6M50 73v8M50 88v12" stroke="#fff" stroke-width="2"/>',
  'Quiet Hours': '<g fill="#fff" opacity=".22"><circle cx="30" cy="38" r="12"/><circle cx="44" cy="34" r="14"/><circle cx="58" cy="40" r="10"/><rect x="22" y="38" width="44" height="12" rx="6"/></g><path d="M74 14a14 14 0 1 0 10 24a11 11 0 1 1-10-24z" fill="#fff" opacity=".92"/><g stroke="#fff" stroke-width="1.5" opacity=".5" stroke-linecap="round"><path d="M20 58l-4 12M35 66l-4 12M50 58l-4 12M65 68l-4 12M80 58l-4 12M28 84l-4 12M58 86l-4 12M86 82l-4 12"/></g>',
  'Flow State': '<circle cx="50" cy="24" r="8" fill="#fff"/><g fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round"><path d="M0 46q12-18 25 0t25 0 25 0 25 0" opacity=".9"/><path d="M0 62q12-18 25 0t25 0 25 0 25 0" opacity=".6"/><path d="M0 78q12-18 25 0t25 0 25 0 25 0" opacity=".35"/></g>',
  'Adrenaline': '<g stroke="#fff" opacity=".22" stroke-width="4"><path d="M-10 90L60 20M10 105L90 25M40 105l60-60"/></g><path d="M58 6L22 56h23l-7 38 40-54H55z" fill="#fff" opacity=".96"/>',
  'Velvet': '<g fill="#fff" opacity=".3"><circle cx="38" cy="50" r="25"/><circle cx="62" cy="50" r="25"/></g><path d="M50 70c-15-9-22-17-22-25a11 11 0 0 1 22-4 11 11 0 0 1 22 4c0 8-7 16-22 25z" fill="#fff"/>',
  'Dreamfall': '<g fill="#fff"><circle cx="18" cy="22" r="1.5"/><circle cx="42" cy="12" r="1"/><circle cx="84" cy="22" r="1.7"/><circle cx="50" cy="38" r="1"/><circle cx="10" cy="46" r="1"/></g><path d="M66 12a13 13 0 1 0 9 22a10 10 0 1 1-9-22z" fill="#fff" opacity=".93"/><path d="M0 100V70l24-20 20 16 22-26 34 30v30z" fill="#000" opacity=".3"/><path d="M0 100V84l30-16 26 14 44-18v36z" fill="#000" opacity=".5"/>',
  'Afterparty': '<path d="M50 0v22" stroke="#fff" stroke-width="1.6"/><circle cx="50" cy="46" r="25" fill="#fff" opacity=".92"/><g stroke="#000" stroke-opacity=".25" stroke-width="1.2" fill="none"><path d="M25 46h50M50 21v50M31 32q19 8 38 0M31 60q19-8 38 0"/></g><g fill="#fff"><path d="M16 78l3 7 7 3-7 3-3 7-3-7-7-3 7-3z"/><path d="M82 68l2 5 5 2-5 2-2 5-2-5-5-2 5-2z"/><circle cx="72" cy="90" r="2"/></g>'
};

const bg = s => `background:radial-gradient(circle at 25% 20%,rgba(255,255,255,.35),transparent 45%),linear-gradient(135deg,hsl(${s.h1} 85% 58%),hsl(${s.h2} 80% 32%))`;
const L = s => S.find(x => x.album == s.album) || S[0];
const cv = a => `<svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${SC[a] || ''}</svg>`;
const art = s => `<div class="art" style="${bg(L(s))}">${cv(s.album)}</div>`;
const fmt = t => Math.floor(t / 60) + ':' + String(Math.floor(t % 60)).padStart(2, '0');

// ============================================================================
// 2. STATE & INITIALIZATION
// ============================================================================
const storedUser = lsGet('sunlo.user', { name: 'Sunlo User', email: 'you@example.com' });
if (!storedUser.username) {
  storedUser.username = '@' + (storedUser.email.split('@')[0] || 'sunlouser').toLowerCase().replace(/[^a-z0-9_]/g, '');
}
if (!storedUser.memberSince) {
  storedUser.memberSince = 'November 2026';
  lsSet('sunlo.user', storedUser);
}

const rawDownloads = lsGet('sunlo.downloads', []);
const validDownloads = Array.isArray(rawDownloads)
  ? rawDownloads.filter(item => item && typeof item.id === 'number' && S[item.id])
  : [];

const St = {
  user: storedUser,
  pls: lsGet('sunlo.pls', [{ name: 'Late Night Drive', ids: [1, 5, 7] }, { name: 'Gym Energy', ids: [3, 6, 0] }]),
  downloads: validDownloads,
  cur: 1,
  playing: false,
  t: 0,
  vol: 60,
  mode: 'auto',
  liked: new Set(lsGet('sunlo.liked', [0, 4])),
  modalAction: null
};

const hr = () => new Date().getHours();
const cur = () => S[St.cur];

let toastTimer = null;
function notify(msg, isError = false) {
  const el = $('#toast');
  if (!el) return;
  el.textContent = msg;
  el.classList.toggle('err', isError);
  el.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { el.hidden = true; }, 3200);
}

// ============================================================================
// 3. TAB SWITCHING
// ============================================================================
function switchTab(tabName) {
  $$('.tab').forEach(btn => {
    const active = btn.dataset.tab === tabName;
    btn.classList.toggle('on', active);
    btn.setAttribute('aria-selected', String(active));
  });
  $$('.panel').forEach(panel => {
    panel.hidden = panel.id !== `panel-${tabName}`;
  });
}

// ============================================================================
// 4. ACCOUNT & PROFILE
// ============================================================================
function syncProfileUI() {
  const u = St.user;
  const initial = (u.name.trim()[0] || 'S').toUpperCase();
  const avatarMarkup = u.photo ? `<img src="${u.photo}" alt="${esc(u.name)}">` : initial;

  $('#av').innerHTML = avatarMarkup;
  $('#hero-avatar').innerHTML = avatarMarkup;
  $('#btn-remove-photo').hidden = !u.photo;

  $('#hero-name').textContent = u.name;
  $('#hero-username').textContent = u.username;
  $('#hero-email').textContent = u.email;
  $('#hero-since').textContent = u.memberSince;

  $('#ro-name').textContent = u.name;
  $('#ro-username').textContent = u.username;
  $('#ro-email').textContent = u.email;
  $('#ro-since').textContent = u.memberSince;

  $('#inp-name').value = u.name;
  $('#inp-username').value = u.username;
  $('#inp-email').value = u.email;
}

function toggleEditProfile(editing) {
  $('#profile-readonly').hidden = editing;
  $('#profile-form').hidden = !editing;
  $('#btn-edit-toggle').hidden = editing;
  if (editing) $('#inp-name').focus();
}

function uploadPhoto(file) {
  if (!file) return;
  if (!file.type.startsWith('image/')) {
    notify('Please select a JPG, PNG, or WebP image.', true);
    return;
  }
  if (file.size > 2 * 1024 * 1024) {
    notify('Image must be under 2 MB.', true);
    return;
  }
  const reader = new FileReader();
  reader.onload = () => {
    St.user.photo = reader.result;
    lsSet('sunlo.user', St.user);
    syncProfileUI();
    notify('Profile photo updated.');
  };
  reader.readAsDataURL(file);
}

function removePhoto() {
  delete St.user.photo;
  lsSet('sunlo.user', St.user);
  $('#photo-input').value = '';
  syncProfileUI();
  notify('Profile photo removed.');
}

function submitProfile(e) {
  e.preventDefault();
  const name = $('#inp-name').value.trim();
  let username = $('#inp-username').value.trim();
  const email = $('#inp-email').value.trim();

  if (!name || !username || !email) {
    notify('All profile fields are required.', true);
    return;
  }
  if (!/^\S+@\S+\.\S+$/.test(email)) {
    notify('Enter a valid email address.', true);
    return;
  }
  if (!username.startsWith('@')) username = '@' + username;

  St.user.name = name;
  St.user.username = username;
  St.user.email = email;
  lsSet('sunlo.user', St.user);

  syncProfileUI();
  toggleEditProfile(false);
  notify('Profile updated.');
}

// ============================================================================
// 5. APPEARANCE & THEME
// ============================================================================
function setTheme(theme) {
  const mode = theme === 'light' ? 'light' : 'dark';
  document.documentElement.dataset.theme = mode;
  lsSet('sunlo.theme', mode);

  const th = $('#th');
  th.innerHTML = ic(mode === 'dark' ? 'moon' : 'sun');
  th.setAttribute('aria-pressed', mode === 'dark');

  $$('[data-theme-pick]').forEach(card => {
    card.setAttribute('aria-checked', String(card.dataset.themePick === mode));
  });
  $('#accent-readout').textContent =
    mode === 'dark' ? 'Accent: #FFB703' : 'Accent: #E59B00';
}

// ============================================================================
// 6. DOWNLOADS
// ============================================================================
function syncDownloadsUI() {
  const n = St.downloads.length;
  $('#tab-dl-count').textContent = n;
  $('#dl-subtitle').textContent = `${n} ${n === 1 ? 'song' : 'songs'} saved offline`;
  $('#btn-clear-dl').hidden = n === 0;

  if (!n) {
    $('#dl-container').innerHTML = `
      <div class="empty">
        No downloaded songs yet. Songs downloaded for offline listening will appear here.
      </div>`;
    return;
  }

  $('#dl-container').innerHTML = St.downloads
    .map((item, idx) => {
      const s = S[item.id];
      const sizeTag = item.size ? `<span class="size-tag">${esc(item.size)}</span>` : '<span></span>';
      return `
        <div class="dl-item">
          <div data-play="${s.id}" style="display:contents">
            ${art(s)}
            <span class="dl-info">
              <b class="tt">${s.title}</b>
              <small class="tt">${s.artist}</small>
            </span>
          </div>
          ${sizeTag}
          <small class="al">${s.album}</small>
          <button type="button" class="ib" data-rm-dl="${idx}" aria-label="Remove ${s.title}" title="Remove download">
            ${ic('x')}
          </button>
        </div>`;
    })
    .join('');
}

function removeDownload(idx) {
  St.downloads.splice(idx, 1);
  lsSet('sunlo.downloads', St.downloads);
  syncDownloadsUI();
  notify('Download removed.');
}

function clearDownloads() {
  St.downloads = [];
  lsSet('sunlo.downloads', []);
  syncDownloadsUI();
  notify('All downloads cleared.');
}

// ============================================================================
// 7. SECURITY & PASSWORD
// ============================================================================
function checkStrength(pw) {
  if (!pw) return { pct: 0, color: '#ff5d73', label: 'Use 8+ characters with a mix of letters, numbers & symbols' };
  let pts = 0;
  if (pw.length >= 8) pts++;
  if (pw.length >= 12) pts++;
  if (/[A-Z]/.test(pw) && /[a-z]/.test(pw)) pts++;
  if (/\d/.test(pw)) pts++;
  if (/[^A-Za-z0-9]/.test(pw)) pts++;

  if (pts <= 2) return { pct: 30, color: '#ff5d73', label: 'Weak password — add uppercase letters, numbers, or symbols' };
  if (pts <= 3) return { pct: 65, color: '#FB8500', label: 'Medium strength — add another symbol or character' };
  return { pct: 100, color: '#FFB703', label: 'Strong password' };
}

async function submitPassword(e) {
  e.preventDefault();
  const curPw = $('#pw-cur').value;
  const newPw = $('#pw-new').value;
  const confPw = $('#pw-conf').value;
  const status = $('#pw-status');

  status.className = 'status-line';
  status.textContent = '';

  if (!curPw || !newPw || !confPw) {
    status.classList.add('err');
    status.textContent = 'All password fields must be completed.';
    return;
  }
  if (newPw.length < 8) {
    status.classList.add('err');
    status.textContent = 'New password must be at least 8 characters.';
    return;
  }
  if (newPw !== confPw) {
    status.classList.add('err');
    status.textContent = 'New password and confirmation do not match.';
    return;
  }
  if (curPw === newPw) {
    status.classList.add('err');
    status.textContent = 'Choose a different password from your current one.';
    return;
  }

  const btn = $('#btn-pw-save');
  btn.disabled = true;
  btn.textContent = 'Saving...';

  try {
    // ------------------------------------------------------------------------
    // BACKEND API INTEGRATION POINT:
    // Connect to your existing Spring Boot password endpoint.
    // Never save passwords to localStorage or plain text.
    // Example:
    // const res = await fetch('/api/auth/change-password', {
    //   method: 'POST',
    //   headers: {
    //     'Content-Type': 'application/json',
    //     'Authorization': 'Bearer ' + lsGet('sunlo.jwt', '')
    //   },
    //   body: JSON.stringify({ currentPassword: curPw, newPassword: newPw })
    // });
    // if (!res.ok) throw new Error('Update failed');
    // ------------------------------------------------------------------------
    throw new Error('NO_BACKEND');
  } catch (err) {
    status.classList.add('err');
    status.textContent =
      'Backend password API is not connected yet. Connect POST /api/auth/change-password in settings.js.';
  } finally {
    btn.disabled = false;
    btn.textContent = 'Save Changes';
    $('#pw-cur').value = '';
    $('#pw-new').value = '';
    $('#pw-conf').value = '';
    $('#pw-meter').style.width = '0%';
    $('#pw-meter-label').textContent = checkStrength('').label;
  }
}

// ============================================================================
// 8. MODAL CONFIRMATION & LOGOUT
// ============================================================================
function openModal({ title, text, okLabel, onOk }) {
  $('#m-title').textContent = title;
  $('#m-text').textContent = text;
  $('#m-ok').textContent = okLabel;
  St.modalAction = onOk;
  $('#modal').hidden = false;
  $('#m-ok').focus();
}

function closeModal() {
  $('#modal').hidden = true;
  St.modalAction = null;
}

function logoutSession() {
  lsSet('sunlo.jwt', '');
  lsSet('sunlo.user', null);
  location.replace('login.html');
}

// ============================================================================
// 9. EXISTING MUSIC PLAYER & SIDEBAR
// ============================================================================
let ac, g, os = [];
function tone() {
  try {
    if (!ac) { ac = new (window.AudioContext || window.webkitAudioContext)(); g = ac.createGain(); g.connect(ac.destination); }
    ac.resume();
    os.forEach(o => { try { o.stop(); } catch (e) {} });
    const f = [196, 174.6, 220, 261.6, 233.1, 146.8, 247, 207.7][St.cur];
    os = [f, f * 1.5].map((x, i) => {
      const o = ac.createOscillator();
      o.frequency.value = x;
      o.type = i ? 'triangle' : 'sine';
      o.connect(g);
      o.start();
      return o;
    });
    vol();
  } catch (e) {}
}
function vol() { if (g) g.gain.value = St.playing ? (St.vol / 100) * 0.05 : 0; }

function adapt() {
  const s = cur(), night = hr() >= 21 || hr() < 5, en = St.mode === 'calm' ? 0.2 : St.mode === 'energy' ? 0.9 : s.en, hi = en > 0.55, r = document.documentElement.style;
  r.setProperty('--sc', `hsl(${s.h1} 85% 58%)`);
  r.setProperty('--sc2', `hsl(${s.h2} 85% 55%)`);
  r.setProperty('--dur', hi ? '.3s' : '.8s');
  r.setProperty('--glow', (hi ? 0.28 : 0.16) * (night ? 0.7 : 1));
  document.body.classList.toggle('night', night);
  $('#ad').innerHTML = `Adaptive UI: ${{ auto: 'Auto', calm: 'Calm', energy: 'Energy' }[St.mode]} <small>${hi ? '⚡ Energetic' : '🌊 Calm'}${night ? ' · 🌙 Night' : ''}</small>`;
}

const ctls = () => `<div class="ctl"><button class="ib pv" data-act="prev" aria-label="Previous">${ic('prev')}</button><button class="ib pp" data-act="toggle" aria-label="${St.playing ? 'Pause' : 'Play'}">${ic(St.playing ? 'pause' : 'play')}</button><button class="ib nx" data-act="next" aria-label="Next">${ic('next')}</button></div>`;
const seek = s => `<div class="prog"><span class="cur">${fmt(St.t)}</span><input class="seek" type="range" min="0" max="${s.dur}" step="1" value="${Math.floor(St.t)}" aria-label="Seek"><span>${fmt(s.dur)}</span></div>`;
const like = s => `<button class="ib ${St.liked.has(s.id) ? 'on' : ''}" data-act="like" aria-pressed="${St.liked.has(s.id)}" aria-label="Like">${ic('heart', St.liked.has(s.id))}</button>`;

function player() {
  const s = cur();
  document.body.classList.toggle('pl', St.playing);
  $('#mini').innerHTML = `<button class="np" data-act="open" aria-label="Open full screen player">${art(s)}<div><div class="tt"><b>${s.title}</b></div><small class="tt">${s.artist}</small></div></button><div>${ctls()}${seek(s)}</div><div class="vol">${like(s)}<input id="vol" type="range" min="0" max="100" value="${St.vol}" aria-label="Volume"></div>`;
  $('#full').style.background = `radial-gradient(80% 60% at 50% 0%,hsl(${s.h1} 80% 38%),transparent),radial-gradient(70% 50% at 50% 100%,hsl(${s.h2} 80% 28%),#0B0B0F)`;
  $('#full').innerHTML = `<div class="fi"><button class="ib cl" data-act="close" aria-label="Close player">${ic('down')}</button>${art(s)}<div><h2 class="ft" style="margin:0">${s.title}</h2><p class="mu">${s.artist} · ${s.album}</p></div><div class="viz" aria-hidden="true">${Array.from({ length: 24 }, (_, i) => `<i style="--d:-${((i * 37) % 10) / 10}s"></i>`).join('')}</div>${seek(s)}<div class="ctl">${ctls().replace('<div class="ctl">', '').replace(/<\/div>$/, '')}${like(s)}</div></div>`;
  $$('input[type=range]').forEach(r => r.style.setProperty('--p', (r.max ? (r.value / r.max) * 100 : 0) + '%'));
  tick();
  adapt();
}

function tick() {
  const s = cur(), p = (St.t / s.dur) * 100;
  $('#mini').style.setProperty('--pp', p + '%');
  $$('.seek').forEach(r => { r.value = Math.floor(St.t); r.style.setProperty('--p', p + '%'); });
  $$('.cur').forEach(e => (e.textContent = fmt(St.t)));
}

function play(i) { St.cur = i; St.t = 0; St.playing = true; tone(); player(); }
function step(d) { play((St.cur + d + S.length) % S.length); }
function drawer(on) { document.body.classList.toggle('drawer', !!on); }

function renderNav() {
  const items = `
    <button data-go="home.html">${ic('home')}<span>Home</span></button>
    <button data-go="favourites.html">${ic('fav')}<span>Favourites</span></button>
    <button data-go="sunlo-mixes.html">${ic('mix')}<span>Sunlo Mixes</span></button>
    <button data-go="my-playlists.html">${ic('pls')}<span>My Playlists</span></button>
    <button data-go="history.html">${ic('hist')}<span>History</span></button>
    <button class="on" data-go="settings.html">${ic('gear')}<span>Settings</span></button>`;
  $('#nav').innerHTML = $('#bn').innerHTML = items;

  $('#sm').innerHTML = `
    <div class="sd">Your playlists</div>
    ${
      St.pls.length
        ? St.pls.map(p => `<button class="sl" data-go="my-playlists.html">${ic('pls')}<span class="tt">${esc(p.name)}</span></button>`).join('')
        : '<small class="sl mu">No playlists yet</small>'
    }`;
}

// ============================================================================
// 10. EVENT DELEGATION & BOOT
// ============================================================================
document.addEventListener('click', e => {
  if (e.target.id === 'modal') { closeModal(); return; }

  const tabBtn = e.target.closest('[data-tab]');
  if (tabBtn) { switchTab(tabBtn.dataset.tab); return; }

  const jumpBtn = e.target.closest('[data-tab-jump]');
  if (jumpBtn) { switchTab(jumpBtn.dataset.tabJump); return; }

  const pickTheme = e.target.closest('[data-theme-pick]');
  if (pickTheme) {
    setTheme(pickTheme.dataset.themePick);
    notify(`Theme set to ${pickTheme.dataset.themePick === 'dark' ? 'Dark' : 'Light'} Mode.`);
    return;
  }

  const eye = e.target.closest('[data-toggle-pw]');
  if (eye) {
    const input = $('#' + eye.dataset.togglePw);
    if (input) {
      const show = input.type === 'password';
      input.type = show ? 'text' : 'password';
      eye.textContent = show ? 'Hide' : 'Show';
    }
    return;
  }

  const t = e.target.closest('[data-play],[data-rm-dl],[data-act],[data-go]');
  if (!t) return;
  const d = t.dataset;

  if (d.play !== undefined) play(+d.play);
  else if (d.rmDl !== undefined) removeDownload(+d.rmDl);
  else if (d.go) location.href = d.go;
  else {
    const a = d.act;
    if (a === 'edit-start') toggleEditProfile(true);
    else if (a === 'edit-cancel') { syncProfileUI(); toggleEditProfile(false); }
    else if (a === 'remove-photo') removePhoto();
    else if (a === 'clear-dl-prompt') {
      openModal({
        title: 'Clear All Downloads',
        text: 'Remove all offline downloaded songs from this device?',
        okLabel: 'Clear All',
        onOk: clearDownloads
      });
    } else if (a === 'logout-prompt') {
      openModal({
        title: 'Logout',
        text: 'Are you sure you want to logout?',
        okLabel: 'Logout',
        onOk: logoutSession
      });
    } else if (a === 'modal-cancel') closeModal();
    else if (a === 'theme-toggle') {
      const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
      setTheme(next);
      notify(`Theme set to ${next === 'dark' ? 'Dark' : 'Light'} Mode.`);
    } else if (a === 'toggle') { St.playing = !St.playing; St.playing ? tone() : vol(); vol(); player(); }
    else if (a === 'next') step(1);
    else if (a === 'prev') step(-1);
    else if (a === 'like') {
      St.liked.has(St.cur) ? St.liked.delete(St.cur) : St.liked.add(St.cur);
      lsSet('sunlo.liked', [...St.liked]);
      player();
    } else if (a === 'open') { $('#full').classList.add('open'); $('#full').setAttribute('aria-hidden', 'false'); }
    else if (a === 'close') { $('#full').classList.remove('open'); $('#full').setAttribute('aria-hidden', 'true'); }
    else if (a === 'mode') { St.mode = { auto: 'calm', calm: 'energy', energy: 'auto' }[St.mode]; adapt(); }
    else if (a === 'menu') drawer(1);
    else if (a === 'scrim') drawer(0);
  }
});

$('#m-ok').addEventListener('click', () => {
  const fn = St.modalAction;
  closeModal();
  if (typeof fn === 'function') fn();
});

$('#photo-input').addEventListener('change', e => uploadPhoto(e.target.files[0]));
$('#profile-form').addEventListener('submit', submitProfile);
$('#pw-form').addEventListener('submit', submitPassword);

$('#pw-new').addEventListener('input', e => {
  const res = checkStrength(e.target.value);
  $('#pw-meter').style.width = res.pct + '%';
  $('#pw-meter').style.backgroundColor = res.color;
  $('#pw-meter-label').textContent = res.label;
});

document.addEventListener('input', e => {
  const t = e.target;
  if (t.id === 'vol') { St.vol = +t.value; t.style.setProperty('--p', t.value + '%'); vol(); }
  else if (t.classList.contains('seek')) { St.t = +t.value; tick(); }
});

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') { $('#full').classList.remove('open'); closeModal(); }
});

setInterval(() => {
  if (!St.playing) return;
  St.t += 0.25;
  if (St.t >= cur().dur) step(1);
  else tick();
}, 250);

// Boot
setTheme(lsGet('sunlo.theme', 'dark'));
renderNav();
syncProfileUI();
syncDownloadsUI();

$('#dots').innerHTML = Array.from({ length: 18 }, (_, i) => {
  const z = [3, 4, 5, 3, 6][i % 5];
  return `<i class="pt" style="left:${(i * 41 + 7) % 98}%;width:${z}px;height:${z}px;background:${['#FFB703', '#FB8500'][i % 2]};animation-duration:${16 + ((i * 5) % 12)}s;animation-delay:-${(i * 3.7) % 20}s"></i>`;
}).join('');

player();