import type { Shape } from '../components/DressPiece';

export const timeline = [
  {
    year: "Ancient Times",
    event: "Origins and early settlements in the Himalayan region",
    icon: "Mountain",
    description: "The Kirati people are believed to be among the earliest inhabitants of the eastern Himalayan region, including present-day eastern Nepal and surrounding areas. Their ancestors settled in the hills and mountains, living in harmony with nature and developing a rich oral tradition that preserved their history, myths, and customs."
  },
  {
    year: "7th Century CE",
    event: "Kirati dynasty rules parts of Nepal",
    icon: "Sword",
    description: "Historical records and local legends mention the Kirati dynasty ruling parts of Nepal for several centuries. They were known as skilled warriors and rulers before the rise of the Shah dynasty. This era laid the foundation for Kirati cultural identity and governance."
  },
  {
    year: "14th-17th Century",
    event: "Development of distinct Kirati clans and cultural practices",
    icon: "Users",
    description: "During this period, the various Kirati clans such as Rai, Limbu, Yakkha, and Sunuwar solidified their distinct identities. They developed unique dialects, rituals, and social structures, while maintaining shared cultural elements like the Mundhum, the oral scripture and ritual tradition."
  },
  {
    year: "18th Century",
    event: "Revival of Limbu script by Sirijunga",
    icon: "BookOpen",
    description: "The Limbu scholar Sirijunga introduced and revived the Limbu script, enabling the Limbu people to write their language and preserve their oral literature. This was a significant step toward cultural preservation and literacy."
  },
  {
    year: "1920s",
    event: "Formalization of Kirati cultural festivals and rituals",
    icon: "Calendar",
    description: "Kirati communities began organizing their traditional festivals such as Sakela and Udhauli-Ubhauli more formally. These festivals became central to community life, reinforcing social bonds and spiritual beliefs."
  },
  {
    year: "1950s",
    event: "Migration of Kirati youth to urban areas for education and work",
    icon: "World",
    description: "Economic changes and educational opportunities led many Kirati youth to migrate to cities within Nepal and abroad. This migration brought exposure to new ideas but also challenged the transmission of traditional knowledge and language."
  },
  {
    year: "1980s",
    event: "Decline in native language speakers and traditional practices",
    icon: "Decrease",
    description: "The number of native Kirati language speakers began to decline significantly due to urbanization and assimilation pressures. Concerned elders and cultural activists started efforts to document and revive their languages and customs."
  },
  {
    year: "2000s",
    event: "Renewed interest in Kirati identity and cultural preservation",
    icon: "Heart",
    description: "Community organizations and scholars intensified work on preserving Kirati heritage through language classes, cultural programs, and academic research. Kirati music, dance, and rituals gained wider recognition."
  },
  {
    year: "2020s",
    event: "Cultural revival movement and political recognition efforts gain momentum",
    icon: "Heart",
    description: "A new generation of Kirati youth, both in Nepal and the diaspora, spearheaded cultural revival movements. They established digital archives, cultural schools, and advocacy groups to promote Kirati identity and seek political rights within Nepal’s federal system."
  }
];

// The four peoples, each with the name they call themselves.
export const peoples = [
  { name: 'Rai', own: 'Khambu' },
  { name: 'Limbu', own: 'Yakthung' },
  { name: 'Yakkha', own: 'Yakkha' },
  { name: 'Sunuwar', own: 'Koĩch' },
];

