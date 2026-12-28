const $ = (s, r = document) => r.querySelector(s);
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
const b64 = o => btoa(encodeURIComponent(JSON.stringify(o))).replace(/=+$/, '');

function mkJwt(u) {
  return (
    b64({ alg: 'HS256', typ: 'JWT' }) +
    '.' +
    b64({ sub: u.email, name: u.name, exp: Math.floor(Date.now() / 1000) + 604800 }) +
    '.mock-signature'
  );
}

function jwtOk() {
  try {
    return JSON.parse(decodeURIComponent(atob(lsGet('sunlo.jwt', '').split('.')[1]))).exp > Date.now() / 1000;
  } catch (e) {
    return false;
  }
}

// Redirect immediately if already signed in
if (jwtOk()) location.replace('home.html');

const St = { am: 'in', busy: 0 };

const SC = {
  'Neon Roads':
    '<circle cx="50" cy="44" r="21" fill="#fff" opacity=".92"/><g fill="#000" opacity=".22"><rect y="40" width="100" height="3"/><rect y="47" width="100" height="2"/><rect y="53" width="100" height="1.5"/></g><path d="M0 100V58h100v42z" fill="#000" opacity=".4"/><path d="M42 58h16l22 42H20z" fill="#000" opacity=".6"/><path d="M50 61v6M50 73v8M50 88v12" stroke="#fff" stroke-width="2"/>',
  'Quiet Hours':
    '<g fill="#fff" opacity=".22"><circle cx="30" cy="38" r="12"/><circle cx="44" cy="34" r="14"/><circle cx="58" cy="40" r="10"/><rect x="22" y="38" width="44" height="12" rx="6"/></g><path d="M74 14a14 14 0 1 0 10 24a11 11 0 1 1-10-24z" fill="#fff" opacity=".92"/><g stroke="#fff" stroke-width="1.5" opacity=".5" stroke-linecap="round"><path d="M20 58l-4 12M35 66l-4 12M50 58l-4 12M65 68l-4 12M80 58l-4 12M28 84l-4 12M58 86l-4 12M86 82l-4 12"/></g>',
  'Adrenaline':
    '<g stroke="#fff" opacity=".22" stroke-width="4"><path d="M-10 90L60 20M10 105L90 25M40 105l60-60"/></g><path d="M58 6L22 56h23l-7 38 40-54H55z" fill="#fff" opacity=".96"/>'
};

const BG_ALBUMS = {
  'Neon Roads': [38, 10],
  'Quiet Hours': [172, 192],
  'Adrenaline': [4, 28]
};

const bg = a => {
  const [h1, h2] = BG_ALBUMS[a];
  return `background:radial-gradient(circle at 25% 20%,rgba(255,255,255,.35),transparent 45%),linear-gradient(135deg,hsl(${h1} 85% 58%),hsl(${h2} 80% 32%))`;
};

const cv = a =>
  `<svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${SC[a] || ''}</svg>`;

const fld = (id, l, t, ac, i) =>
  `<div class="fld st" style="--i:${i}"><label for="${id}">${l}</label><input id="${id}" type="${t}" autocomplete="${ac}"><small class="ferr" role="alert"></small></div>`;

