// Auth guard: redirect immediately if no valid JWT exists
/*(function () {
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
  down: ['', 'M6 9l6 6 6-6'],
  sun: [
    '',
    'M12 16a4 4 0 100-8 4 4 0 000 8zM12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5L19 19M5 19l1.5-1.5M17.5 6.5L19 5'
  ],
  moon: ['', 'M21 12.8A9 9 0 1111.2 3a7 7 0 009.8 9.8z'],
  pls: ['', 'M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01']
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
  id: i,
  title: a[0],
  artist: a[1],
  album: a[2],
  dur: a[3],
  mood: a[4],
  en: a[5],
  h1: a[6],
  h2: a[7]
}));

const MOODS = {
  Chill: ['🌊', 172, 192],
  Focus: ['🎯', 140, 165],
  Workout: ['🔥', 8, 40],
  Happy: ['☀️', 44, 26],
  Romantic: ['💗', 345, 12],
  Sleep: ['🌙', 20, 345],
  Party: ['🎉', 30, 350]
};

const H = Array.from({ length: 140 }, (_, i) => ({
  s: (i * 3 + (i % 5)) % 8,
  h: [22, 23, 0, 21, 14, 9, 19, 1][(i * 5) % 8],
  d: i % 7,
  sk: i % 6 == 0
}));

const SC = {
  'Neon Roads':
    '<circle cx="50" cy="44" r="21" fill="#fff" opacity=".92"/><g fill="#000" opacity=".22"><rect y="40" width="100" height="3"/><rect y="47" width="100" height="2"/><rect y="53" width="100" height="1.5"/></g><path d="M0 100V58h100v42z" fill="#000" opacity=".4"/><path d="M42 58h16l22 42H20z" fill="#000" opacity=".6"/><path d="M50 61v6M50 73v8M50 88v12" stroke="#fff" stroke-width="2"/>',
  'Quiet Hours':
    '<g fill="#fff" opacity=".22"><circle cx="30" cy="38" r="12"/><circle cx="44" cy="34" r="14"/><circle cx="58" cy="40" r="10"/><rect x="22" y="38" width="44" height="12" rx="6"/></g><path d="M74 14a14 14 0 1 0 10 24a11 11 0 1 1-10-24z" fill="#fff" opacity=".92"/><g stroke="#fff" stroke-width="1.5" opacity=".5" stroke-linecap="round"><path d="M20 58l-4 12M35 66l-4 12M50 58l-4 12M65 68l-4 12M80 58l-4 12M28 84l-4 12M58 86l-4 12M86 82l-4 12"/></g>',
  'Flow State':
    '<circle cx="50" cy="24" r="8" fill="#fff"/><g fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round"><path d="M0 46q12-18 25 0t25 0 25 0 25 0" opacity=".9"/><path d="M0 62q12-18 25 0t25 0 25 0 25 0" opacity=".6"/><path d="M0 78q12-18 25 0t25 0 25 0 25 0" opacity=".35"/></g>',
  'Adrenaline':
    '<g stroke="#fff" opacity=".22" stroke-width="4"><path d="M-10 90L60 20M10 105L90 25M40 105l60-60"/></g><path d="M58 6L22 56h23l-7 38 40-54H55z" fill="#fff" opacity=".96"/>',
  'Velvet':
    '<g fill="#fff" opacity=".3"><circle cx="38" cy="50" r="25"/><circle cx="62" cy="50" r="25"/></g><path d="M50 70c-15-9-22-17-22-25a11 11 0 0 1 22-4 11 11 0 0 1 22 4c0 8-7 16-22 25z" fill="#fff"/>',
  'Dreamfall':
    '<g fill="#fff"><circle cx="18" cy="22" r="1.5"/><circle cx="42" cy="12" r="1"/><circle cx="84" cy="22" r="1.7"/><circle cx="50" cy="38" r="1"/><circle cx="10" cy="46" r="1"/></g><path d="M66 12a13 13 0 1 0 9 22a10 10 0 1 1-9-22z" fill="#fff" opacity=".93"/><path d="M0 100V70l24-20 20 16 22-26 34 30v30z" fill="#000" opacity=".3"/><path d="M0 100V84l30-16 26 14 44-18v36z" fill="#000" opacity=".5"/>',
  'Afterparty':
    '<path d="M50 0v22" stroke="#fff" stroke-width="1.6"/><circle cx="50" cy="46" r="25" fill="#fff" opacity=".92"/><g stroke="#000" stroke-opacity=".25" stroke-width="1.2" fill="none"><path d="M25 46h50M50 21v50M31 32q19 8 38 0M31 60q19-8 38 0"/></g><g fill="#fff"><path d="M16 78l3 7 7 3-7 3-3 7-3-7-7-3 7-3z"/><path d="M82 68l2 5 5 2-5 2-2 5-2-5-5-2 5-2z"/><circle cx="72" cy="90" r="2"/></g>'
};

const GN = ['Synthpop', 'Lo-fi', 'Ambient', 'Hip-Hop', 'R&amp;B', 'Ambient', 'Dance', 'Synthpop'];
const bg = s =>
  `background:radial-gradient(circle at 25% 20%,rgba(255,255,255,.35),transparent 45%),linear-gradient(135deg,hsl(${s.h1} 85% 58%),hsl(${s.h2} 80% 32%))`;
const L = s => S.find(x => x.album == s.album);
const cv = a =>
  `<svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${SC[a] || ''}</svg>`;
const art = s => `<div class="art" style="${bg(L(s))}">${cv(s.album)}</div>`;
const fmt = t => Math.floor(t / 60) + ':' + String(Math.floor(t % 60)).padStart(2, '0');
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

const St = {
  pls: lsGet('sunlo.pls', [
    { name: 'Late Night Drive', ids: [1, 5, 7] },
    { name: 'Gym Energy', ids: [3, 6, 0] }
  ]),
  cur: 1,
  playing: false,
  t: 0,
  vol: 60,
  mode: 'auto',
  liked: new Set(lsGet('sunlo.liked', [0, 4])),
  q: '',
  user: lsGet('sunlo.user', { name: 'Sunlo User', email: 'you@example.com' })
};

const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const first = () => esc(St.user.name.trim().split(' ')[0] || 'there');
const hr = () => new Date().getHours();
const uniq = a => [...new Set(a)];
const cur = () => S[St.cur];
const greet = () => (hr() < 12 ? 'Good morning' : hr() < 17 ? 'Good afternoon' : hr() < 22 ? 'Good evening' : 'Good night');

let ac,
  g,
  os = [];
function tone() {
  try {
    if (!ac) {
      ac = new (window.AudioContext || window.webkitAudioContext)();
      g = ac.createGain();
      g.connect(ac.destination);
    }
    ac.resume();
    os.forEach(o => {
      try {
        o.stop();
      } catch (e) {}
    });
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

function vol() {
  if (g) g.gain.value = St.playing ? (St.vol / 100) * 0.05 : 0;
}

function adapt() {
  const s = cur(),
    night = hr() >= 21 || hr() < 5,
    en = St.mode == 'calm' ? 0.2 : St.mode == 'energy' ? 0.9 : s.en,
    hi = en > 0.55,
    r = document.documentElement.style;
  r.setProperty('--sc', `hsl(${s.h1} 85% 58%)`);
  r.setProperty('--sc2', `hsl(${s.h2} 85% 55%)`);
  r.setProperty('--dur', hi ? '.3s' : '.8s');
  r.setProperty('--glow', (hi ? 0.55 : 0.3) * (night ? 0.7 : 1));
  document.body.classList.toggle('night', night);
  $('#ad').title = 'Adaptive UI changes colours and animation speed to match the song and the time of day.';
  $('#ad').innerHTML = `Adaptive UI: ${{ auto: 'Auto', calm: 'Calm', energy: 'Energy' }[St.mode]} <small>${hi ? '⚡ Energetic' : '🌊 Calm'}${night ? ' · 🌙 Night' : ''}</small>`;
}

const card = (s, name, sub) => {
  const l = L(s),
    n = S.filter(x => x.album == s.album).length;
  return `<button class="card" data-play="${s.id}" style="--g1:hsl(${l.h1} 85% 52%)"><div class="art" style="${bg(l)}">${cv(s.album)}<i class="lt"></i><i class="gl"></i><span class="pl">${ic('play')}</span></div><div class="ct tt"><b>${name || s.title}</b></div><small class="ar tt">${sub || s.artist}</small><small class="meta tt">${GN[S.indexOf(l)]} · ${n} ${n > 1 ? 'songs' : 'song'}</small></button>`;
};

function heroFill() {
  const h = $('#hero');
  if (!h) return;
  const s = cur();
  h.style.cssText = `background:radial-gradient(80% 90% at 90% 0%,hsl(${s.h1} 80% 45%),transparent),linear-gradient(135deg,hsl(${s.h2} 70% 22%),hsl(${s.h1} 60% 14%))`;
  h.innerHTML = `<div><small style="color:#fffa">${greet()}, ${first()}</small><h1>Your Sound. Your Mood. Your Sunlo.</h1><p>Up next for your ${hr() >= 21 || hr() < 5 ? 'late-night' : 'day'}: ${s.title} by ${s.artist}</p><button class="cta" data-act="play">${ic('play')} Play Now</button></div>${art(s)}`;
}

function renderHome() {
  const q = St.q.trim().toLowerCase();
  const match = s => !q || (s.title + s.artist + s.album + s.mood).toLowerCase().includes(q);
  const rec = uniq(H.slice().reverse().map(h => h.s)).map(i => S[i]).filter(match).slice(0, 8);
  const madeForYou = [
    ['Recommended For You', 0, 'Fresh picks'],
    ['Based On Your Listening', 1, 'Your late-night favourites'],
    ['Your Daily Mix', 2, 'Updated today'],
    ['Discover Something New', 6, 'Outside your usual']
  ].filter(a => !q || a[0].toLowerCase().includes(q) || match(S[a[1]]));
  const trending = S.slice().sort((a, b) => b.en - a.en).filter(match).slice(0, 5);
  const moods = Object.entries(MOODS).filter(([n]) => !q || n.toLowerCase().includes(q));

  $('#v').innerHTML = `
    <div class="view">
      <div class="hero" id="hero"></div>
      ${rec.length ? `<h2>Recently played</h2><div class="row">${rec.map(s => card(s)).join('')}</div>` : ''}
      ${madeForYou.length ? `<h2>Made for you</h2><div class="row">${madeForYou.map(a => card(S[a[1]], a[0], a[2])).join('')}</div>` : ''}
      ${trending.length ? `<h2>Trending</h2><div class="row">${trending.map(s => card(s)).join('')}</div>` : ''}
      ${
        moods.length
          ? `<h2>Browse by mood</h2><div class="moods">${moods
              .map(
                ([n, m]) =>
                  `<button class="mood" data-mood="${n}" style="background:linear-gradient(135deg,hsl(${m[1]} 80% 50%),hsl(${m[2]} 75% 30%))"><span>${m[0]}</span>${n}</button>`
              )
              .join('')}</div>`
          : ''
      }
    </div>`;

  heroFill();
  sideMore();
}

const ctls = () =>
  `<div class="ctl"><button class="ib pv" data-act="prev" aria-label="Previous">${ic('prev')}</button><button class="ib pp" data-act="toggle" aria-label="${St.playing ? 'Pause' : 'Play'}">${ic(St.playing ? 'pause' : 'play')}</button><button class="ib nx" data-act="next" aria-label="Next">${ic('next')}</button></div>`;
const seek = s =>
  `<div class="prog"><span class="cur">${fmt(St.t)}</span><input class="seek" type="range" min="0" max="${s.dur}" step="1" value="${Math.floor(St.t)}" aria-label="Seek"><span>${fmt(s.dur)}</span></div>`;
const like = s =>
  `<button class="ib ${St.liked.has(s.id) ? 'on' : ''}" data-act="like" aria-pressed="${St.liked.has(s.id)}" aria-label="Like">${ic('heart', St.liked.has(s.id))}</button>`;

function player() {
  const s = cur();
  document.body.classList.toggle('pl', St.playing);
  $('#mini').innerHTML = `<button class="np" data-act="open" aria-label="Open full screen player">${art(s)}<div><div class="tt"><b>${s.title}</b></div><small class="tt" style="display:block">${s.artist}</small></div></button><div>${ctls()}${seek(s)}</div><div class="vol">${like(s)}<input id="vol" type="range" min="0" max="100" value="${St.vol}" aria-label="Volume"></div>`;
  $('#full').style.background = `radial-gradient(80% 60% at 50% 0%,hsl(${s.h1} 80% 38%),transparent),radial-gradient(70% 50% at 50% 100%,hsl(${s.h2} 80% 28%),#0B0B0F)`;
  $('#full').innerHTML = `<div class="fi"><button class="ib cl" data-act="close" aria-label="Close player">${ic('down')}</button>${art(s)}<div><h2 class="ft" style="margin:0">${s.title}</h2><p class="mu">${s.artist} · ${s.album}</p></div><div class="viz" aria-hidden="true">${Array.from({ length: 24 }, (_, i) => `<i style="--d:-${((i * 37) % 10) / 10}s"></i>`).join('')}</div>${seek(s)}<div class="ctl">${ctls().replace('<div class="ctl">', '').replace(/<\/div>$/, '')}${like(s)}</div></div>`;
  $$('input[type=range]').forEach(r => r.style.setProperty('--p', (r.max ? (r.value / r.max) * 100 : 0) + '%'));
  tick();
  adapt();
  heroFill();
  sideMore();
}

function tick() {
  const s = cur(),
    p = (St.t / s.dur) * 100;
  $('#mini').style.setProperty('--pp', p + '%');
  $$('.seek').forEach(r => {
    r.value = Math.floor(St.t);
    r.style.setProperty('--p', p + '%');
  });
  $$('.cur').forEach(e => (e.textContent = fmt(St.t)));
}

function play(i) {
  St.cur = i;
  St.t = 0;
  St.playing = true;
  H.push({ s: i, h: hr(), d: (new Date().getDay() + 6) % 7, sk: false });
  tone();
  player();
}

function step(d) {
  play((St.cur + d + S.length) % S.length);
}

function toggleLike(id) {
  St.liked.has(id) ? St.liked.delete(id) : St.liked.add(id);
  lsSet('sunlo.liked', [...St.liked]);
  player();
}

function signOut() {
  lsSet('sunlo.jwt', '');
  lsSet('sunlo.user', null);
  location.replace('login.html');
}

function drawer(on) {
  document.body.classList.toggle('drawer', !!on);
}

function sideMore() {
  const likedSongs = S.filter(s => St.liked.has(s.id)).slice(0, 3);
  $('#sm').innerHTML = `
    <div class="sd">Your playlists</div>
    ${
      St.pls.length
        ? St.pls.map(p => `<button class="sl" data-play="${p.ids[0] ?? 0}">${ic('pls')}<span class="tt">${esc(p.name)}</span></button>`).join('')
        : '<small class="sl mu">No playlists yet</small>'
    }
    <div class="sd">Quick favourites</div>
    ${
      likedSongs.length
        ? likedSongs.map(s => `<button class="sl" data-play="${s.id}">${ic('play')}<span class="tt">${s.title}</span></button>`).join('')
        : '<small class="sl mu">No liked songs</small>'
    }`;
}

function setTheme(n) {
  document.documentElement.dataset.theme = n;
  lsSet('sunlo.theme', n);
  const b = $('#th');
  b.innerHTML = ic(n == 'dark' ? 'moon' : 'sun');
  b.setAttribute('aria-pressed', n == 'dark');
  b.title = n == 'dark' ? 'Night mode on' : 'Night mode off';
}

function userUI() {
  $('#av').textContent = $('#pav').textContent = (St.user.name.trim()[0] || 'S').toUpperCase();
}

function openP() {
  $('#pn').value = St.user.name;
  $('#pe').value = St.user.email;
  $('#pm').hidden = false;
  $('#pn').focus();
}

function closeP() {
  $('#pm').hidden = true;
}

document.addEventListener('click', e => {
  if (e.target.id == 'pm') {
    closeP();
    return;
  }
  const t = e.target.closest('[data-play],[data-act],[data-mood],[data-go]');
  if (!t) return;
  const d = t.dataset;
  if (d.play !== undefined) play(+d.play);
  else if (d.mood) play(S.find(s => s.mood == d.mood)?.id ?? 0);
  else if (d.go) location.href = d.go;
  else {
    const a = d.act;
    if (a == 'toggle' || a == 'play') {
      if (a == 'play' && St.playing) return;
      St.playing = !St.playing;
      St.playing ? tone() : vol();
      vol();
      player();
    } else if (a == 'next') step(1);
    else if (a == 'prev') step(-1);
    else if (a == 'like') toggleLike(St.cur);
    else if (a == 'open') {
      $('#full').classList.add('open');
      $('#full').setAttribute('aria-hidden', 'false');
    } else if (a == 'close') {
      $('#full').classList.remove('open');
      $('#full').setAttribute('aria-hidden', 'true');
    } else if (a == 'mode') {
      St.mode = { auto: 'calm', calm: 'energy', energy: 'auto' }[St.mode];
      adapt();
    } else if (a == 'theme') setTheme(document.documentElement.dataset.theme == 'dark' ? 'light' : 'dark');
    else if (a == 'profile') openP();
    else if (a == 'pclose') closeP();
    else if (a == 'psave') {
      St.user = { name: $('#pn').value.trim() || St.user.name, email: $('#pe').value.trim() || St.user.email };
      lsSet('sunlo.user', St.user);
      userUI();
      heroFill();
      closeP();
    } else if (a == 'signout') signOut();
    else if (a == 'menu') drawer(1);
    else if (a == 'scrim') drawer(0);
  }
});

// 3D Tilt & Hover Glow on Cards
let HC = null;
const RM = matchMedia('(prefers-reduced-motion:reduce)').matches;
function offC() {
  if (!HC) return;
  HC.classList.remove('on');
  HC.style.removeProperty('--rx');
  HC.style.removeProperty('--ry');
  HC.style.removeProperty('--gx');
  HC.style.removeProperty('--gy');
  document.body.classList.remove('hov');
  HC = null;
}

document.addEventListener('pointermove', e => {
  if (e.pointerType != 'mouse') return;
  const c = e.target.closest && e.target.closest('.card');
  if (!c) {
    offC();
    return;
  }
  if (c !== HC) {
    offC();
    HC = c;
    c.classList.add('on');
    document.body.classList.add('hov');
  }
  const b = c.getBoundingClientRect(),
    a = c.querySelector('.art').getBoundingClientRect(),
    x = (e.clientX - b.left) / b.width,
    y = (e.clientY - b.top) / b.height,
    ax = (e.clientX - a.left) / a.width;
  c.style.setProperty('--mx', e.clientX - a.left + 'px');
  c.style.setProperty('--my', e.clientY - a.top + 'px');
  c.style.setProperty('--px', ax.toFixed(3));
  if (!RM) {
    c.style.setProperty('--ry', ((x - 0.5) * 16).toFixed(2) + 'deg');
    c.style.setProperty('--rx', ((0.5 - y) * 16).toFixed(2) + 'deg');
  }
  c.style.setProperty('--gx', 50 + (x - 0.5) * 30 + '%');
  c.style.setProperty('--gy', 50 + (y - 0.5) * 30 + '%');
});

document.addEventListener('pointerout', e => {
  if (!e.relatedTarget) offC();
});

// Drag-to-scroll on Horizontal Card Rows
let DR = null;
document.addEventListener('pointerdown', e => {
  const w = e.pointerType == 'mouse' && !e.button && e.target.closest ? e.target.closest('.row') : null;
  DR = w ? { r: w, x: e.clientX, l: w.scrollLeft, m: 0 } : null;
});
document.addEventListener('pointermove', e => {
  if (DR && e.buttons) {
    const d = e.clientX - DR.x;
    if (Math.abs(d) > 5) {
      DR.m = 1;
      DR.r.classList.add('drag');
    }
    if (DR.m) DR.r.scrollLeft = DR.l - d;
  }
});
document.addEventListener('pointerup', () => {
  if (DR) DR.r.classList.remove('drag');
});
document.addEventListener(
  'click',
  e => {
    if (DR && DR.m) {
      e.stopPropagation();
      e.preventDefault();
    }
    DR = null;
  },
  true
);

document.addEventListener('input', e => {
  const t = e.target;
  if (t.id == 'q') {
    St.q = t.value;
    renderHome();
  } else if (t.id == 'vol') {
    St.vol = +t.value;
    t.style.setProperty('--p', t.value + '%');
    vol();
  } else if (t.classList.contains('seek')) {
    St.t = +t.value;
    tick();
  }
});

document.addEventListener('keydown', e => {
  if (e.key == 'Escape') {
    $('#full').classList.remove('open');
    closeP();
  }
});

setInterval(() => {
  if (!St.playing) return;
  St.t += 0.25;
  if (St.t >= cur().dur) step(1);
  else tick();
}, 250);

// Initialize Home Page
setTheme(lsGet('sunlo.theme', 'dark'));
userUI();
$('#nav').innerHTML = $('#bn').innerHTML = `
  <button class="on" data-go="home.html">${ic('home')}<span>Home</span></button>
  <button data-go="favourites.html">${ic('fav')}<span>Favourites</span></button>`;
$('#v').innerHTML = `<div class="row" aria-busy="true" style="margin-top:20px">${'<div class="sk"></div>'.repeat(5)}</div>`;
$('#dots').innerHTML = Array.from({ length: 26 }, (_, i) => {
  const z = [3, 4, 5, 3, 6][i % 5];
  return `<i class="pt" style="left:${(i * 41 + 7) % 98}%;width:${z}px;height:${z}px;background:${['#FFB703', '#FB8500', '#FFB000', '#FF7A00'][i % 4]};animation-duration:${14 + ((i * 5) % 12)}s;animation-delay:-${(i * 3.7) % 20}s"></i>`;
}).join('');

player();
setTimeout(renderHome, 450);*/


