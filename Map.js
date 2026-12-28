
// Style of music for each place. File name is made from the place name:
// Bihar -> songs/bihar.mp3, Tamil Nadu -> songs/tamil-nadu.mp3
const MUSIC = {
  'Andaman and Nicobar Islands': 'Island folk', 'Andhra Pradesh': 'Telugu', 'Arunachal Pradesh': 'Arunachali folk',
  'Assam': 'Assamese Bihu', 'Bihar': 'Bhojpuri', 'Chandigarh': 'Punjabi pop', 'Chhattisgarh': 'Chhattisgarhi',
  'Dadra and Nagar Haveli and Daman and Diu': 'Gujarati folk', 'Delhi': 'Hindi pop', 'Goa': 'Konkani',
  'Gujarat': 'Gujarati Garba', 'Haryana': 'Haryanvi', 'Himachal Pradesh': 'Pahari', 'Jammu and Kashmir': 'Kashmiri',
  'Jharkhand': 'Nagpuri', 'Karnataka': 'Kannada', 'Kerala': 'Malayalam', 'Ladakh': 'Ladakhi folk',
  'Lakshadweep': 'Island folk', 'Madhya Pradesh': 'Malwi folk', 'Maharashtra': 'Marathi Lavani', 'Manipur': 'Manipuri',
  'Meghalaya': 'Khasi', 'Mizoram': 'Mizo', 'Nagaland': 'Naga folk', 'Odisha': 'Odia', 'Puducherry': 'Tamil',
  'Punjab': 'Punjabi Bhangra', 'Rajasthan': 'Rajasthani folk', 'Sikkim': 'Nepali folk', 'Tamil Nadu': 'Tamil',
  'Telangana': 'Telangana folk', 'Tripura': 'Kokborok', 'Uttar Pradesh': 'Awadhi', 'Uttarakhand': 'Garhwali',
  'West Bengal': 'Bengali',
  // Global (other countries show "Music of <country>")
  'India': 'Bollywood', 'United States of America': 'American pop', 'United Kingdom': 'British rock',
  'Brazil': 'Samba', 'Spain': 'Flamenco', 'Japan': 'J-pop', 'South Korea': 'K-pop', 'Nigeria': 'Afrobeats',
  'Jamaica': 'Reggae', 'Argentina': 'Tango'
};

const $ = s => document.querySelector(s);
const svg = $('#map'), audio = new Audio();
const slug = n => n.toLowerCase().replace(/[^a-z]+/g, '-');
let view = 'india', zoom = 1, playing = false, name = '', ac, gain, timer, token = 0;

function stop() {
  token++;
  audio.pause();
  clearInterval(timer);
}

// Placeholder tune, used until the mp3 for a place exists
function demo() {
  ac = ac || new (window.AudioContext || window.webkitAudioContext)();
  ac.resume();
  gain = gain || ac.createGain();
  gain.connect(ac.destination);
  gain.gain.value = $('#vol').value / 600;
  const seed = [...name].reduce((a, c) => a + c.charCodeAt(0), 0);
  let i = 0;
  clearInterval(timer);
  timer = setInterval(() => {
    const o = ac.createOscillator();
    o.type = 'triangle';
    o.frequency.value = 220 * 2 ** ([0, 2, 4, 7, 9, 12][(seed + i * (seed % 5 + 1)) % 6] / 12);
    i++;
    o.connect(gain);
    o.start();
    o.stop(ac.currentTime + .2);
  }, 240 + seed % 120);
}

function start() {
  stop();
  const mine = token;
  playing = true;
  $('#pp').textContent = 'Pause';
  $('#pp').disabled = false;
  const style = MUSIC[name] || 'Music of ' + name;
  $('#song').textContent = style;
  $('#place').textContent = name;
  audio.src = `songs/${slug(name)}.mp3`;
  audio.volume = $('#vol').value / 100;
  audio.loop = true;
  audio.play().catch(() => {
    if (mine !== token) return; // another place was tapped meanwhile
    $('#place').textContent = `${name}: demo tune (add songs/${slug(name)}.mp3)`;
    demo();
  });
}