// Letters are listed with their Unicode names, not invented readings.
// Sirijunga (Limbu) consonants, U+1901 to U+191E.
export const sirijungaLetters: [string, string][] = [
  ['ᤁ', 'ka'], ['ᤂ', 'kha'], ['ᤃ', 'ga'], ['ᤄ', 'gha'], ['ᤅ', 'nga'], ['ᤆ', 'ca'],
  ['ᤇ', 'cha'], ['ᤈ', 'ja'], ['ᤉ', 'jha'], ['ᤊ', 'yan'], ['ᤋ', 'ta'], ['ᤌ', 'tha'],
  ['ᤍ', 'da'], ['ᤎ', 'dha'], ['ᤏ', 'na'], ['ᤐ', 'pa'], ['ᤑ', 'pha'], ['ᤒ', 'ba'],
  ['ᤓ', 'bha'], ['ᤔ', 'ma'], ['ᤕ', 'ya'], ['ᤖ', 'ra'], ['ᤗ', 'la'], ['ᤘ', 'wa'],
  ['ᤙ', 'sha'], ['ᤚ', 'ssa'], ['ᤛ', 'sa'], ['ᤜ', 'ha'], ['ᤝ', 'gyan'], ['ᤞ', 'tra'],
];

// Jenticha (Sunuwar) letters, U+11BC0 to U+11BE0 (Unicode 16).
export const jentichaLetters: [string, string][] = [
  'devi', 'tasla', 'eko', 'imar', 'reu', 'utthi', 'kik', 'ma', 'appho', 'pip', 'gil',
  'hamso', 'carmi', 'nah', 'bur', 'jyah', 'loacha', 'otthi', 'shyele', 'varca', 'yat',
  'ava', 'aal', 'donga', 'thari', 'phar', 'ngar', 'kha', 'shyer', 'chelap', 'tentu', 'thele', 'kloko',
].map((name, i) => [String.fromCodePoint(0x11bc0 + i), name]);

// Kirat Rai letters, U+16D43 (A) to U+16D62 (HA) (Unicode 16), named as Unicode names them.
export const kiratRaiLetters: [string, string][] = [
  'a', 'ka', 'kha', 'ga', 'gha', 'nga', 'ca', 'cha', 'ja', 'jha', 'nya', 'tta', 'ttha', 'dda', 'ddha', 'ta',
  'tha', 'da', 'dha', 'na', 'pa', 'pha', 'ba', 'bha', 'ma', 'ya', 'ra', 'la', 'va', 'sa', 'sha', 'ha',
].map((name, i) => [String.fromCodePoint(0x16d43 + i), name]);

// Greetings, each in the script its language is written in.
// Sources: Tribhuvan University Limbu greetings thesis; common Kirat use of Sewaro;
// Yakkha Sewayau from nepalnative.com (single source, to confirm with speakers);
// Sunuwar Sew from the Wikipedia Sunwar language vocabulary (single source, to confirm with speakers).
export type Greeting = {
  people: string;
  word?: string;
  script?: string;
  lang?: string;
  font?: string;
  note: string;
};
export const greetings: Greeting[] = [
  { people: 'Limbu', word: 'Sewaro', script: 'ᤛᤣᤘᤠᤖᤥ', lang: 'lif', font: 'font-limbu', note: 'Written in Sirijunga. Kenubi is also heard; at parting, semmuī sewāro.' },
  { people: 'Rai', word: 'Sewaro', script: '𖵠𖵧𖵟𖵣𖵝𖵩', lang: 'und-Krai', font: 'font-kiratrai', note: 'Written in the Kirat Rai script; in Devanagari, सेवारो. If your family writes it differently, show us how.' },
  { people: 'Yakkha', word: 'Sewayau', script: 'सेवायौ', lang: 'ybh', note: 'Yakkha is written in Devanagari. Heard as Sewayau or Sawayo; from one source, so tell us how your family says it.' },
  { people: 'Sunuwar', word: 'Sew', script: '𑯒𑯂𑯓', lang: 'suz', font: 'font-sunuwar', note: 'Written in Jenticha; in Devanagari, सेव. Respect, as in "I bow to you". From one written source: if your family greets differently, teach us.' },
];

