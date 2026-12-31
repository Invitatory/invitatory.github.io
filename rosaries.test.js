// Run: node rosaries.test.js
const assert = require('node:assert');
const { readFileSync, readdirSync } = require('node:fs');
const { ROSARIES, PRAYERS, easter } = new Function(readFileSync(`${__dirname}/rosaries.js`, 'utf8') + ';return { ROSARIES, PRAYERS, easter }')();

const r = ROSARIES.find(r => r.id === 'rosary');
const pieces = [...r.pendant, ...r.loop];
assert.equal(pieces.filter(t => t === 'small' || t === 'large').length, 59);

for (const set of r.sets) {
  const steps = r.steps(set);
  const count = prayer => steps.filter(s => s.prayers.includes(prayer)).length;
  assert.equal(count(PRAYERS.hailMary), 53);
  assert.equal(count(PRAYERS.ourFather), 6);
  assert.equal(count(PRAYERS.gloryBe), 6);
  // Every piece is used once, and each prayer lands on the right kind of bead.
  assert.deepEqual(steps.map(s => s.at).sort((a, b) => a - b), pieces.map((_, i) => i));
  for (const s of steps) {
    const type = pieces[s.at];
    assert.equal(s.prayers.includes(PRAYERS.hailMary), type === 'small');
    assert.equal(s.prayers.includes(PRAYERS.ourFather), type === 'large');
    // The Glory Be closes each run of small beads.
    assert.equal(s.prayers.includes(PRAYERS.gloryBe), type === 'small' && pieces[s.at + 1] !== 'small');
  }
}
// Older versions: no Fatima Prayer and no Luminous Mysteries; the Dominican one skips the first beads.
for (const [id, hailMarys, ourFathers] of [['before-fatima', 53, 6], ['dominican', 50, 5]]) {
  const old = ROSARIES.find(r => r.id === id);
  assert.deepEqual(old.sets.map(s => s.name), ['Joyful', 'Sorrowful', 'Glorious']);
  for (const set of old.sets) {
    const steps = old.steps(set);
    const count = prayer => steps.filter(s => s.prayers.includes(prayer)).length;
    assert.equal(count(PRAYERS.hailMary), hailMarys);
    assert.equal(count(PRAYERS.ourFather), ourFathers);
    assert.equal(count(PRAYERS.gloryBe), 6);
    assert.equal(count(PRAYERS.fatima), 0);
    assert.equal(new Set(steps.map(s => s.at)).size, steps.length);
    assert(steps.every(s => s.prayers.every(p => p?.length === 2)));
  }
}
{
  const old = ROSARIES.find(r => r.id === 'carthusian');
  const oldPieces = [...old.pendant, ...old.loop];
  const steps = old.steps();
  const hails = steps.filter(s => s.prayers[0][0] === 'Hail Mary');
  assert.equal(hails.length, 50);
  assert.equal(new Set(hails.map(s => s.prayers[0][1])).size, 50); // a different clause on every bead
  assert(hails.every(s => oldPieces[s.at] === 'small' && !s.prayers[0][1].includes('Holy Mary')));
  assert.equal(steps.filter(s => s.prayers[0] === PRAYERS.ourFather && oldPieces[s.at] === 'large').length, 5);
  assert.equal(new Set(steps.map(s => s.at)).size, steps.length);
}
for (const [y, m, d] of [[2024, 3, 31], [2026, 4, 5], [2027, 3, 28], [2038, 4, 25]]) assert.deepEqual(easter(y), new Date(y, m - 1, d));
const oldSet = (y, m, d) => { const o = ROSARIES[1]; return o.sets[o.setForDay(new Date(y, m - 1, d, 12))].name; };
assert.equal(oldSet(2026, 12, 31), 'Joyful'); // Thursday
assert.equal(oldSet(2027, 1, 2), 'Glorious'); // Saturday
assert.equal(oldSet(2027, 2, 7), 'Joyful'); // last Sunday before Lent
assert.equal(oldSet(2027, 2, 14), 'Sorrowful'); // first Sunday of Lent
assert.equal(oldSet(2027, 3, 21), 'Sorrowful'); // Palm Sunday
assert.equal(oldSet(2027, 3, 28), 'Glorious'); // Easter
assert.equal(oldSet(2027, 11, 21), 'Glorious'); // last Sunday before Advent
assert.equal(oldSet(2027, 11, 28), 'Joyful'); // Advent Sunday