/* new code  */
// Auth guard: redirect immediately if no valid JWT exists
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

const MOODS = {
  Chill: ['🌊', 172, 192],
  Focus: ['🎯', 140, 165],
  Workout: ['🔥', 8, 40],
  Happy: ['☀️', 44, 26],
  Romantic: ['💗', 345, 12],
  Sleep: ['🌙', 20, 345],
  Party: ['🎉', 30, 350]
};

const QUICK_MIXES = [
  { emoji: '✂️', name: 'Deluxe Salon', tag: 'Grooming & Glow' },
  { emoji: '🚌', name: 'Bus Driver', tag: 'Highway Classics' },
  { emoji: '🐃', name: 'Bhojpuri Bangers', tag: 'Desi Bass' },
  { emoji: '🫧', name: 'Bartan Time', tag: 'Kitchen Karaoke' },
  { emoji: '🏠', name: 'Raju Mistri', tag: 'Heavy Duty' },
  { emoji: '👨', name: 'Papa Ke Gaane', tag: 'Evergreen Gold' },
  { emoji: '💻', name: 'Corporate Majdoor', tag: 'Deadline Mode' }
];

const DEFAULT_H = Array.from({ length: 16 }, (_, i) => ({
  s: (i * 3 + (i % 5)) % 8,
  h: [22, 23, 0, 21, 14, 9, 19, 1][(i * 5) % 8]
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

const GN = ['Synthpop', 'Lo-fi', 'Ambient', 'Hip-Hop', 'R&amp;B', 'Ambient', 'Dance', 'Synthpop'];
const bg = s => `background:radial-gradient(circle at 25% 20%,rgba(255,255,255,.35),transparent 45%),linear-gradient(135deg,hsl(${s.h1} 85% 58%),hsl(${s.h2} 80% 32%))`;
const L = s => S.find(x => x.album == s.album) || S[0];
const cv = a => `<svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${SC[a] || ''}</svg>`;
const art = s => `<div class="art" style="${bg(L(s))}">${cv(s.album)}</div>`;
const fmt = t => Math.floor(t / 60) + ':' + String(Math.floor(t % 60)).padStart(2, '0');
const lsGet = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch (e) { return d; } };
const lsSet = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };

const savedLog = lsGet('sunlo.playlog', null);
const validLog = Array.isArray(savedLog) ? savedLog.filter(x => x && S[x.s]) : DEFAULT_H;

const St = {
  pls: lsGet('sunlo.pls', [{ name: 'Late Night Drive', ids: [1, 5, 7] }, { name: 'Gym Energy', ids: [3, 6, 0] }]),
  log: validLog,
  cur: 1,
  playing: false,
  t: 0,
  vol: 60,
  mode: 'auto',
  liked: new Set(lsGet('sunlo.liked', [0, 4])),
  q: '',
  user: lsGet('sunlo.user', { name: 'Sunlo User', email: 'you@example.com' })
};

const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const first = () => esc(St.user.name.trim().split(' ')[0] || 'there');
const hr = () => new Date().getHours();
const uniq = a => [...new Set(a)];
const cur = () => S[St.cur];
const greet = () => (hr() < 12 ? 'Good morning' : hr() < 17 ? 'Good afternoon' : hr() < 22 ? 'Good evening' : 'Good night');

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
  const s = cur(), night = hr() >= 21 || hr() < 5, en = St.mode == 'calm' ? 0.2 : St.mode == 'energy' ? 0.9 : s.en, hi = en > 0.55, r = document.documentElement.style;
  r.setProperty('--sc', `hsl(${s.h1} 85% 58%)`);
  r.setProperty('--sc2', `hsl(${s.h2} 85% 55%)`);
  r.setProperty('--dur', hi ? '.3s' : '.8s');
  r.setProperty('--glow', (hi ? 0.35 : 0.2) * (night ? 0.7 : 1));
  document.body.classList.toggle('night', night);
  $('#ad').innerHTML = `Adaptive UI: ${{ auto: 'Auto', calm: 'Calm', energy: 'Energy' }[St.mode]} <small>${hi ? '⚡ Energetic' : '🌊 Calm'}${night ? ' · 🌙 Night' : ''}</small>`;
}

