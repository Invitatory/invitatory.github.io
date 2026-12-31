const $ = id => document.getElementById(id);
const TRADITIONS = { anglican: 'Anglican', catholic: 'Catholic', orthodox: 'Eastern Orthodox' };
const SPACE = { knot: 10.5, marker: 14, knotcross: 104, small: 12.5, large: 19, medal: 22, cross: 48, gap: 9 }; // length each piece takes on the string
const SHAPE = {
  gap: '',
  knot: '<circle r="5.1"/>',
  marker: '<circle r="7"/>',
  // The knotted cross of a prayer rope, with its tassel.
  knotcross: [[0, -46], [0, -38], [0, -30], [0, -22], [0, -14], [0, -6], [0, 2], [-8, -42], [8, -42], [-8, -2], [8, -2],
    ...[-1, 1].flatMap(side => [[8, -26], [16, -26], [24, -26], [20, -33], [20, -19]].map(([x, y]) => [side * x, y])),
  ].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4.8"/>`).join('')
    + '<path d="M-4 9H4L5 19C8 30 10 40 11 51H-11C-10 40-8 30-5 19Z"/>',
  small: '<circle r="5.5"/>',
  large: '<circle r="8"/>',
  medal: '<ellipse rx="8.5" ry="11"/>',
  cross: '<path d="M-4-22H4V-9H15V-1H4V22H-4V-1H-15V-9H-4Z"/>',
};
let rosary, steps, beads, drawn;
let current = -1; // index into steps; -1 when not praying

function drawRosary({ pendant, loop }) {
  const length = loop.reduce((sum, type) => sum + SPACE[type], 0);
  // A longer loop, so that seven decades do not overlap. Without a medal (prayer ropes, Anglican beads) a short loop is drawn small, with its beads close together.
  const grow = Math.max(loop[0] === 'medal' ? 1 : 0, length / 770);
  const cx = 180 * grow, top = 14, rx = 165 * grow, ry = 80 * grow; // wide and low, so beads stay large on a phone
  const bottom = top + 2 * ry;
  const pendantEnd = bottom + SPACE[loop[0]] / 2 + pendant.reduce((sum, type) => sum + SPACE[type], 0);
  const stepAt = i => steps.findIndex(s => s.at === i);
  // Beads are a tap shortcut only: Back and Next are the accessible path.
  // The loop is drawn from the bottom up the right-hand side, which is the way the prayers go.
  $('rosary').innerHTML = `<svg viewBox="0 0 ${2 * cx} ${pendantEnd + 8}">
    <path class="string" d="M${cx} ${bottom}A${rx} ${ry} 0 0 0 ${cx} ${top}A${rx} ${ry} 0 0 0 ${cx} ${bottom}"/>
    <path class="string" d="M${cx} ${bottom}V${pendantEnd - SPACE[pendant[0]] / 2}"/>
    ${[...pendant, ...loop].map((type, i) =>
      `<g><g class="bead ${type}" data-step="${stepAt(i)}">${SHAPE[type]}</g></g>`).join('')}
  </svg>`;
  beads = [...document.querySelectorAll('.bead')];
  const place = (i, x, y) => beads[i].parentNode.setAttribute('transform', `translate(${x} ${y})`);

  let y = pendantEnd;
  pendant.forEach((type, i) => {
    place(i, cx, y - SPACE[type] / 2);
    y -= SPACE[type];
  });

  const string = document.querySelector('.string');
  const stretch = string.getTotalLength() / length;
  let along = -SPACE[loop[0]] / 2; // the joining piece is centred at the bottom
  loop.forEach((type, i) => {
    const point = string.getPointAtLength((along + SPACE[type] / 2) * stretch);
    place(pendant.length + i, point.x, point.y);
    along += SPACE[type];
  });
}

function openPage(page) {
  $('site-menu').hidePopover();
  for (const section of document.querySelectorAll('section')) section.hidden = section.id !== page;
  document.querySelector('nav').hidden = page !== 'step';
  $('home').hidden = page === 'main';
  const praying = page === 'setup' || page === 'step';
  $('rosary').hidden = !praying || !rosary.pendant; // the rosary shows only once one is chosen; the Daily Office has none
  document.body.className = praying ? (rosary.pendant ? 'rosary-page' : 'office-page') : page === 'main' ? 'main-page' : 'menu-page';
  if (page !== 'step') {
    markBeads(-1);
    $(page).focus();
  }
  scrollTo(0, 0);
}

function markBeads(index) {
  current = index;
  const at = steps[current]?.at;
  const done = new Set(steps.slice(0, Math.max(current, 0)).map(s => s.at));
  beads.forEach((bead, i) => { // one piece can hold several steps, such as the cross of the prayer rope
    bead.classList.toggle('done', i !== at && done.has(i));
    bead.classList.toggle('current', i === at);
  });
}

