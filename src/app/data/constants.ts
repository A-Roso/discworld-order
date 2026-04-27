export const READING_ORDERS_OF_THE_DISCWORLD = 'Reading Orders of the Discworld';

const KW_WATCH: Keyword = { source: 'emporium', label: 'The Watch', keyword: 'emporium-watch' };
const KW_WITCHES: Keyword = { source: 'emporium', label: 'The Witches', keyword: 'emporium-witches' };
const KW_WIZARDS: Keyword = { source: 'emporium', label: 'The Wizards', keyword: 'emporium-wizards' };
const KW_DEATH: Keyword = { source: 'emporium', label: 'Death', keyword: 'emporium-death' };
const KW_INDUSTRIAL: Keyword = { source: 'emporium', label: 'The Industrial Revolution', keyword: 'emporium-industrial' };
const KW_GODS: Keyword = { source: 'emporium', label: 'Gods', keyword: 'emporium-gods' };
const KW_YA: Keyword = { source: 'emporium', label: 'Young Adult', keyword: 'emporium-YA' };
const KW_BOLT_ON: Keyword = { source: 'emporium', label: 'Bolt-on', keyword: 'emporium-bolt-on' };
const KW_OTHER: Keyword = { source: '', label: 'Other Books', keyword: 'other' };

export const DISCWORLD_BOOKS: Book[] = [
  { id: 1,  label: 'The Colour of Magic',                          imageUrl: 'covers/colourofmagic.png',       keywords: [KW_WIZARDS] },
  { id: 2,  label: 'The Light Fantastic',                          imageUrl: 'covers/lightfantastic.png',      keywords: [KW_WIZARDS] },
  { id: 3,  label: 'Equal Rites',                                  imageUrl: 'covers/equalrites.png',          keywords: [KW_WITCHES] },
  { id: 4,  label: 'Mort',                                         imageUrl: 'covers/mort.png',                keywords: [KW_DEATH] },
  { id: 5,  label: 'Sourcery',                                     imageUrl: 'covers/sourcery.png',            keywords: [KW_WIZARDS] },
  { id: 6,  label: 'Wyrd Sisters',                                 imageUrl: 'covers/wyrdsisters.png',         keywords: [KW_WITCHES] },
  { id: 7,  label: 'Pyramids',                                     imageUrl: 'covers/pyramids.png',            keywords: [KW_GODS] },
  { id: 8,  label: 'Guards! Guards!',                              imageUrl: 'covers/guardsguards.png',        keywords: [KW_WATCH] },
  { id: 9,  label: 'Eric',                                         imageUrl: 'covers/eric.png',                keywords: [KW_WIZARDS] },
  { id: 10, label: 'Moving Pictures',                              imageUrl: 'covers/movingpictures.png',      keywords: [KW_WIZARDS] },
  { id: 11, label: 'Reaper Man',                                   imageUrl: 'covers/reaperman.png',           keywords: [KW_DEATH] },
  { id: 12, label: 'Witches Abroad',                               imageUrl: 'covers/witchesabroad.png',       keywords: [KW_WITCHES] },
  { id: 13, label: 'Small Gods',                                   imageUrl: 'covers/smallgods.png',           keywords: [KW_GODS] },
  { id: 14, label: 'Lords and Ladies',                             imageUrl: 'covers/lordsandladies.png',      keywords: [KW_WITCHES] },
  { id: 15, label: 'Men at Arms',                                  imageUrl: 'covers/menatarms.png',           keywords: [KW_WATCH] },
  { id: 16, label: 'Soul Music',                                   imageUrl: 'covers/soulmusic.png',           keywords: [KW_DEATH] },
  { id: 17, label: 'Interesting Times',                            imageUrl: 'covers/interestingtimes.png',    keywords: [KW_WIZARDS] },
  { id: 18, label: 'Maskerade',                                    imageUrl: 'covers/maskerade.png',           keywords: [KW_WITCHES] },
  { id: 19, label: 'Feet of Clay',                                 imageUrl: 'covers/feetofclay.png',          keywords: [KW_WATCH] },
  { id: 20, label: 'Hogfather',                                    imageUrl: 'covers/hogfather.png',           keywords: [KW_DEATH] },
  { id: 21, label: 'Jingo',                                        imageUrl: 'covers/jingo.png',               keywords: [KW_WATCH] },
  { id: 22, label: 'The Last Continent',                           imageUrl: 'covers/lastcontinent.png',       keywords: [KW_WIZARDS] },
  { id: 23, label: 'Carpe Jugulum',                                imageUrl: 'covers/carpejugulum.png',        keywords: [KW_WITCHES] },
  { id: 24, label: 'The Fifth Elephant',                           imageUrl: 'covers/fifthelephant.png',       keywords: [KW_WATCH] },
  { id: 25, label: 'The Truth',                                    imageUrl: 'covers/thetruth.png',            keywords: [KW_INDUSTRIAL] },
  { id: 26, label: 'Thief of Time',                                imageUrl: 'covers/thiefoftime.png',         keywords: [KW_DEATH] },
  { id: 27, label: 'The Last Hero',                                imageUrl: 'covers/lasthero.png',            keywords: [KW_OTHER] },
  { id: 28, label: 'The Amazing Maurice and His Educated Rodents', imageUrl: 'covers/maurice.png',             keywords: [KW_YA] },
  { id: 29, label: 'Night Watch',                                  imageUrl: 'covers/nightwatch.png',          keywords: [KW_WATCH] },
  { id: 30, label: 'The Wee Free Men',                             imageUrl: 'covers/weefreemen.png',          keywords: [KW_YA] },
  { id: 31, label: 'Monstrous Regiment',                           imageUrl: 'covers/monstrousregiment.png',   keywords: [KW_INDUSTRIAL] },
  { id: 32, label: 'A Hat Full of Sky',                            imageUrl: 'covers/ahatfullofsky.png',       keywords: [KW_YA] },
  { id: 33, label: 'Going Postal',                                 imageUrl: 'covers/goingpostal.png',         keywords: [KW_INDUSTRIAL] },
  { id: 34, label: 'Thud!',                                        imageUrl: 'covers/thud.png',                keywords: [KW_WATCH] },
  { id: 35, label: 'Wintersmith',                                  imageUrl: 'covers/wintersmith.png',         keywords: [KW_YA] },
  { id: 36, label: 'Making Money',                                 imageUrl: 'covers/makingmoney.png',         keywords: [KW_INDUSTRIAL] },
  { id: 37, label: 'Unseen Academics',                             imageUrl: 'covers/unseenacademicals.png',   keywords: [KW_WIZARDS] },
  { id: 38, label: 'I Shall Wear Midnight',                        imageUrl: 'covers/ishallwearmidnight.png',  keywords: [KW_YA] },
  { id: 39, label: 'Snuff',                                        imageUrl: 'covers/snuff.png',               keywords: [KW_WATCH] },
  { id: 40, label: 'Raising Steam',                                imageUrl: 'covers/raisingsteam.png',        keywords: [KW_INDUSTRIAL] },
  { id: 41, label: "The Shepherd's Crown",                         imageUrl: 'covers/shepherdscrown.png',      keywords: [KW_YA] },
];

export const READING_ORDERS: ReadingOrder[] = [
  { id: 'chronological', label: 'Chronologically' },
  {
    id: 'emporium-sub-series',
    label: 'Sub-Series from Discworld Emporium',
    keywords: [KW_WATCH, KW_WITCHES, KW_WIZARDS, KW_DEATH, KW_INDUSTRIAL, KW_GODS, KW_YA, KW_BOLT_ON, KW_OTHER],
  },
];