const c = ROSARIES.find(r => r.id === 'precious-blood');
const cPieces = [...c.pendant, ...c.loop];
const cSteps = c.steps();
const cCount = prayer => cSteps.filter(s => s.prayers.includes(prayer)).length;
assert.equal(cPieces.filter(t => t === 'small').length, 33);
assert.equal(cCount(PRAYERS.ourFather), 33);
assert.equal(cCount(PRAYERS.beseech), 7);
assert.equal(cCount(PRAYERS.gloryBe), 8); // the opening, then one per mystery
assert.equal(cSteps.filter(s => s.verse).length, 7);
assert.deepEqual(cSteps.map(s => s.at).sort((a, b) => a - b), cPieces.flatMap((t, i) => t === 'gap' ? [] : [i]));
for (const s of cSteps) assert.equal(s.prayers.includes(PRAYERS.ourFather), cPieces[s.at] === 'small');

for (const [id, hailMarys, ourFathers, gloryBes] of [
  ['saint-michael', 27, 13, 1], ['seven-sorrows', 52, 7, 0], ['franciscan-crown', 75, 8, 0], ['sacred-heart', 0, 5, 26],
]) { // the Crown's 72 Hail Marys and the three before them
  const chaplet = ROSARIES.find(r => r.id === id);
  const all = [...chaplet.pendant, ...chaplet.loop];
  const steps = chaplet.steps();
  const count = title => steps.flatMap(s => s.prayers).filter(p => p[0] === title).length;
  assert.deepEqual([count('Hail Mary'), count('Our Father'), count('Glory Be')], [hailMarys, ourFathers, gloryBes], id);
  assert.deepEqual(steps.map(s => s.at).sort((a, b) => a - b), all.map((_, i) => i), id); // every piece once
  for (const s of steps) {
    assert(s.prayers.every(p => p?.length === 2), id);
    if (/^(On the large|Large)/.test(s.where)) assert.equal(all[s.at], 'large', id);
    if (/^Small/.test(s.where)) assert.equal(all[s.at], 'small', id);
  }
}
for (const [id, lengths] of [['jesus-prayer', [100, 50, 33]], ['pachomius', [100]]]) for (const [n, length] of lengths.entries()) {
  const rope = ROSARIES.find(r => r.id === id);
  const set = rope.sets[n];
  assert.equal(rope.sets.length, lengths.length);
  const all = [...rope.pendant, ...set.loop];
  const knots = rope.steps(set).filter(s => s.where.startsWith('Knot'));
  assert.equal(knots.length, length);
  assert.deepEqual(knots.map(s => s.at), all.flatMap((t, i) => t === 'knot' ? [i] : []));
  assert(rope.steps(set).every(s => s.prayers.every(p => p?.length === 2)));
}
for (const beads of ROSARIES.filter(r => r.tradition === 'anglican')) {
  const all = [...beads.pendant, ...beads.loop];
  assert.equal(all.length, 34); // the cross and 33 beads
  const steps = beads.steps();
  assert.equal(steps.filter(s => all[s.at] === 'small').length, 28);
  assert.equal(new Set(steps.map(s => s.at)).size, 34);
  assert(steps.every(s => s.prayers.flat().every(t => typeof t === 'string')));
  for (const s of steps) {
    assert.equal(s.where.includes('week'), all[s.at] === 'small');
    assert.equal(s.where.includes('cross'), all[s.at] === 'cross');
    assert(s.prayers.every(p => p?.length === 2 && p[0] && p[1]));
  }
}
// 1 February 2026 is a Sunday.
for (let day = 0; day < 7; day++) {
  const name = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'][day];
  assert(r.sets[r.setForDay(new Date(2026, 1, 1 + day))].days.includes(name));
}
assert.equal(new Set(ROSARIES.map(r => `${r.tradition}/${r.id}`)).size, ROSARIES.length); // no two share an address