// The rose window on the main page: one slice, repeated round the circle.
function drawWindow() {
  const ring = (n, slice) => Array.from({ length: n }, (_, i) => `<g transform="rotate(${i * 360 / n})">${slice}</g>`).join('');
  $('window').innerHTML = `<svg viewBox="-200 -200 400 400">
    <circle r="197"/><circle r="188"/>
    ${ring(12, `<path class="glass-a" d="M0-68C26-98 26-128 0-146C-26-128-26-98 0-68Z"/>
      <circle class="glass-b" cy="-166" r="15"/>
      <path class="glass-c" transform="rotate(15)" d="M0-112C13-130 20-150 14-180H-14C-20-150-13-130 0-112Z"/>`)}
    <circle r="62"/>
    ${ring(8, '<path class="glass-b" d="M0-20C13-32 13-46 0-56C-13-46-13-32 0-20Z"/>')}
    <circle class="glass-a" r="16"/>
  </svg>`;
}

// Everything is written in English and translated as it is shown. A language's texts load when it is first chosen.
// To add one, list it here, write <code>.js (see translate.js) and psalter-<code>.js, and put its Bible in bible/<code>/.
const LANGUAGES = { en: 'English', ru: 'Русский', hr: 'Hrvatski' };
let language = 'en';
const translate = (text, title) => text && language !== 'en' ? translation(TRANSLATIONS[language], text, title) : { text, ours: false };
const t = text => translate(text).text;
const fixedTexts = []; // [node or attribute, its English text, the spaces round it]
{
  const walker = document.createTreeWalker(document.querySelector('body'), NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const node = walker.currentNode;
    if (node.data.trim() && !node.parentNode.closest('script, #main h1')) fixedTexts.push([node, node.data.trim(), node.data]);
  }
  for (const element of document.querySelectorAll('[aria-label], [title]')) for (const name of ['aria-label', 'title']) {
    const attribute = element.getAttributeNode(name);
    if (attribute) fixedTexts.push([attribute, attribute.value, attribute.value]);
  }
}
async function setLanguage(chosen) {
  if (chosen !== 'en') {
    await loadScript(`psalter-${chosen}.js`); // the language's own file uses it
    await loadScript(`${chosen}.js`);
  }
  language = chosen;
  document.documentElement.lang = chosen;
  for (const button of $('languages').children) button.setAttribute('aria-current', button.lang === chosen);
  $('translations').hidden = chosen === 'en';
  for (const [node, english, original] of fixedTexts) node.nodeValue = original.replace(english, () => t(english));
  for (const r of ROSARIES) document.querySelector(`.menu [href="${pathTo(r)}"]`).textContent = t(r.name);
}

const pathTo = r => `#${r.tradition}/${r.id}`;

// Each book of the Bible is its own file, loaded the first time a reading needs it. A script, because fetch fails when the page is opened as a file.
const loadBook = book => loadScript(`bible/${book.replaceAll(' ', '-')}.js`);
const scripts = {};
function loadScript(src) {
  return scripts[src] ??= new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = src;
    script.onload = resolve;
    script.onerror = () => {
      delete scripts[src]; // so that the next try loads it again
      reject();
    };
    document.head.append(script);
  });
}

async function fillReading(place) {
  const english = place.dataset.reading;
  const texts = TRANSLATIONS[language]; // none for English
  const reading = texts ? `${language}/${texts.readings[english] ?? english}` : english;
  try {
    await loadBook(parseReading(reading)[0]);
    place.textContent = bibleText(reading);
  } catch {
    place.textContent = texts ? `${texts.notLoaded}${citation(texts, english)}.`
      : `This reading could not be loaded. Please read ${reading} in your own Bible.`;
  }
}

function show(index) {
  const step = steps[index];
  $('step').innerHTML = `
    ${step.heading ? `<p class="heading">${t(step.heading)}</p>` : ''}
    <p class="where">${t(step.where)}</p>
    ${step.verse ? `<p class="verse">${t(step.verse)} <cite>${t(step.source)}</cite></p><p>${t(step.ask)}</p>` : ''}
    ${step.prayers.map(([title, english]) => `<h2>${t(title)}</h2><p class="prayer">${translate(english, title).text.replaceAll(' *\n', ' *\n\u2003')}</p>`).join('')}
    ${index === 0 && steps.some(s => s.prayers.some(([title, english]) => translate(english, title).ours)) ? `<p class="ours">${TRANSLATIONS[language].notice}</p>` : ''}`;
  $('step').querySelectorAll('[data-reading]').forEach(fillReading);
  $('next').textContent = t(index === steps.length - 1 ? 'Finish' : 'Next →');
  markBeads(index);
  openPage('step');
  // Replaces rather than adds, so the phone's back button leaves the rosary instead of undoing 60 beads.
  history.replaceState(null, '', `${pathTo(rosary)}/${$('set').value}/${index}`);
}