const card = (s, name, sub) => {
  const l = L(s), n = S.filter(x => x.album == s.album).length;
  return `<button class="card" data-play="${s.id}" style="--g1:hsl(${l.h1} 85% 52%)"><div class="art" style="${bg(l)}">${cv(s.album)}<i class="lt"></i><i class="gl"></i><span class="pl">${ic('play')}</span></div><div class="ct tt"><b>${name || s.title}</b></div><small class="ar tt">${sub || s.artist}</small><small class="meta tt">${GN[S.indexOf(l)]} · ${n} ${n > 1 ? 'songs' : 'song'}</small></button>`;
};

function heroFill() {
  const h = $('#hero');
  if (!h) return;
  const s = cur();
  h.style.cssText = `background:radial-gradient(80% 90% at 90% 0%,hsl(${s.h1} 80% 45%),transparent),linear-gradient(135deg,hsl(${s.h2} 70% 22%),hsl(${s.h1} 60% 14%))`;
  h.innerHTML = `<div><small style="color:#fffa">${greet()}, ${first()}</small><h1>Your Sound. Your Mood. Your Sunlo.</h1><p>Up next for your ${hr() >= 21 || hr() < 5 ? 'late-night' : 'day'}: ${s.title} by ${s.artist}</p><button class="cta" data-act="play">${ic('play')} Play Now</button></div>${art(s)}`;
}

