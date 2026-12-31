// Every language but English is a file like ru.js, which adds itself here. Its texts are keyed by the exact English:
// psalter, ui (titles, labels, descriptions), published and ours (prayers), books, readings (those numbered differently in that Bible),
// patterns (texts with numbers, names or dates in them), alleluia (upper and lower case), notice (on the first page, if any of its prayers are our own translation), notLoaded.
const TRANSLATIONS = {};

function citation(texts, reading) {
  const [, book, verses] = (texts.readings[reading] ?? reading).match(/^(.+?) (\d[\d:, -]*)$/);
  return `${texts.books[book]} ${(texts.verses ?? (v => v))(verses).replaceAll('-', '–')}`;
}

// Returns { text, ours }: the translation, and whether any of it is our own. A text without one stays in English.
function translation(texts, english, title) {
  const { psalter, ui, published, ours } = texts;
  if (psalter[title]) return { text: psalter[title][1], ours: false };
  if (psalter[english]) return { text: psalter[english][0], ours: false };
  if (ui[english] ?? published[english]) return { text: ui[english] ?? published[english], ours: false };
  if (ours[english]) return { text: ours[english], ours: true };
  for (const [pattern, write] of texts.patterns) if (pattern.test(english)) return { text: english.replace(pattern, write), ours: false };
  if (english.includes('\n\n')) {
    const parts = english.split('\n\n').map(part => translation(texts, part));
    return { text: parts.map(p => p.text).join('\n\n'), ours: parts.some(p => p.ours) };
  }
  const [, start, alleluia] = english.match(/^([^]+?)((?: Alleluia[^]*)?)$/) ?? []; // some seasons add it at the end
  if (alleluia) {
    const main = translation(texts, start);
    return { ...main, text: main.text + alleluia.replaceAll('Alleluia', texts.alleluia[0]).replaceAll('alleluia', texts.alleluia[1]) };
  }
  return { text: english, ours: false };
}