const { OFFICES, PSALTER, seasonOf, BIBLE, bibleText, readingsFor, dayName, collectOfDay } = new Function(['rosaries', 'psalter', 'lectionary', 'collects', 'offices'].map(f => readFileSync(`${__dirname}/${f}.js`, 'utf8')).join('\n') + ';return { OFFICES, PSALTER, seasonOf, BIBLE, bibleText, readingsFor, dayName, collectOfDay }')();
assert.equal(PSALTER.length, 60); // morning and evening for 30 days
const psalms = PSALTER.flat();
assert.equal(new Set(psalms.map(p => p[0].match(/\d+/)[0])).size, 150);
assert.equal(psalms.flatMap(p => p[1].match(/^\d+ /gm)).length, 2507); // every verse of the Psalter
for (const [date, season] of [[[2026, 1, 17], 'ordinary'], [[2026, 1, 18], 'lent'], [[2026, 3, 4], 'lent'], [[2026, 3, 5], 'easter'], [[2026, 4, 14], 'ascension'],
  [[2026, 4, 24], 'pentecost'], [[2026, 4, 25], 'ordinary'], [[2026, 10, 28], 'ordinary'], [[2026, 10, 29], 'advent'], [[2026, 11, 25], 'christmas'], [[2027, 0, 5], 'christmas'], [[2027, 0, 6], 'ordinary']]) {
  assert.equal(seasonOf(new Date(...date, 13)), season, date.join());
}
for (let day = 0; day < 366; day++) for (const office of OFFICES) {
  const date = new Date(2028, 0, 1 + day);
  const text = office.steps({}, date).map(s => {
    assert(s.where && s.prayers.every(p => p.length === 2 && p.every(t => typeof t === 'string' && t)), `${office.id} ${date}`);
    return s.prayers.flat().join('\n');
  }).join('\n');
  assert(!/undefined|\[object/.test(text));
  if (seasonOf(date) === 'lent') assert(!text.replaceAll(/^\d+ .*\n?.*/gm, '').includes('Alleluia'), `${office.id} ${date}`);
}
// Every day from 2026 to 2039 has two readings, morning and evening, and each has its text.
for (const file of readdirSync(`${__dirname}/bible`).filter(f => f.endsWith('.js'))) new Function('BIBLE', readFileSync(`${__dirname}/bible/${file}`, 'utf8'))(BIBLE);
for (let d = new Date(2026, 0, 1); d.getFullYear() < 2040; d = new Date(d.getFullYear(), d.getMonth(), d.getDate() + 1)) {
  for (const evening of [0, 1]) {
    const { readings } = readingsFor(d, evening);
    assert(readings.length === 2 && readings.every(r => bibleText(r).length > 100), `${d.toDateString()} ${readings}`);
  }
}
// Known days: a plain day in each year, a feast moved from Holy Week, an eve.
const on = (y, m, d, evening) => { const r = readingsFor(new Date(y, m - 1, d), evening); return [r.feast, ...r.readings].join('|'); };
assert.equal(dayName(new Date(2027, 1, 7)), 'Last Epiphany Sunday');
assert.equal(on(2026, 11, 30, 0), 'Saint Andrew|Isaiah 49:1-6|1 Corinthians 4:1-16');
assert.equal(on(2026, 12, 1, 1), '|Amos 3:1-11|Luke 20:9-18');
assert.equal(on(2027, 11, 28, 0), '|Amos 1:1-5, 13-2:8|Luke 21:5-19');
assert.equal(on(2027, 4, 5, 0), 'the Annunciation|Isaiah 52:7-12|Hebrews 2:5-10');
assert.equal(on(2027, 10, 31, 1), 'the Eve of All Saints|Wisdom 3:1-9|Revelation 19:1, 4-10');
assert.equal(OFFICES[0].steps({}, new Date(2027, 0, 1))[0].heading, 'Morning Prayer for Friday, January 1, 2027');
// The collect of the day: every day has one, and the days the book's rules single out have the right one.
const collect = (y, m, d, evening = 0) => collectOfDay(new Date(y, m - 1, d), evening)[0];
for (let d = new Date(2026, 0, 1); d.getFullYear() < 2040; d = new Date(d.getFullYear(), d.getMonth(), d.getDate() + 1)) {
  for (const evening of [0, 1]) assert(collectOfDay(d, evening)?.[1].endsWith('Amen.'), `collect ${d.toDateString()}`);
}
assert.deepEqual([collect(2026, 12, 31), collect(2026, 12, 31, 1), collect(2027, 1, 4), collect(2027, 1, 8)],
  ['First Sunday after Christmas Day', 'The Holy Name', 'Second Sunday after Christmas Day', 'The Epiphany']);
assert.deepEqual([collect(2022, 12, 30), collect(2023, 1, 3), collect(2027, 2, 12), collect(2027, 2, 13, 1)],
  ['Christmas', 'The Holy Name', 'Ash Wednesday', 'First Sunday in Lent']);
assert.deepEqual([collect(2027, 3, 27, 1), collect(2027, 5, 7), collect(2027, 5, 18), collect(2027, 6, 2), collect(2027, 10, 31, 1)],
  ['Holy Saturday', 'Ascension Day', 'Proper 2', 'Proper 4', 'All Saints’ Day']);
assert(bibleText('Jude 17-25').startsWith('But you, beloved'));

// Every other language: each text the site shows has a translation, and every reading has its text in that Bible.
const read = f => readFileSync(`${__dirname}/${f}.js`, 'utf8');
const languages = ['ru', 'hr'];
const { TRANSLATIONS, translation, citation } = new Function(['translate', ...languages.flatMap(l => [`psalter-${l}`, l])].map(read).join('\n') + ';return { TRANSLATIONS, translation, citation }')();
const page = readFileSync(`${__dirname}/index.html`, 'utf8').match(/<body[^]*<script src="rosaries/)[0];
const NAMES = /<[^>]+>|\b[IVX]+\b|Invitatory|GitHub|Neomediavalist|neomediavalist@pm\.me|Substack|Anglican Universalist|GNU General Public License/g;
const shown = new Map(); // most texts come back every day
const show = (english, title) => { if (english) shown.set(`${title}|${english}`, [english, title]); };
const showStep = s => {
  for (const text of [s.heading, s.where, s.verse, s.source, s.ask]) show(text);
  for (const [title, text] of s.prayers) { show(title); show(text, title); }
};
for (const r of ROSARIES) {
  for (const text of [r.name, r.about, r.setLabel, ...r.sets.flatMap(s => [s.name, s.days])]) show(text);
  for (const set of r.sets) r.steps(set).forEach(showStep);
}
for (let day = 0; day < 1461; day++) for (const office of OFFICES) office.steps({}, new Date(2026, 0, 1 + day)).forEach(showStep);
for (const [, text] of page.matchAll(/>([^<]+)</g)) show(text.trim());
for (const [, text] of page.matchAll(/(?:aria-label|title)="([^"]+)"/g)) show(text);
// Texts that are the same in Croatian; Russian has no Latin letters at all but in names and Roman numerals.
const SAME = ['Immanence', 'George Herbert', 'John Donne', 'Jeremy Taylor', 'Mary Sumner', 'Evelyn Underhill', 'Copyright © 2026 Neomediavalist'];
for (const l of languages) {
  const texts = TRANSLATIONS[l];
  for (const file of readdirSync(`${__dirname}/bible/${l}`)) new Function('BIBLE', readFileSync(`${__dirname}/bible/${l}/${file}`, 'utf8'))(BIBLE);
  const untranslated = [...shown.values()].filter(([english, title]) => {
    const { text } = translation(texts, english, title);
    if (/undefined|Invalid Date/.test(text)) return true;
    return l === 'ru' ? /[A-Za-z]/.test(text.replace(NAMES, '')) : text === english && /[A-Za-z]/.test(text.replace(NAMES, '')) && !SAME.includes(text);
  }).map(([english, title]) => `${l}: ${title ?? ''} ${english}`);
  assert.deepEqual(untranslated, []);
  for (const [title] of [...psalms, ['Psalm 4'], ['Psalm 31:1-5'], ['Psalm 91'], ['Psalm 134']]) assert(texts.psalter[title], `${l} ${title}`);
  for (let d = new Date(2026, 0, 1); d.getFullYear() < 2040; d = new Date(d.getFullYear(), d.getMonth(), d.getDate() + 1)) for (const evening of [0, 1]) {
    for (const r of readingsFor(d, evening).readings) assert(bibleText(`${l}/${texts.readings[r] ?? r}`).length > 80 && !citation(texts, r).includes('undefined'), `${l} ${r}`);
  }
}
const say = (l, english) => translation(TRANSLATIONS[l], english).text;
assert.equal(say('ru', 'Morning Prayer for Friday, January 1, 2027'), 'Утренняя молитва: пятница, 1 января 2027 г.');
assert.match(say('hr', 'Morning Prayer for Friday, January 1, 2027'), /: petak, 1\. siječnja 2027\.$/);
assert.equal(say('hr', 'First Lesson: Isaiah 1:1–5, 7'), 'Prvo čitanje: Izaija 1,1–5.7');
assert(say('ru', 'Let us bless the Lord. Alleluia, alleluia.\n<b>Thanks be to God. Alleluia, alleluia.</b>').includes('Аллилуия'));

console.log('ok');