function renderHome() {
  const q = St.q.trim().toLowerCase();
  const match = s => !q || (s.title + s.artist + s.album + s.mood).toLowerCase().includes(q);
  const rec = uniq(St.log.slice().reverse().map(h => h.s)).map(i => S[i]).filter(Boolean).filter(match).slice(0, 8);
  const madeForYou = [
    ['Recommended For You', 0, 'Fresh picks'],
    ['Based On Your Listening', 1, 'Your late-night favourites'],
    ['Your Daily Mix', 2, 'Updated today'],
    ['Discover Something New', 6, 'Outside your usual']
  ].filter(a => !q || a[0].toLowerCase().includes(q) || match(S[a[1]]));
  const trending = S.slice().sort((a, b) => b.en - a.en).filter(match).slice(0, 5);
  const moods = Object.entries(MOODS).filter(([n]) => !q || n.toLowerCase().includes(q));
  const mixes = QUICK_MIXES.filter(m => !q || m.name.toLowerCase().includes(q) || m.tag.toLowerCase().includes(q));

  $('#v').innerHTML = `
    <div class="view">
      <div class="hero" id="hero"></div>

      ${
        rec.length
          ? `<div class="sec-head">
               <h2>Recently played</h2>
               <button class="see-all" data-go="history.html">View History →</button>
             </div>
             <div class="row">${rec.map(s => card(s)).join('')}</div>`
          : ''
      }

      ${
        mixes.length
          ? `<div class="sec-head">
               <h2>Sunlo Mixes</h2>
               <button class="see-all" data-go="sunlo-mixes.html">Explore All Mixes →</button>
             </div>
             <div class="mix-strip">
               ${mixes
                 .map(
                   m => `<button class="mix-chip" data-go="sunlo-mixes.html">
                     <span>${m.emoji}</span>
                     <div class="tt"><b class="tt">${m.name}</b><small class="tt" style="display:block">${m.tag}</small></div>
                   </button>`
                 )
                 .join('')}
             </div>`
          : ''
      }

      ${madeForYou.length ? `<h2>Made for you</h2><div class="row">${madeForYou.map(a => card(S[a[1]], a[0], a[2])).join('')}</div>` : ''}
      ${trending.length ? `<h2>Trending</h2><div class="row">${trending.map(s => card(s)).join('')}</div>` : ''}

      ${
        moods.length
          ? `<h2>Browse by mood</h2><div class="moods">${moods
              .map(
                ([n, m]) =>
                  `<button class="mood" data-mood="${n}" style="background:linear-gradient(135deg,hsl(${m[1]} 80% 50%),hsl(${m[2]} 75% 30%))"><span>${m[0]}</span>${n}</button>`
              )
              .join('')}</div>`
          : ''
      }
    </div>`;

  heroFill();
  sideMore();
}

