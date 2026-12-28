// Auth guard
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
  heart: ['', 'M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z'],
  home: ['', 'M3 11l9-8 9 8v9a1 1 0 01-1 1h-5v-6H9v6H4a1 1 0 01-1-1z'],
  mix: ['', 'M12 3l1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2z'],
  pls: ['', 'M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01'],
  down: ['', 'M6 9l6 6 6-6'],
  sun: ['', 'M12 16a4 4 0 100-8 4 4 0 000 8zM12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5L19 19M5 19l1.5-1.5M17.5 6.5L19 5'],
  moon: ['', 'M21 12.8A9 9 0 1111.2 3a7 7 0 009.8 9.8z'],
  plus: ['', 'M12 5v14M5 12h14'],
  x: ['', 'M6 6l12 12M18 6L6 18'],
  mix: ['', 'M12 3l1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2z'],
  hist: ['', 'M12 7v5l3 2M21 12a9 9 0 11-18 0 9 9 0 0118 0z'],
  gear: ['', 'M12 15a3 3 0 100-6 3 3 0 000 6zM19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 01-2.83 2.83l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09a1.65 1.65 0 00-1-1.51 1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l.06-.06a1.65 1.65 0 00.33-1.82 1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09a1.65 1.65 0 001.51-1 1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06a1.65 1.65 0 001.82.33H9a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06a1.65 1.65 0 00-.33 1.82V9c.26.6.77 1.02 1.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z']
};
I.fav = I.heart;

const ic = (n, fill) => `<svg class="${I[n][0]}" viewBox="0 0 24 24"${fill ? ' style="fill:currentColor"' : ''}><path d="${I[n][1]}"/></svg>`;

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

// Curated Sunlo Playlists from your screenshot
const SUNLO_MIXES = [
  { id: 'salon', emoji: '✂️', name: 'Deluxe Salon', tag: 'Grooming & Glow', desc: 'Smooth R&B and mirror-check beats while getting styled.', g1: '#ff5d8f', g2: '#7209b7', ids: [4, 0, 7] },
  { id: 'bus', emoji: '🚌', name: 'Bus Driver', tag: 'Highway Classics', desc: 'Full-volume roadtrip anthems for long highway stretches.', g1: '#f77f00', g2: '#d62828', ids: [0, 6, 3] },
  { id: 'bhojpuri', emoji: '🐃', name: 'Bhojpuri Bangers', tag: 'Desi Bass', desc: 'Unstoppable high-energy beats guaranteed to hype any room.', g1: '#ff9e00', g2: '#9b2226', ids: [3, 6, 0] },
  { id: 'bartan', emoji: '🫧', name: 'Bartan Time', tag: 'Kitchen Karaoke', desc: 'Upbeat sing-alongs to make dishwashing fly by.', g1: '#00b4d8', g2: '#0077b6', ids: [0, 4, 6] },
  { id: 'mistri', emoji: '🏠', name: 'Raju Mistri', tag: 'Heavy Duty', desc: 'High-tempo power tracks built for grinding and getting work done.', g1: '#e85d04', g2: '#370617', ids: [3, 2, 6] },
  { id: 'papa', emoji: '👨', name: 'Papa Ke Gaane', tag: 'Evergreen Gold', desc: 'Warm, nostalgic melodies for peaceful mornings and tea time.', g1: '#ffb703', g2: '#8f5d00', ids: [7, 1, 5] },
  { id: 'corporate', emoji: '💻', name: 'Corporate Majdoor', tag: 'Deadline Mode', desc: 'Deep focus instrumentals for spreadsheets, meetings & late sprints.', g1: '#3a86ff', g2: '#1d3557', ids: [2, 1, 5] }
];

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
const L = s => S.find(x => x.album == s.album);
const cv = a => `<svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${SC[a] || ''}</svg>`;
const art = s => `<div class="art" style="${bg(L(s))}">${cv(s.album)}</div>`;
const fmt = t => Math.floor(t / 60) + ':' + String(Math.floor(t % 60)).padStart(2, '0');
const lsGet = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch (e) { return d; } };
const lsSet = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };

const St = {
  pls: lsGet('sunlo.pls', [{ name: 'Late Night Drive', ids: [1, 5, 7] }, { name: 'Gym Energy', ids: [3, 6, 0] }]),
  selectedMix: 'salon',
  cur: 4,
  playing: false,
  t: 0,
  vol: 60,
  mode: 'auto',
  liked: new Set(lsGet('sunlo.liked', [0, 4])),
  q: '',
  toast: '',
  user: lsGet('sunlo.user', { name: 'Sunlo User', email: 'you@example.com' })
};

