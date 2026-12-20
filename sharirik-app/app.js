// शारीरिक अभ्यासक्रम: a small hash-routed PWA. Content lives in content/*.json.
const SECTIONS = [
  { id: 'niyuddha', name: 'नियुद्ध', sub: 'आत्मरक्षा के प्रयोग' },
  { id: 'dand', name: 'दंड', sub: 'जल्द आ रहा है', soon: true },
  { id: 'samata', name: 'समता', sub: 'जल्द आ रहा है', soon: true },
  { id: 'yogasan', name: 'योगासन', sub: 'जल्द आ रहा है', soon: true },
  { id: 'khel', name: 'खेल', sub: 'जल्द आ रहा है', soon: true },
];

const view = document.getElementById('view');
const titleEl = document.getElementById('title');
const backBtn = document.getElementById('back');
const cache = {};

const progress = {
  key: 'sharirik-progress',
  all() { try { return JSON.parse(localStorage.getItem(this.key)) || {}; } catch { return {}; } },
  has(id) { return Boolean(this.all()[id]); },
  toggle(id) {
    const p = this.all();
    if (p[id]) delete p[id]; else p[id] = new Date().toISOString();
    localStorage.setItem(this.key, JSON.stringify(p));
  },
};

function el(tag, attrs = {}, ...children) {
  const node = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (k === 'class') node.className = v;
    else if (k.startsWith('on')) node.addEventListener(k.slice(2), v);
    else node.setAttribute(k, v);
  }
  for (const c of children.flat(Infinity)) if (c != null) node.append(c);
  return node;
}

function show(...nodes) {
  view.replaceChildren(...nodes.flat(Infinity).filter(n => n != null));
}

async function load(sectionId) {
  if (!cache[sectionId]) {
    const res = await fetch(`content/${sectionId}.json`);
    cache[sectionId] = await res.json();
  }
  return cache[sectionId];
}

function setHeader(title, backTo) {
  titleEl.textContent = title;
  backBtn.hidden = !backTo;
  backBtn.onclick = () => { location.hash = backTo; };
  document.title = title;
}

function renderHome() {
  setHeader('शारीरिक अभ्यासक्रम');
  show(
    el('p', { class: 'intro' }, 'विषय चुनें'),
    el('ul', { class: 'list' }, SECTIONS.map(s => el('li', {},
      el('button', {
        class: 'item' + (s.soon ? ' soon' : ''),
        onclick: () => { if (!s.soon) location.hash = `#/${s.id}`; },
      }, el('span', {}, s.name, el('span', { class: 'sub' }, s.sub))))))
  );
}

async function renderSection(sectionId) {
  const data = await load(sectionId);
  const all = data.parts.flatMap(p => p.prayog);
  const done = all.filter(p => progress.has(`${sectionId}/${p.id}`)).length;
  setHeader(data.title, '#/');
  show(
    data.intro ? el('p', { class: 'intro' }, data.intro) : null,
    all.length ? el('div', {}, `पूरा हुआ: ${done} / ${all.length}`,
      el('div', { class: 'progress' }, el('span', { style: `width:${(done / all.length) * 100}%` }))) : null,
    data.parts.map(part => el('section', {},
      el('h2', {}, part.title),
      part.about ? el('p', { class: 'intro' }, part.about) : null,
      el('ul', { class: 'list' }, part.prayog.map(p => el('li', {},
        el('button', { class: 'item', onclick: () => { location.hash = `#/${sectionId}/${p.id}`; } },
          el('span', {}, p.name, p.short ? el('span', { class: 'sub' }, p.short) : null),
          progress.has(`${sectionId}/${p.id}`) ? el('span', { class: 'tick' }, '✓') : null)))))),
    data.source ? el('p', { class: 'source' }, data.source) : null
  );
}

async function renderPrayog(sectionId, prayogId) {
  const data = await load(sectionId);
  const p = data.parts.flatMap(x => x.prayog).find(x => x.id === prayogId);
  if (!p) { location.hash = `#/${sectionId}`; return; }
  const key = `${sectionId}/${p.id}`;
  setHeader(p.name, `#/${sectionId}`);
  const box = (cls, heading, items) => items?.length
    ? el('div', { class: `box ${cls}` }, el('h3', {}, heading), el('ul', {}, items.map(t => el('li', {}, t))))
    : null;
  const doneBtn = el('button', {
    class: 'primary' + (progress.has(key) ? ' done' : ''),
    onclick: () => { progress.toggle(key); renderPrayog(sectionId, prayogId); },
  }, progress.has(key) ? '✓ हो गया' : (p.steps?.length ? 'अभ्यास किया' : 'पढ़ लिया'));
  show(
    p.short ? el('p', { class: 'intro' }, p.short) : null,
    p.image ? el('div', { class: 'figure' }, el('img', { src: p.image, alt: p.name })) : null,
    p.audio ? el('audio', { controls: '', src: p.audio, preload: 'none' }) : null,
    p.position ? el('p', {}, el('strong', {}, 'स्थिति: '), p.position) : null,
    (p.text || []).map(t => el('p', {}, t)),
    p.points?.length ? el('ul', { class: 'points' }, p.points.map(t => el('li', {}, t))) : null,
    p.steps?.length ? el('h2', {}, p.stepsTitle || 'कैसे करें') : null,
    p.steps?.length ? el('ol', { class: 'steps' }, p.steps.map(s => el('li', {}, s))) : null,
    box('tip', 'ध्यान रखें', p.tips),
    box('warn', 'आम गलतियाँ', p.mistakes),
    doneBtn
  );
}

function renderPrivacy() {
  setHeader('गोपनीयता', '#/');
  const status = el('p', { class: 'intro' });
  show(
    el('p', {}, el('strong', {}, 'यह app आपकी कोई निजी जानकारी नहीं लेता।')),
    el('ul', { class: 'points' },
      el('li', {}, 'नाम, फ़ोन नंबर, ईमेल या स्थान नहीं माँगा जाता।'),
      el('li', {}, 'कोई खाता, विज्ञापन, analytics या tracking नहीं है।'),
      el('li', {}, 'आपकी अभ्यास-प्रगति केवल इसी फ़ोन में सेव रहती है, कहीं भेजी नहीं जाती।')),
    el('p', { class: 'intro' }, 'No personal data is collected. Progress stays only on this device.'),
    el('button', {
      class: 'primary',
      onclick: () => { localStorage.removeItem(progress.key); status.textContent = 'आपका डेटा मिटा दिया गया।'; },
    }, 'मेरा डेटा मिटाएँ'),
    status
  );
}

function route() {
  const [, sectionId, prayogId] = location.hash.split('/');
  window.scrollTo(0, 0);
  if (sectionId === 'privacy') renderPrivacy();
  else if (prayogId) renderPrayog(sectionId, decodeURIComponent(prayogId));
  else if (sectionId) renderSection(sectionId);
  else renderHome();
}

window.addEventListener('hashchange', route);
route();

if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js');
