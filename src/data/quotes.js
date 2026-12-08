/**
 * Rotating About-page quotes: one is picked at random on each page load.
 * Rule: only quotes with a checkable source (misattributed quotes are
 * everywhere online, e.g. most "Rumi" and "Twain" lines). `source` says
 * where each comes from; use "Attributed to" when that's the honest level.
 * @type {{ text: string, author: string, source: string }[]}
 */
export const QUOTES = [
  {
    text: 'He who makes a beast of himself gets rid of the pain of being a man.',
    author: 'Samuel Johnson',
    source: 'Attributed; recorded by his contemporaries',
  },
  {
    text: 'I love deadlines. I love the whooshing noise they make as they go by.',
    author: 'Douglas Adams',
    source: 'The Salmon of Doubt (2002)',
  },
  {
    text: 'I can resist everything except temptation.',
    author: 'Oscar Wilde',
    source: 'Lady Windermere’s Fan (1892)',
  },
  {
    text: 'The trouble with having an open mind, of course, is that people will insist on coming along and trying to put things in it.',
    author: 'Terry Pratchett',
    source: 'Diggers (1990)',
  },
  {
    text: 'Program testing can be used to show the presence of bugs, but never to show their absence!',
    author: 'Edsger W. Dijkstra',
    source: 'Notes on Structured Programming (1970)',
  },
  {
    text: 'A language that doesn’t affect the way you think about programming is not worth knowing.',
    author: 'Alan Perlis',
    source: 'Epigrams on Programming (1982)',
  },
  {
    text: 'The strong man is not the one who overcomes people by his strength, but the strong man is the one who controls himself while in anger.',
    author: 'Prophet Muhammad ﷺ',
    source: 'Sahih al-Bukhari 6114',
  },
  {
    text: 'Whoever believes in Allah and the Last Day, let him speak good or remain silent.',
    author: 'Prophet Muhammad ﷺ',
    source: 'Sahih al-Bukhari 6018',
  },
  {
    text: 'Take advantage of five before five: your youth before your old age, your health before your sickness, your wealth before your poverty, your free time before your preoccupation, and your life before your death.',
    author: 'Prophet Muhammad ﷺ',
    source: 'Al-Mustadrak of al-Hakim 7846',
  },
  {
    text: 'Allah does not burden a soul beyond that it can bear.',
    author: 'The Qur’an',
    source: 'Surah al-Baqarah 2:286',
  },
  {
    text: 'Sell your cleverness and buy bewilderment.',
    author: 'Jalāl al-Dīn Rūmī',
    source: 'Masnavi, Book IV',
  },
];