// Pieces of dress, from published descriptions. Names vary by village; families correct us.
// Only everyday and festive dress: ritual dress and objects are never shown here.
// A people and wearer with no entries shows an invitation to name the pieces instead.
export type Wearer = 'women' | 'men';
export type Garment = {
  key: string;
  name: string;
  also?: string;
  gloss: string;
  people: string;
  wearer: Wearer;
  shape: Shape;
  /** From a single weak source: shown with a request to confirm it. */
  unconfirmed?: true;
};
export const garments: Garment[] = [
  // Rai women
  { key: 'tangfey', name: 'Tangfey', also: 'fariya', gloss: 'The wrap skirt, mostly black with white dots. Once about 24 hath of cloth, now nearer 15.', people: 'Rai', wearer: 'women', shape: 'skirt-dots' },
  { key: 'loklak', name: 'Loklak', also: 'chaubandi cholo', gloss: 'A blouse tied at four points, often of dhaka.', people: 'Rai', wearer: 'women', shape: 'blouse' },
  { key: 'tangrima', name: 'Tangrima', also: 'khokma', gloss: 'A small cloth tied round the head, just above the forehead.', people: 'Rai', wearer: 'women', shape: 'headband' },
  { key: 'phopma', name: 'Phopma', gloss: 'A shawl. One end goes over the left shoulder, and it carries a baby too.', people: 'Rai', wearer: 'women', shape: 'shawl' },
  { key: 'patuki-rai', name: 'Patuki', gloss: 'A white waist cloth, sixteen hath long. The khurpa sickle hangs from it.', people: 'Rai', wearer: 'women', shape: 'sash-white' },
  { key: 'thaili', name: 'Thaili', gloss: 'A drawstring purse knotted at the waist cloth, red and blue. A suitor gives it.', people: 'Rai', wearer: 'women', shape: 'purse' },
  { key: 'sirphul', name: 'Sirphul', gloss: 'A gold disc worn on the head.', people: 'Rai', wearer: 'women', shape: 'disc' },
  { key: 'hari', name: 'Hari', gloss: 'A necklace of silver coins.', people: 'Rai', wearer: 'women', shape: 'coins-silver' },
  { key: 'tilhari-rai', name: 'Tilhari', gloss: 'A gold pendant on strings of green beads, worn by married women.', people: 'Rai', wearer: 'women', shape: 'tilhari' },
  // Rai men
  { key: 'sayabung', name: 'Sayabung', also: 'feta, pagari', gloss: 'About twelve hath of plain white cotton, wound round the head.', people: 'Rai', wearer: 'men', shape: 'turban' },
  { key: 'lakyum', name: 'Lakyum', also: 'daura; lokcham in Sikkim', gloss: 'The long shirt.', people: 'Rai', wearer: 'men', shape: 'shirt' },
  { key: 'langsup', name: 'Langsup', also: 'suruwal', gloss: 'Trousers.', people: 'Rai', wearer: 'men', shape: 'trousers' },
  { key: 'phenga', name: 'Phenga', also: 'chhakchha', gloss: 'A sleeveless coat woven from allo, the Himalayan nettle.', people: 'Rai', wearer: 'men', shape: 'chhakchha' },
  { key: 'bhoto-rai', name: 'Bhoto', gloss: 'A vest worn over the long shirt, sometimes stitched with coins.', people: 'Rai', wearer: 'men', shape: 'bhoto-coins' },
  { key: 'patuka-rai', name: 'Patuka', also: 'narimokty, chakchhinma', gloss: 'A white waist cloth, sixteen hath long. The khukuri hangs from it.', people: 'Rai', wearer: 'men', shape: 'sash-white' },
  { key: 'topi-rai', name: 'Dhaka topi', gloss: 'A cap of dhaka cloth.', people: 'Rai', wearer: 'men', shape: 'topi' },
  // Limbu women
  { key: 'mekhli', name: 'Mekhli', gloss: 'A long dhaka dress with a crossover collar.', people: 'Limbu', wearer: 'women', shape: 'mekhli' },
  { key: 'sim', name: 'Sim', also: 'gunyo', gloss: 'A wrap skirt, tied at the waist.', people: 'Limbu', wearer: 'women', shape: 'sim' },
  { key: 'chunglokek', name: 'Chunglokek', also: 'sunghamba', gloss: 'The blouse worn with the sim.', people: 'Limbu', wearer: 'women', shape: 'blouse' },
  { key: 'phaoee-w', name: 'Phaoee', also: 'patuka', gloss: 'The yellow waistband, wound round and tied.', people: 'Limbu', wearer: 'women', shape: 'phaoee' },
  { key: 'samyangphung', name: 'Samyangphung', gloss: 'A gold disc worn above the forehead, a stone set at its centre: the gold flower.', people: 'Limbu', wearer: 'women', shape: 'disc' },
  { key: 'nesse', name: 'Nesse', also: 'chyapte sun', gloss: 'A large flat gold earring, about six centimetres across.', people: 'Limbu', wearer: 'women', shape: 'disc' },
  { key: 'ponche', name: 'Ponche', gloss: 'Strings of red coral beads.', people: 'Limbu', wearer: 'women', shape: 'ponche' },
  { key: 'pongwari', name: 'Pongwari', also: 'kantha', gloss: 'Gold beads set on red felt, worn at the neck.', people: 'Limbu', wearer: 'women', shape: 'coins' },
  { key: 'yangyichi', name: 'Yangyichi', also: 'reji', gloss: 'A necklace of some two hundred silver coins.', people: 'Limbu', wearer: 'women', shape: 'coins-silver' },
  { key: 'yarling', name: 'Yarling', gloss: 'Gold earrings shaped like a lotus bud.', people: 'Limbu', wearer: 'women', shape: 'yarling' },
  { key: 'hukpangi', name: 'Hukpangi', also: 'chholane', gloss: 'A heavy silver bangle with a thorn-like rim.', people: 'Limbu', wearer: 'women', shape: 'hukpangi' },
  // Limbu men
  { key: 'topi', name: 'Dhaka topi', gloss: 'A cap of dhaka cloth, woven on backstrap looms in Terhathum.', people: 'Limbu', wearer: 'men', shape: 'topi' },
  { key: 'paga', name: 'Paga', gloss: 'A pointed dhaka cap, tied at the back with long strips.', people: 'Limbu', wearer: 'men', shape: 'paga' },
  { key: 'sungrehba', name: 'Sungrehba', gloss: 'A coat.', people: 'Limbu', wearer: 'men', shape: 'shirt' },
  { key: 'ningkheng', name: 'Ningkheng', gloss: 'A scarf, often of dhaka.', people: 'Limbu', wearer: 'men', shape: 'ningkheng' },
  { key: 'phaoee-m', name: 'Phaoee', also: 'paohao', gloss: 'The waistband, wound round and tied.', people: 'Limbu', wearer: 'men', shape: 'sash-white' },
  // Yakkha women
  { key: 'mekhling', name: 'Mekhling', gloss: 'A long dress reaching the feet, once woven from nettle fibre.', people: 'Yakkha', wearer: 'women', shape: 'mekhli', unconfirmed: true },
  // Yakkha men
  { key: 'daura-yakkha', name: 'Daura', gloss: 'The long shirt.', people: 'Yakkha', wearer: 'men', shape: 'shirt', unconfirmed: true },
  { key: 'suruwal-yakkha', name: 'Suruwal', gloss: 'Trousers.', people: 'Yakkha', wearer: 'men', shape: 'trousers', unconfirmed: true },
  // Sunuwar women
  { key: 'gune', name: 'Gune', also: 'fariya', gloss: 'The skirt. Its patterns have names: Kaiche Mar, Chhipa Gune, Kamal Pokhari Gune.', people: 'Sunuwar', wearer: 'women', shape: 'sim' },
  { key: 'lemphim', name: 'Lemphim', also: 'cholo', gloss: 'A blouse with padded shoulders.', people: 'Sunuwar', wearer: 'women', shape: 'blouse' },
  { key: 'tale-bhoto-w', name: 'Kotombechi Tale Bhoto', gloss: 'A velvet vest, silver coins down its right side.', people: 'Sunuwar', wearer: 'women', shape: 'bhoto-coins' },
  { key: 'kipsyur', name: 'Kipsyur', also: 'patuki', gloss: 'The waistband, older ones handwoven in bars of blue, yellow and orange. Married women tuck one side in; unmarried women leave a pointed end, the kaichimar.', people: 'Sunuwar', wearer: 'women', shape: 'sash-saffron' },
  { key: 'lal-kupni', name: 'Lal Buish Kupni', also: 'pachhyuri', gloss: 'A red and white shawl, worn only by married women.', people: 'Sunuwar', wearer: 'women', shape: 'shawl-red' },
  { key: 'charani', name: 'Charani-Athani-Kampin', gloss: 'The coin necklace, the most important ornament of all.', people: 'Sunuwar', wearer: 'women', shape: 'coins-silver' },
  { key: 'punda', name: 'Punda', gloss: 'A necklace of white beads, worn for protection.', people: 'Sunuwar', wearer: 'women', shape: 'beads-white' },
  { key: 'chumrem', name: 'Chumrem', gloss: 'A needle-woven drawstring purse.', people: 'Sunuwar', wearer: 'women', shape: 'purse' },
  // Sunuwar men
  { key: 'daura-sunuwar', name: 'Daura', gloss: 'The long shirt.', people: 'Sunuwar', wearer: 'men', shape: 'shirt' },
  { key: 'suruwal-sunuwar', name: 'Suruwal', gloss: 'Trousers.', people: 'Sunuwar', wearer: 'men', shape: 'trousers' },
  { key: 'tale-bhoto-m', name: 'Kotombechi Tale Bhoto', gloss: 'A longer velvet vest, hung with silver.', people: 'Sunuwar', wearer: 'men', shape: 'bhoto-coins' },
  { key: 'jalirumal', name: 'Jalirumal', gloss: 'A short scarf, knotted at the front.', people: 'Sunuwar', wearer: 'men', shape: 'ningkheng' },
  { key: 'topi-sunuwar', name: 'Topi', gloss: 'A cap.', people: 'Sunuwar', wearer: 'men', shape: 'topi' },
];