function formHTML(m) {
  const p = m == 'up' ? 's' : 'a';
  const T = {
    in: ['Welcome back', 'Sign in to your<br>personal music world', 'Sign in'],
    up: ['Create your account', 'Join Sunlo and start<br>building your sound', 'Create account'],
    forgot: ['Reset password', 'Enter your email and we will<br>send you a reset link', 'Send reset link']
  }[m];

  return `
    <h2 class="st" style="--i:1">${T[0]}</h2>
    <p class="mu st" style="--i:2;margin-top:6px">${T[1]}</p>
    <form id="${m == 'up' ? 'sf' : 'af'}" novalidate>
      ${m == 'up' ? fld(p + '_name', 'Name', 'text', 'name', 3) : ''}
      ${fld(p + '_email', m == 'in' ? 'Email / Username' : 'Email', 'text', 'username', 4)}
      ${m != 'forgot' ? fld(p + '_pass', 'Password', 'password', m == 'in' ? 'current-password' : 'new-password', 5) : ''}
      ${m == 'in' ? '<button type="button" class="lk st" style="--i:6;justify-self:end" data-act="am-forgot">Forgot password?</button>' : ''}
      <p id="${p}_msg" class="msg" role="status"></p>
      <button class="go st" style="--i:7" type="submit"><span>${T[2]}</span><i class="spn"></i></button>
    </form>
    ${m != 'forgot' ? '<div class="or st" style="--i:8"><span>or</span></div><button type="button" class="gg st" style="--i:9" data-act="google"><b>G</b>Continue with Google</button>' : ''}
    <p class="mu sw st" style="--i:10">
      ${
        m == 'in'
          ? `Don't have an account? <button type="button" class="lk" data-act="am-up">Create account</button>`
          : m == 'up'
            ? `Already have an account? <button type="button" class="lk" data-act="am-in">Sign in</button>`
            : '<button type="button" class="lk" data-act="am-in">Back to sign in</button>'
      }
    </p>`;
}

function renderAuth() {
  const sh = [
    ['Neon Roads', 'left:5%;top:9%'],
    ['Quiet Hours', 'right:6%;top:50%'],
    ['Adrenaline', 'left:16%;bottom:4%']
  ];
  $('#auth').innerHTML = `
    <div class="au-bg">
      <i class="orb"></i>
      ${sh.map(([a, p], i) => `<div class="sh art" style="${bg(a)};${p};animation-delay:-${i * 4}s">${cv(a)}</div>`).join('')}
      ${Array.from(
        { length: 16 },
        (_, i) =>
          `<i class="pt" style="left:${(i * 37 + 5) % 96}%;animation-duration:${9 + ((i * 3) % 8)}s;animation-delay:-${(i * 7) % 11}s;${i % 3 ? '' : 'width:6px;height:6px'}"></i>`
      ).join('')}
    </div>
    <div class="au-card">
      <div class="au-logo"><i></i>SUNLO</div>
      <div id="afw">${formHTML(St.am)}</div>
    </div>
    <div class="su" id="su" hidden role="dialog" aria-modal="true" aria-label="Create account">
      <div class="au-card su-card">
        <button class="x" data-act="su-close" aria-label="Close sign up">
          <svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg>
        </button>
        <div class="au-logo"><i></i>SUNLO</div>
        <div id="sufw"></div>
      </div>
    </div>`;
  setTimeout(() => $('#a_email')?.focus(), 300);
}

function swap(m) {
  const w = $('#afw');
  if (!w || St.busy) return;
  w.classList.add('out');
  setTimeout(() => {
    St.am = m;
    w.classList.remove('out');
    w.innerHTML = formHTML(m);
    $('#a_email')?.focus();
  }, 200);
}

function openSU() {
  const s = $('#su');
  if (!s) return;
  $('#sufw').innerHTML = formHTML('up');
  s.hidden = false;
  setTimeout(() => $('#s_name')?.focus(), 150);
}

function closeSU() {
  const s = $('#su');
  if (!s || s.hidden || St.busy) return;
  s.hidden = true;
  $('#a_email')?.focus();
}

function enterApp() {
  $('#auth').classList.add('leave');
  setTimeout(() => {
    location.href = 'home.html';
  }, 400);
}

async function authGo(e) {
  e.preventDefault();
  if (St.busy) return;
  const fm = e.target;
  const up = fm.id == 'sf';
  const p = up ? 's' : 'a';
  const mode = up ? 'up' : St.am;
  const g = q => fm.querySelector(q);
  const f = q => (g(q) ? g(q).value.trim() : '');
  const id = f('#' + p + '_email');
  const pw = g('#' + p + '_pass') ? g('#' + p + '_pass').value : '';
  const nm = f('#' + p + '_name');
  const ms = g('.msg');
  let bad = 0;

  const fe = (q, msg) => {
    const w = g(q).closest('.fld');
    w.classList.add('bad');
    w.querySelector('.ferr').textContent = msg;
    bad = 1;
  };

  fm.querySelectorAll('.fld').forEach(w => {
    w.classList.remove('bad');
    w.querySelector('.ferr').textContent = '';
  });
  ms.textContent = '';

  if (mode == 'up' && !nm) fe('#' + p + '_name', 'Tell us what to call you.');
  if (!id) fe('#' + p + '_email', mode == 'in' ? 'Enter your email or username.' : 'Enter your email address.');
  else if ((mode != 'in' || id.includes('@')) && !/^\S+@\S+\.\S+$/.test(id))
    fe('#' + p + '_email', 'Enter a valid email address.');
  if (mode != 'forgot' && pw.length < 6) fe('#' + p + '_pass', 'Use at least 6 characters.');
  if (bad) return;

  St.busy = 1;
  const b = g('.go');
  b.disabled = true;
  b.classList.add('ld');

  await new Promise(r => setTimeout(r, 900));

  if (mode == 'forgot') {
    St.busy = 0;
    b.disabled = false;
    b.classList.remove('ld');
    ms.textContent = 'If an account exists for ' + id + ', a reset link is on its way.';
    return;
  }

  const user = { name: nm || id.split('@')[0], email: id };
  lsSet('sunlo.user', user);
  lsSet('sunlo.jwt', mkJwt(user));
  St.busy = 0;
  if (up) $('#su').hidden = true;
  enterApp();
}

document.addEventListener('click', e => {
  if (e.target.id == 'su') {
    closeSU();
    return;
  }
  const t = e.target.closest('[data-act]');
  if (!t) return;
  const a = t.dataset.act;
  if (a == 'am-up') openSU();
  else if (a == 'am-in') {
    if (!$('#su').hidden) closeSU();
    else swap('in');
  } else if (a == 'am-forgot') swap('forgot');
  else if (a == 'su-close') closeSU();
  else if (a == 'google') {
    const m = !$('#su').hidden ? $('#s_msg') : $('#a_msg');
    if (m) m.textContent = 'Google sign-in will connect to your backend OAuth later.';
  }
});

document.addEventListener('submit', e => {
  if (e.target.id == 'af' || e.target.id == 'sf') authGo(e);
});

document.addEventListener('keydown', e => {
  if (e.key == 'Escape') closeSU();
});

renderAuth();