const SHORT = {
  'Andaman and Nicobar Islands': 'Andaman & Nicobar', 'Dadra and Nagar Haveli and Daman and Diu': 'DNH & DD',
  'United States of America': 'USA', 'United Kingdom': 'UK', 'Democratic Republic of the Congo': 'DR Congo',
  'Central African Republic': 'C. African Rep.', 'United Republic of Tanzania': 'Tanzania'
};
// Tiny places: name appears after zooming in
const TINY = ['Andaman and Nicobar Islands', 'Chandigarh', 'Dadra and Nagar Haveli and Daman and Diu', 'Delhi', 'Goa', 'Lakshadweep', 'Puducherry'];

function addLabels() {
  const areas = MAP_DATA[view].areas;
  // ★★★ INDIA: animated dots instead of state names ★★★
  if (view === 'india') {
    svg.insertAdjacentHTML('beforeend', Object.values(areas).map((a, i) =>
      `<circle class="wave" cx="${a[1]}" cy="${a[2]}" r="3" style="animation-delay:-${(i % 8) / 4}s"/>` +
      `<circle class="dot" cx="${a[1]}" cy="${a[2]}" r="3"/>`
    ).join(''));
    return;
  }
  // ★★★ END ★★★
  svg.insertAdjacentHTML('beforeend', Object.keys(areas).map(n =>
    `<text data-label="${n}" x="${areas[n][1]}" y="${areas[n][2]}"${view === 'india' && TINY.includes(n) ? ' class="tiny"' : ''}>${SHORT[n] || n}</text>`
  ).join(''));
}

function mark() {
  svg.querySelectorAll('.ring').forEach(e => e.remove());
  svg.querySelectorAll('.on').forEach(e => e.classList.remove('on'));
  const a = MAP_DATA[view].areas[name];
  if (!a) return;
  svg.querySelector(`[data-name="${CSS.escape(name)}"]`).classList.add('on');
  svg.insertAdjacentHTML('beforeend', `<circle class="ring" cx="${a[1]}" cy="${a[2]}" r="10"/>`);
}

function select(n) {
  name = n;
  $('#pick').value = n;
  mark();
  if (view === 'world') face(n);
  start();
}

function setZoom(z) {
  zoom = Math.min(4, Math.max(1, z));
  svg.style.width = svg.style.height = zoom * 100 + '%';
  svg.classList.toggle('zoomed', zoom >= 2);
  if (view === 'world' && shapes.length) draw();
}

function show(v) {
  view = v;
  const { box, areas } = MAP_DATA[v];
  const names = Object.keys(areas).sort();
  svg.setAttribute('viewBox', v === 'world' ? '-225 -225 450 450' : box);
  svg.classList.toggle('globe', v === 'world');
  $('#left').hidden = $('#right').hidden = v !== 'world';
  svg.innerHTML = names.map(n => `<path d="${areas[n][0]}" data-name="${n}" tabindex="0" role="button" aria-label="${n}"><title>${n}</title></path>`).join('');
  $('#pick').innerHTML = `<option value="" disabled selected>${v === 'india' ? 'Choose a state' : 'Choose a country'}</option>` + names.map(n => `<option>${n}</option>`).join('');
  document.querySelectorAll('.tab').forEach(b => {
    b.classList.toggle('on', b.dataset.view === v);
    b.setAttribute('aria-pressed', b.dataset.view === v);
  });
  if (v === 'world') buildGlobe();
  addLabels();
  setZoom(1);
  mark();
  if (v === 'world') draw();
}

svg.addEventListener('click', e => { const p = e.target.closest('path'); if (p) select(p.dataset.name); });
svg.addEventListener('keydown', e => {
  if ((e.key === 'Enter' || e.key === ' ') && e.target.dataset.name) { e.preventDefault(); select(e.target.dataset.name); }
});
$('#pick').onchange = e => select(e.target.value);
document.querySelectorAll('.tab').forEach(b => (b.onclick = () => show(b.dataset.view)));
$('#in').onclick = () => setZoom(zoom + .5);
$('#out').onclick = () => setZoom(zoom - .5);
$('#pp').onclick = () => {
  if (!playing) return start();
  playing = false;
  stop();
  $('#pp').textContent = 'Play';
};
$('#vol').oninput = e => {
  audio.volume = e.target.value / 100;
  if (gain) gain.gain.value = e.target.value / 600;
};
$('#menu').onclick = () => document.body.classList.add('drawer');
$('#scrim').onclick = () => document.body.classList.remove('drawer');

function theme(t) {
  document.documentElement.dataset.theme = t;
  localStorage.setItem('sunlo.theme', JSON.stringify(t));
}
$('#th').onclick = () => theme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark');
let saved = 'dark';
try { saved = JSON.parse(localStorage.getItem('sunlo.theme')) || 'dark'; } catch (e) {}
theme(saved);