const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const hr = () => new Date().getHours();
const cur = () => S[St.cur];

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
  r.setProperty('--glow', (hi ? 0.55 : 0.3) * (night ? 0.7 : 1));
  document.body.classList.toggle('night', night);
  $('#ad').innerHTML = `Adaptive UI: ${{ auto: 'Auto', calm: 'Calm', energy: 'Energy' }[St.mode]} <small>${hi ? '⚡ Energetic' : '🌊 Calm'}${night ? ' · 🌙 Night' : ''}</small>`;
}

const songRow = s => `
  <button class="song ${St.cur == s.id ? 'on' : ''}" data-play="${s.id}">
    ${art(s)}
    <span class="tt"><b>${s.title}</b><br><small>${s.artist}</small></span>
    <small class="al">${s.album}</small>
    <small>${fmt(s.dur)}</small>
  </button>`;

function renderMixes() {
  const q = St.q.trim().toLowerCase();
  const visibleMixes = SUNLO_MIXES.filter(m =>
    !q ||
    m.name.toLowerCase().includes(q) ||
    m.desc.toLowerCase().includes(q) ||
    m.ids.some(id => (S[id].title + S[id].artist).toLowerCase().includes(q))
  );

  const active = SUNLO_MIXES.find(m => m.id === St.selectedMix) || visibleMixes[0] || SUNLO_MIXES[0];

  $('#v').innerHTML = `
    <div class="view">
      <div style="display:flex;align-items:baseline;justify-content:space-between;flex-wrap:wrap;gap:8px;margin:6px 0 16px">
        <div>
          <h1 style="font-size:clamp(26px,4vw,38px);font-weight:800;letter-spacing:-.03em">Sunlo Mixes</h1>
          <p class="mu" style="margin-top:4px">Handcrafted playlists for every desi mood, commute, and daily chore.</p>
        </div>
        ${St.toast ? `<span class="pill" style="border-color:var(--ac);color:var(--ac)">${esc(St.toast)}</span>` : ''}
      </div>

      ${
        visibleMixes.length
          ? `<div class="mix-grid">
              ${visibleMixes
                .map(
                  m => `
                <div class="mix-card ${active && active.id === m.id ? 'active' : ''}" data-select="${m.id}" style="background:linear-gradient(135deg,${m.g1},${m.g2});cursor:pointer">
                  <div>
                    <div class="mix-top">
                      <span class="mix-emoji">${m.emoji}</span>
                      <span class="mix-badge">${m.tag}</span>
                    </div>
                    <div class="mix-title">${m.name}</div>
                    <div class="mix-sub">${m.desc}</div>
                  </div>
                  <div class="mix-foot">
                    <small style="color:rgba(255,255,255,.85)">${m.ids.length} tracks</small>
                    <button class="mix-play" data-playmix="${m.id}" aria-label="Play ${m.name}">${ic('play')}</button>
                  </div>
                </div>`
                )
                .join('')}
            </div>`
          : `<div class="empty">No Sunlo mixes match "${esc(St.q)}".</div>`
      }

      ${
        active
          ? `<div class="mix-detail">
              <div class="mix-detail-head">
                <div style="display:flex;align-items:center;gap:14px">
                  <span style="font-size:36px">${active.emoji}</span>
                  <div>
                    <h2 style="margin:0">${active.name}</h2>
                    <small>${active.desc}</small>
                  </div>
                </div>
                <div style="display:flex;gap:10px;flex-wrap:wrap">
                  <button class="pill" data-save="${active.id}">${ic('plus')} Save to My Playlists</button>
                  <button class="cta sv" data-playmix="${active.id}">${ic('play')} Play Mix</button>
                </div>
              </div>
              ${active.ids.map(id => songRow(S[id])).join('')}
            </div>`
          : ''
      }
    </div>`;

  sideMore();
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
  renderMixes();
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
  tone();
  player();
}

function step(d) {
  const mix = SUNLO_MIXES.find(m => m.id === St.selectedMix);
  if (mix && mix.ids.includes(St.cur)) {
    const idx = mix.ids.indexOf(St.cur);
    play(mix.ids[(idx + d + mix.ids.length) % mix.ids.length]);
  } else {
    play((St.cur + d + S.length) % S.length);
  }
}

function saveMixToUser(mixId) {
  const mix = SUNLO_MIXES.find(m => m.id === mixId);
  if (!mix) return;
  const label = `${mix.emoji} ${mix.name}`;
  if (!St.pls.some(p => p.name === label)) {
    St.pls.push({ name: label, ids: [...mix.ids] });
    lsSet('sunlo.pls', St.pls);
    St.toast = `Saved "${mix.name}" to My Playlists!`;
  } else {
    St.toast = `"${mix.name}" is already in My Playlists.`;
  }
  renderMixes();
  setTimeout(() => { St.toast = ''; renderMixes(); }, 2800);
}

function signOut() {
  lsSet('sunlo.jwt', '');
  lsSet('sunlo.user', null);
  location.replace('login.html');
}

function drawer(on) { document.body.classList.toggle('drawer', !!on); }