// The two turns of the farming year, by the full moon. Dates are the purnima in
// Baisakh (Ubhauli) and Mangsir (Udhauli); each festival runs about fifteen days.
// ponytail: hand-kept table to 2028; add rows (or a lunar calendar) before it runs out.
export const seasons = {
  ubhauli: ['2026-05-01', '2027-05-20', '2028-05-08'],
  udhauli: ['2025-12-04', '2026-11-24', '2027-12-13', '2028-12-02'],
} as const;

// What each people keeps at each turn of the year.
export const seasonNames = {
  ubhauli: [
    ['Rai', 'Ubhauli Sakela'],
    ['Sunuwar', 'Chandi, Shyadar-Pidar'],
  ],
  udhauli: [
    ['Rai', 'Udhauli Sakela'],
    ['Limbu', 'Chasok Tangnam'],
    ['Yakkha', 'Chasuwa'],
    ['Sunuwar', 'Phol Syadar'],
  ],
} as const;

// Sakela by its village names: one dance, many tongues.
export const sakelaNames: [string, string][] = [
  ['Chamling', 'Sakela'], ['Bantawa', 'Sakewa'], ['Sampang', 'Sakhewa'], ['Nachhiring', 'Sakelwa'],
  ['Kulung', 'Tòsī'], ['Thulung', 'Tòsh'], ['Dumi', 'Tòshu'], ['Khaling', 'Wass'],
  ['Bahing', 'Segro'], ['Wambule', 'Whawmo'], ['Lohorung, Yamphu', 'Yummang'],
];