// ---- Sidebar, same as home page ----
const ICONS = {
  home: 'M3 11l9-8 9 8v9a1 1 0 01-1 1h-5v-6H9v6H4a1 1 0 01-1-1z',
  map: 'M9 4L3 6v14l6-2 6 2 6-2V4l-6 2zM9 4v14M15 6v14',
  fav: 'M20.8 4.6a5.5 5.5 0 00-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 00-7.8 7.8L12 21.2l8.8-8.8a5.5 5.5 0 000-7.8z',
  mix: 'M12 3l1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2z',
  pls: 'M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01',
  hist: 'M12 7v5l3 2M21 12a9 9 0 11-18 0 9 9 0 0118 0z',
  gear: 'M4 7h10M18 7h2M4 17h2M10 17h10M16 5v4M8 15v4',
  play: 'M8 5v14l11-7z'
};
const ic = n => `<svg viewBox="0 0 24 24"><path d="${ICONS[n]}"/></svg>`;

$('#nav').innerHTML = $('#bn').innerHTML = [
  ['home', 'home', 'Home'], ['Map', 'map', 'Map'], ['favourites', 'fav', 'Favourites'],
  ['sunlo-mixes', 'mix', 'Sunlo Mixes'], ['my-playlists', 'pls', 'My Playlists'],
  ['history', 'hist', 'History'], ['settings', 'gear', 'Settings']
].map(([f, i, l]) => `<button class="${f === 'Map' ? 'on' : ''}" onclick="location.href='${f}.html'">${ic(i)}<span>${l}</span></button>`).join('');

const read = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch (e) { return d; } };
const esc = t => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
// Same song order as S in home.js
const TITLES = ['Golden Hour Drive', 'Midnight Rain', 'Deep Focus', 'Run It Up', 'Slow Dance', 'Lullaby Sky', 'Friday Lights', 'Sunlit Window'];
const pls = read('sunlo.pls', [{ name: 'Late Night Drive' }, { name: 'Gym Energy' }]);
const liked = read('sunlo.liked', [0, 4]).filter(i => TITLES[i]).slice(0, 3);
const link = (page, icon, text) => `<button class="sl" onclick="location.href='${page}.html'">${ic(icon)}<span class="tt">${esc(text)}</span></button>`;

$('#sm').innerHTML =
  '<div class="sd">Your playlists</div>' +
  (pls.map(p => link('my-playlists', 'pls', p.name)).join('') || '<small class="sl mu">No playlists yet</small>') +
  '<div class="sd">Quick favourites</div>' +
  (liked.map(i => link('favourites', 'play', TITLES[i])).join('') || '<small class="sl mu">No liked songs</small>');

$('#signout').onclick = () => {
  localStorage.setItem('sunlo.jwt', '""');
  localStorage.setItem('sunlo.user', 'null');
  location.replace('login.html');
};

// ---- Rotating globe ----
let lon = 78, lat = 20, drag = null, moved = false, target = null, shapes = [];
const RAD = Math.PI / 180, R = 200;
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
// Turn the flat map points back into longitude and latitude
const toGeo = (x, y) => [x * 0.36 - 180, 84 - y * 0.36];

function project([lo, la]) {
  const l = (lo - lon) * RAD, p = la * RAD, c = lat * RAD;
  return [
    R * Math.cos(p) * Math.sin(l),
    -R * (Math.cos(c) * Math.sin(p) - Math.sin(c) * Math.cos(p) * Math.cos(l)),
    Math.sin(c) * Math.sin(p) + Math.cos(c) * Math.cos(p) * Math.cos(l) // below 0 = back side
  ];
}

function buildGlobe() {
  svg.insertAdjacentHTML('afterbegin', `<defs><radialGradient id="sea" cx="35%" cy="30%"><stop offset="0" stop-color="#2b3f66"/><stop offset="1" stop-color="#070a14"/></radialGradient></defs><circle class="ocean" r="${R}" fill="url(#sea)"/>`);
  shapes = [...svg.querySelectorAll('path')].map(el => ({
    el,
    rings: MAP_DATA.world.areas[el.dataset.name][0].split('Z').filter(Boolean)
      .map(r => r.slice(1).split('L').map(q => toGeo(...q.split(' ').map(Number))))
  }));
  for (const s of shapes) {
    // rough size in degrees of the largest piece
    s.size = Math.max(...s.rings.map(r => {
      const xs = r.map(p => p[0]), ys = r.map(p => p[1]);
      return Math.sqrt((Math.max(...xs) - Math.min(...xs)) * (Math.max(...ys) - Math.min(...ys)));
    }));
  }
}