function chooseSet() {
  const set = rosary.sets[$('set').value];
  steps = rosary.steps(set);
  const loop = set.loop ?? rosary.loop; // only prayer ropes change their beads with the set
  if (!loop) return;
  if (drawn?.rosary === rosary && drawn.loop === loop) return;
  drawn = { rosary, loop };
  drawRosary({ pendant: rosary.pendant, loop });
}

function chooseRosary(chosen, set) {
  rosary = chosen;
  $('up').href = `#${rosary.tradition}`;
  $('up').textContent = t(`← ${TRADITIONS[rosary.tradition]}`);
  $('rosary-name').textContent = t(rosary.name);
  $('rosary-about').textContent = t(rosary.about);
  $('set-label').hidden = $('set').hidden = rosary.sets.length < 2;
  $('set-label').textContent = t(rosary.setLabel);
  $('set').innerHTML = rosary.sets.map((s, i) => `<option value="${i}">${t(s.name ?? '')}${s.days ? ` (${t(s.days)})` : ''}</option>`).join('');
  $('set').value = rosary.sets[set] ? set : rosary.setForDay(new Date());
  chooseSet();
}

// Addresses: # (main), #rosaries, #anglican, #catholic, #orthodox, #office, #resources, #contact, #license, #office/morning/0/<step>, #catholic/rosary, #catholic/rosary/<set>/<step>
function route() {
  const [page, id, set, step] = location.hash.slice(1).split('/');
  const chosen = [...ROSARIES, ...OFFICES].find(r => r.tradition === page && r.id === id);
  if (!chosen) return openPage(['rosaries', 'office', ...Object.keys(TRADITIONS), 'resources', 'contact', 'license'].includes(page) ? page : 'main');
  if (chosen !== rosary || set) chooseRosary(chosen, set);
  if (!steps[step]) return openPage(rosary.pendant ? 'setup' : 'office');
  show(Number(step));
  $('next').focus();
}

for (const r of ROSARIES) {
  $(`${r.tradition}-${r.kind}`).insertAdjacentHTML('beforeend', `<a href="${pathTo(r)}">${r.name}</a>`);
}
$('languages').innerHTML = Object.entries(LANGUAGES).map(([code, name]) => `<button type="button" lang="${code}">${name}</button>`).join('');
$('set').addEventListener('change', chooseSet);
$('begin').addEventListener('click', () => { location.hash = `${pathTo(rosary)}/${$('set').value}/0`; });
$('back').addEventListener('click', () => {
  if (current > 0) show(current - 1);
  else location.hash = rosary.pendant ? pathTo(rosary) : '#office';
});
$('next').addEventListener('click', () => {
  if (current < steps.length - 1) show(current + 1);
  else location.hash = '';
});
$('rosary').addEventListener('click', e => {
  const bead = e.target.closest('.bead');
  if (bead && current >= 0 && bead.dataset.step >= 0) show(Number(bead.dataset.step));
});
addEventListener('hashchange', route);

$('site-menu').addEventListener('click', e => {
  if (e.target.closest('a')) $('site-menu').hidePopover(); // the link may lead to the page already open
});
$('languages').addEventListener('click', async e => {
  const chosen = e.target.closest('button')?.lang;
  if (!chosen) return;
  try {
    await setLanguage(chosen);
  } catch {
    return; // the files did not load: the page stays as it is, and the button can be pressed again
  }
  try { localStorage.setItem('language', chosen); } catch {} // blocked storage only means the choice is not kept
  chooseRosary(rosary, $('set').value);
  route();
});

function markAppearance() {
  for (const button of $('appearance').children) button.setAttribute('aria-current', button.value === appearance);
}
markAppearance();
$('appearance').addEventListener('click', e => {
  const chosen = e.target.closest('button')?.value;
  if (!chosen) return;
  setAppearance(chosen);
  markAppearance();
  try { localStorage.setItem('appearance', chosen); } catch {} // as for the language
});

async function start() {
  drawWindow();
  try {
    const saved = localStorage.getItem('language');
    await setLanguage(Object.hasOwn(LANGUAGES, saved) ? saved : 'en');
  } catch { // blocked storage, or the files did not load
    await setLanguage('en');
  }
  chooseRosary(ROSARIES[0]);
  route();
}
start();