const ctls = () => `<div class="ctl"><button class="ib pv" data-act="prev" aria-label="Previous">${ic('prev')}</button><button class="ib pp" data-act="toggle" aria-label="${St.playing ? 'Pause' : 'Play'}">${ic(St.playing ? 'pause' : 'play')}</button><button class="ib nx" data-act="next" aria-label="Next">${ic('next')}</button></div>`;
const seek = s => `<div class="prog"><span class="cur">${fmt(St.t)}</span><input class="seek" type="range" min="0" max="${s.dur}" step="1" value="${Math.floor(St.t)}" aria-label="Seek"><span>${fmt(s.dur)}</span></div>`;
const like = s => `<button class="ib ${St.liked.has(s.id) ? 'on' : ''}" data-act="like" aria-pressed="${St.liked.has(s.id)}" aria-label="Like">${ic('heart', St.liked.has(s.id))}</button>`;

function player() {
  const s = cur();
  document.body.classList.toggle('pl', St.playing);
  $('#mini').innerHTML = `<button class="np" data-act="open" aria-label="Open full screen player">${art(s)}<div><div class="tt"><b>${s.title}</b></div><small class="tt" style="display:block">${s.artist}</small></div></button><div>${ctls()}${seek(s)}</div><div class="vol">${like(s)}<input id="vol" type="range" min="0" max="100" value="${St.vol}" aria-label="Volume"></div>`;
  $('#full').style.background = `radial-gradient(80% 60% at 50% 0%,hsl(${s.h1} 80% 38%),transparent),radial-gradient(70% 50% at 50% 100%,hsl(${s.h2} 80% 28%),#0B0B0F)`;
  $('#full').innerHTML = `<div class="fi"><button class="ib cl" data-act="close" aria-label="Close player">${ic('down')}</button>${art(s)}<div><h2 class="ft" style="margin:0">${s.title}</h2><p class="mu">${s.artist} · ${s.album}</p></div><div class="viz" aria-hidden="true">${Array.from({ length: 24 }, (_, i) => `<i style="--d:-${((i * 37) % 10) / 10}s"></i>`).join('')}</div>${seek(s)}<div class="ctl">${ctls().replace('<div class="ctl">', '').replace(/<\/div>$/, '')}${like(s)}</div></div>`;
  $$('input[type=range]').forEach(r => r.style.setProperty('--p', (r.max ? (r.value / r.max) * 100 : 0) + '%'));
  tick();
  adapt();
  heroFill();
  sideMore();
}