function sideMore() {
  $('#sm').innerHTML = `
    <div class="sd">Sunlo Mixes</div>
    ${SUNLO_MIXES.map(m => `<button class="sl" data-select="${m.id}"><span>${m.emoji}</span><span class="tt">${m.name}</span></button>`).join('')}`;
}

function setTheme(n) {
  document.documentElement.dataset.theme = n;
  lsSet('sunlo.theme', n);
  const b = $('#th');
  b.innerHTML = ic(n == 'dark' ? 'moon' : 'sun');
  b.setAttribute('aria-pressed', n == 'dark');
}

function userUI() { $('#av').textContent = $('#pav').textContent = (St.user.name.trim()[0] || 'S').toUpperCase(); }
function openP() { $('#pn').value = St.user.name; $('#pe').value = St.user.email; $('#pm').hidden = false; $('#pn').focus(); }
function closeP() { $('#pm').hidden = true; }

document.addEventListener('click', e => {
  if (e.target.id == 'pm') { closeP(); return; }
  const t = e.target.closest('[data-play],[data-playmix],[data-select],[data-save],[data-act],[data-go]');
  if (!t) return;
  const d = t.dataset;
  if (d.play !== undefined) play(+d.play);
  else if (d.playmix) {
    St.selectedMix = d.playmix;
    const mix = SUNLO_MIXES.find(m => m.id === d.playmix);
    if (mix) play(mix.ids[0]);
  } else if (d.select) {
    St.selectedMix = d.select;
    drawer(0);
    renderMixes();
  } else if (d.save) saveMixToUser(d.save);
  else if (d.go) location.href = d.go;
  else {
    const a = d.act;
    if (a == 'toggle') { St.playing = !St.playing; St.playing ? tone() : vol(); vol(); player(); }
    else if (a == 'next') step(1);
    else if (a == 'prev') step(-1);
    else if (a == 'like') {
      St.liked.has(St.cur) ? St.liked.delete(St.cur) : St.liked.add(St.cur);
      lsSet('sunlo.liked', [...St.liked]);
      player();
    } else if (a == 'open') { $('#full').classList.add('open'); $('#full').setAttribute('aria-hidden', 'false'); }
    else if (a == 'close') { $('#full').classList.remove('open'); $('#full').setAttribute('aria-hidden', 'true'); }
    else if (a == 'mode') { St.mode = { auto: 'calm', calm: 'energy', energy: 'auto' }[St.mode]; adapt(); }
    else if (a == 'theme') setTheme(document.documentElement.dataset.theme == 'dark' ? 'light' : 'dark');
    else if (a == 'profile') openP();
    else if (a == 'pclose') closeP();
    else if (a == 'psave') {
      St.user = { name: $('#pn').value.trim() || St.user.name, email: $('#pe').value.trim() || St.user.email };
      lsSet('sunlo.user', St.user);
      userUI();
      closeP();
    } else if (a == 'signout') signOut();
    else if (a == 'menu') drawer(1);
    else if (a == 'scrim') drawer(0);
  }
});

document.addEventListener('input', e => {
  const t = e.target;
  if (t.id == 'q') { St.q = t.value; renderMixes(); }
  else if (t.id == 'vol') { St.vol = +t.value; t.style.setProperty('--p', t.value + '%'); vol(); }
  else if (t.classList.contains('seek')) { St.t = +t.value; tick(); }
});

document.addEventListener('keydown', e => { if (e.key == 'Escape') { $('#full').classList.remove('open'); closeP(); } });

setInterval(() => {
  if (!St.playing) return;
  St.t += 0.25;
  if (St.t >= cur().dur) step(1);
  else tick();
}, 250);

setTheme(lsGet('sunlo.theme', 'dark'));
userUI();
$('#nav').innerHTML = $('#bn').innerHTML = `
  <button data-go="home.html">${ic('home')}<span>Home</span></button>
  <button class="on" data-go="favourites.html">${ic('fav')}<span>Favourites</span></button>
  <button data-go="sunlo-mixes.html">${ic('mix')}<span>Sunlo Mixes</span></button>
  <button data-go="my-playlists.html">${ic('pls')}<span>My Playlists</span></button>
  <button data-go="history.html">${ic('hist')}<span>History</span></button>
  <button data-go="settings.html">${ic('gear')}<span>Settings</span></button>`;
$('#dots').innerHTML = Array.from({ length: 26 }, (_, i) => {
  const z = [3, 4, 5, 3, 6][i % 5];
  return `<i class="pt" style="left:${(i * 41 + 7) % 98}%;width:${z}px;height:${z}px;background:${['#FFB703', '#FB8500', '#FFB000', '#FF7A00'][i % 4]};animation-duration:${14 + ((i * 5) % 12)}s;animation-delay:-${(i * 3.7) % 20}s"></i>`;
}).join('');

player();