function draw() {
  for (const { el, rings } of shapes) {
    let d = '';
    for (const ring of rings) {
      let front = false;
      const pts = ring.map(g => {
        let [x, y, z] = project(g);
        if (z >= 0) front = true;
        else { const k = R / (Math.hypot(x, y) || 1); x *= k; y *= k; } // keep on the edge
        return x.toFixed(1) + ' ' + y.toFixed(1);
      });
      if (front) d += 'M' + pts.join('L') + 'Z';
    }
    el.setAttribute('d', d);
  }
  for (const { el, size } of shapes) {
    const n = el.dataset.name, c = MAP_DATA.world.areas[n];
    const label = svg.querySelector(`[data-label="${CSS.escape(n)}"]`);
    if (!label) continue;
    const [x, y, z] = project(toGeo(c[1], c[2]));
    label.setAttribute('x', x);
    label.setAttribute('y', y);
    // small countries get a name when you zoom in or select them
    label.style.display = z > 0.3 && (size * zoom > 12 || n === name) ? '' : 'none';
  }
  const dot = svg.querySelector('.ring'), a = MAP_DATA.world.areas[name];
  if (dot && a) {
    const [x, y, z] = project(toGeo(a[1], a[2]));
    dot.setAttribute('cx', x);
    dot.setAttribute('cy', y);
    dot.style.display = z > 0 ? '' : 'none';
  }
}

function face(n) {
  const a = MAP_DATA.world.areas[n];
  target = toGeo(a[1], a[2]);
}

const stage = $('.stage');
stage.addEventListener('pointerdown', e => {
  moved = false;
  if (view !== 'world') return;
  e.preventDefault();
  drag = { x: e.clientX, y: e.clientY, lon, lat };
  target = null;
});
addEventListener('pointermove', e => {
  if (!drag) return;
  const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
  if (Math.hypot(dx, dy) > 6) moved = true;
  if (!moved) return;
  lon = drag.lon - dx * 0.35 / zoom;
  lat = Math.max(-75, Math.min(75, drag.lat + dy * 0.35 / zoom));
  draw();
});
['pointerup', 'pointercancel'].forEach(t => addEventListener(t, () => (drag = null)));
// A drag must not count as a tap
stage.addEventListener('click', e => { if (moved) e.stopPropagation(); }, true);

function turn(dLon, dLat) {
  target = [lon + dLon, Math.max(-75, Math.min(75, lat + dLat))];
}
$('#left').onclick = () => turn(-30, 0);
$('#right').onclick = () => turn(30, 0);
addEventListener('keydown', e => {
  const k = { ArrowLeft: [-15, 0], ArrowRight: [15, 0], ArrowUp: [0, 10], ArrowDown: [0, -10] }[e.key];
  if (view !== 'world' || !k || /INPUT|SELECT/.test(e.target.tagName)) return;
  e.preventDefault();
  turn(...k);
});

(function spin() {
  requestAnimationFrame(spin);
  if (view !== 'world' || drag) return;
  if (target) {
    const d = ((target[0] - lon + 540) % 360) - 180;
    lon += d * 0.1;
    lat += (target[1] - lat) * 0.1;
    if (Math.abs(d) < 0.3 && Math.abs(target[1] - lat) < 0.3) target = null;
    draw();
  } else if (!name && !calm) {
    lon += 0.15;
    draw();
  }
})();

show('india');

// ★★★ FLOATING GLOBES (like the hearts on Favourites) ★★★
$('#dots').innerHTML = Array.from({ length: 26 }, (_, i) => {
  const z = [14, 18, 22, 16, 26][i % 5];
  const color = ['#FFB703', '#FB8500', '#4FC3F7', '#81D4FA'][i % 4];
  return `<i class="pt" style="left:${(i * 41 + 7) % 98}%;width:${z}px;height:${z}px;--gc:${color};animation-duration:${14 + ((i * 5) % 12)}s;animation-delay:-${(i * 3.7) % 20}s"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2c6 5 6 15 0 20M12 2c-6 5-6 15 0 20"/></svg></i>`;
}).join('');