function tick() {
  const s = cur(), p = (St.t / s.dur) * 100;
  $('#mini').style.setProperty('--pp', p + '%');
  $$('.seek').forEach(r => { r.value = Math.floor(St.t); r.style.setProperty('--p', p + '%'); });
  $$('.cur').forEach(e => (e.textContent = fmt(St.t)));
}

function play(i) {
  St.cur = i;
  St.t = 0;
  St.playing = true;
  St.log.push({ s: i, h: 'Just now' });
  lsSet('sunlo.playlog', St.log);
  tone();
  player();
}

function step(d) { play((St.cur + d + S.length) % S.length); }

function toggleLike(id) {
  St.liked.has(id) ? St.liked.delete(id) : St.liked.add(id);
  lsSet('sunlo.liked', [...St.liked]);
  player();
}

function signOut() {
  lsSet('sunlo.jwt', '');
  lsSet('sunlo.user', null);
  location.replace('login.html');
}

function drawer(on) { document.body.classList.toggle('drawer', !!on); }

function sideMore() {
  const likedSongs = S.filter(s => St.liked.has(s.id)).slice(0, 3);
  $('#sm').innerHTML = `
    <div class="sd">Your playlists</div>
    ${
      St.pls.length
        ? St.pls.map(p => `<button class="sl" data-go="my-playlists.html">${ic('pls')}<span class="tt">${esc(p.name)}</span></button>`).join('')
        : '<small class="sl mu">No playlists yet</small>'
    }
    <div class="sd">Quick favourites</div>
    ${
      likedSongs.length
        ? likedSongs.map(s => `<button class="sl" data-play="${s.id}">${ic('play')}<span class="tt">${s.title}</span></button>`).join('')
        : '<small class="sl mu">No liked songs</small>'
    }`;
}

function setTheme(n) {
  const mode = n === 'light' ? 'light' : 'dark';
  document.documentElement.dataset.theme = mode;
  lsSet('sunlo.theme', mode);
  const b = $('#th');
  b.innerHTML = ic(mode === 'dark' ? 'moon' : 'sun');
  b.setAttribute('aria-pressed', mode === 'dark');
  b.title = mode === 'dark' ? 'Dark Mode active' : 'Light Mode active';
}

function userUI() {
  const u = St.user;
  const initial = (u.name.trim()[0] || 'S').toUpperCase();
  $('#av').innerHTML = u.photo ? `<img src="${u.photo}" alt="${esc(u.name)}">` : initial;
}

document.addEventListener('click', e => {
  const t = e.target.closest('[data-play],[data-act],[data-mood],[data-go]');
  if (!t) return;
  const d = t.dataset;
  if (d.play !== undefined) play(+d.play);
  else if (d.mood) play(S.find(s => s.mood == d.mood)?.id ?? 0);
  else if (d.go) location.href = d.go;
  else {
    const a = d.act;
    if (a == 'toggle' || a == 'play') {
      if (a == 'play' && St.playing) return;
      St.playing = !St.playing;
      St.playing ? tone() : vol();
      vol();
      player();
    } else if (a == 'next') step(1);
    else if (a == 'prev') step(-1);
    else if (a == 'like') toggleLike(St.cur);
    else if (a == 'open') { $('#full').classList.add('open'); $('#full').setAttribute('aria-hidden', 'false'); }
    else if (a == 'close') { $('#full').classList.remove('open'); $('#full').setAttribute('aria-hidden', 'true'); }
    else if (a == 'mode') { St.mode = { auto: 'calm', calm: 'energy', energy: 'auto' }[St.mode]; adapt(); }
    else if (a == 'theme') setTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark');
    else if (a == 'signout') signOut();
    else if (a == 'menu') drawer(1);
    else if (a == 'scrim') drawer(0);
  }
});

// 3D Tilt & Hover Glow on Cards
let HC = null;
const RM = matchMedia('(prefers-reduced-motion:reduce)').matches;
function offC() {
  if (!HC) return;
  HC.classList.remove('on');
  HC.style.removeProperty('--rx');
  HC.style.removeProperty('--ry');
  HC.style.removeProperty('--gx');
  HC.style.removeProperty('--gy');
  HC = null;
}

document.addEventListener('pointermove', e => {
  if (e.pointerType != 'mouse') return;
  const c = e.target.closest && e.target.closest('.card');
  if (!c) { offC(); return; }
  if (c !== HC) { offC(); HC = c; c.classList.add('on'); }
  const b = c.getBoundingClientRect(), a = c.querySelector('.art').getBoundingClientRect(), x = (e.clientX - b.left) / b.width, y = (e.clientY - b.top) / b.height, ax = (e.clientX - a.left) / a.width;
  c.style.setProperty('--mx', e.clientX - a.left + 'px');
  c.style.setProperty('--my', e.clientY - a.top + 'px');
  c.style.setProperty('--px', ax.toFixed(3));
  if (!RM) {
    c.style.setProperty('--ry', ((x - 0.5) * 16).toFixed(2) + 'deg');
    c.style.setProperty('--rx', ((0.5 - y) * 16).toFixed(2) + 'deg');
  }
  c.style.setProperty('--gx', 50 + (x - 0.5) * 30 + '%');
  c.style.setProperty('--gy', 50 + (y - 0.5) * 30 + '%');
});

document.addEventListener('pointerout', e => { if (!e.relatedTarget) offC(); });

// Drag-to-scroll on Horizontal Card Rows
let DR = null;
document.addEventListener('pointerdown', e => {
  const w = e.pointerType == 'mouse' && !e.button && e.target.closest ? e.target.closest('.row') : null;
  DR = w ? { r: w, x: e.clientX, l: w.scrollLeft, m: 0 } : null;
});
document.addEventListener('pointermove', e => {
  if (DR && e.buttons) {
    const d = e.clientX - DR.x;
    if (Math.abs(d) > 5) { DR.m = 1; DR.r.classList.add('drag'); }
    if (DR.m) DR.r.scrollLeft = DR.l - d;
  }
});
document.addEventListener('pointerup', () => { if (DR) DR.r.classList.remove('drag'); });
document.addEventListener('click', e => { if (DR && DR.m) { e.stopPropagation(); e.preventDefault(); } DR = null; }, true);

document.addEventListener('input', e => {
  const t = e.target;
  if (t.id == 'q') { St.q = t.value; renderHome(); }
  else if (t.id == 'vol') { St.vol = +t.value; t.style.setProperty('--p', t.value + '%'); vol(); }
  else if (t.classList.contains('seek')) { St.t = +t.value; tick(); }
});

document.addEventListener('keydown', e => { if (e.key == 'Escape') $('#full').classList.remove('open'); });

setInterval(() => {
  if (!St.playing) return;
  St.t += 0.25;
  if (St.t >= cur().dur) step(1);
  else tick();
}, 250);

// Initialize Home Page
setTheme(lsGet('sunlo.theme', 'dark'));
userUI();

$('#nav').innerHTML = $('#bn').innerHTML = `
  <button class="on" data-go="home.html">${ic('home')}<span>Home</span></button>
  <button data-go="favourites.html">${ic('fav')}<span>Favourites</span></button>
  <button data-go="sunlo-mixes.html">${ic('mix')}<span>Sunlo Mixes</span></button>
  <button data-go="my-playlists.html">${ic('pls')}<span>My Playlists</span></button>
  <button data-go="history.html">${ic('hist')}<span>History</span></button>
  <button data-go="settings.html">${ic('gear')}<span>Settings</span></button>`;

$('#v').innerHTML = `<div class="row" aria-busy="true" style="margin-top:20px">${'<div class="sk"></div>'.repeat(5)}</div>`;
$('#dots').innerHTML = Array.from({ length: 24 }, (_, i) => {
  const z = [3, 4, 5, 3, 6][i % 5];
  return `<i class="pt" style="left:${(i * 41 + 7) % 98}%;width:${z}px;height:${z}px;background:${['#FFB703', '#FB8500'][i % 2]};animation-duration:${14 + ((i * 5) % 12)}s;animation-delay:-${(i * 3.7) % 20}s"></i>`;
}).join('');

player();
setTimeout(renderHome, 350);