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
  /** Worn by this people's Sakela dancer (frontend/scripts/dancers.mjs). */
  worn?: true;
  /** No source records its colour: drawn as line only. */
  plain?: true;
};
export const garments: Garment[] = [
  // Rai women
  { key: 'tangfey', name: 'Tangfey', also: 'fariya, chhit ko guneu', gloss: 'A wrap skirt of chhit, printed cotton. One source says it was of old black with white dots; other colours are worn now.', people: 'Rai', wearer: 'women', shape: 'skirt-dots', worn: true },
  { key: 'loklak', name: 'Loklak', also: 'chaubandi cholo', gloss: 'A crossover blouse, tied at the front.', people: 'Rai', wearer: 'women', shape: 'blouse', worn: true, plain: true },
  { key: 'patuki-rai', name: 'Patuki', gloss: 'A white waist cloth. The khurpa, a sickle, is tucked into it.', people: 'Rai', wearer: 'women', shape: 'sash-white', worn: true },
  { key: 'hari', name: 'Hari', gloss: 'A necklace of silver coins.', people: 'Rai', wearer: 'women', shape: 'coins-silver', worn: true },
  { key: 'pechuri-w', name: 'Pechuri', also: 'dhajura pechuri', gloss: 'Flowers of thread hung on the chest, worn by young women and men at Ubhauli and Udhauli.', people: 'Rai', wearer: 'women', shape: 'pechuri', worn: true, plain: true },
  { key: 'sirphul', name: 'Sirphul', gloss: 'A gold ornament worn on the head. One source draws it as a disc.', people: 'Rai', wearer: 'women', shape: 'disc-gold' },
  { key: 'tilhari-rai', name: 'Tilhari', gloss: 'A gold pendant on strings of green beads, worn by married women.', people: 'Rai', wearer: 'women', shape: 'tilhari' },
  { key: 'tangrima', name: 'Tangrima', also: 'khokma', gloss: 'A small cloth tied on the head, just above the forehead.', people: 'Rai', wearer: 'women', shape: 'headband', plain: true, unconfirmed: true },
  { key: 'phopma', name: 'Phopma', gloss: 'A shawl.', people: 'Rai', wearer: 'women', shape: 'shawl', plain: true, unconfirmed: true },
  { key: 'thaili', name: 'Thaili', gloss: 'A drawstring purse tied at the waist cloth, red and blue. A suitor gives it.', people: 'Rai', wearer: 'women', shape: 'purse', unconfirmed: true },
  // Rai men
  { key: 'sayabung', name: 'Sayabung', also: 'feta, pagari', gloss: 'Plain white cotton, wound round the head.', people: 'Rai', wearer: 'men', shape: 'turban', worn: true },
  { key: 'lakyum', name: 'Lakyum', also: 'daura; lokcham in Sikkim', gloss: 'The long shirt, of khadi cotton.', people: 'Rai', wearer: 'men', shape: 'shirt', worn: true, plain: true },
  { key: 'langsup', name: 'Langsup', also: 'suruwal', gloss: 'Trousers, of khadi cotton.', people: 'Rai', wearer: 'men', shape: 'trousers', worn: true, plain: true },
  { key: 'coat-rai', name: 'Coat', gloss: 'A black coat, worn over the lakyum at Sakela.', people: 'Rai', wearer: 'men', shape: 'coat', worn: true },
  { key: 'patuka-rai', name: 'Patuka', also: 'narimokty', gloss: 'A white waist cloth. The khukuri is tucked into it.', people: 'Rai', wearer: 'men', shape: 'sash-white', worn: true },
  { key: 'pechuri', name: 'Pechuri', also: 'dhajura pechuri', gloss: 'Flowers of thread hung on the chest, worn by young men and women at Ubhauli and Udhauli.', people: 'Rai', wearer: 'men', shape: 'pechuri', worn: true, plain: true },
  { key: 'topi-rai', name: 'Dhaka topi', gloss: 'A cap of dhaka cloth.', people: 'Rai', wearer: 'men', shape: 'topi' },
  { key: 'phenga', name: 'Phenga', also: 'chhakchha', gloss: 'A sleeveless coat of plant fibre: nettle, some say, or hemp.', people: 'Rai', wearer: 'men', shape: 'chhakchha', plain: true },
  { key: 'bhoto-rai', name: 'Bhoto', gloss: 'A vest worn over the long shirt, sometimes stitched with coins.', people: 'Rai', wearer: 'men', shape: 'bhoto-coins', plain: true, unconfirmed: true },
  // Limbu women
  { key: 'mekhli', name: 'Mekhli', gloss: 'A long dress of dhaka with a crossover collar.', people: 'Limbu', wearer: 'women', shape: 'mekhli', worn: true },
  { key: 'sunghamba', name: 'Sunghamba', gloss: 'The blouse of unmarried girls, of dhaka under the mekhli. Married women wear the chaubandi cholo.', people: 'Limbu', wearer: 'women', shape: 'blouse-dhaka', worn: true },
  { key: 'phaoee-w', name: 'Phaoee', also: 'patuka', gloss: 'A white cotton waistband, wound round and tied. Men wear one too.', people: 'Limbu', wearer: 'women', shape: 'sash-white', worn: true },
  { key: 'samyangphung', name: 'Samyangphung', gloss: 'A gold disc worn above the forehead, a coral-red stone set at its centre: the gold flower.', people: 'Limbu', wearer: 'women', shape: 'disc', worn: true },
  { key: 'nesse', name: 'Nesse', gloss: 'A large, round, flat gold earring.', people: 'Limbu', wearer: 'women', shape: 'nesse', worn: true },
  { key: 'namloyee', name: 'Namloyee', also: 'chandrahar', gloss: 'A large silver necklace with a square or round pendant set with coral.', people: 'Limbu', wearer: 'women', shape: 'namloyee', worn: true },
  { key: 'kantha', name: 'Kantha', also: 'samyang patche', gloss: 'Gold beads set on red felt, worn at the neck.', people: 'Limbu', wearer: 'women', shape: 'coins' },
  { key: 'reji', name: 'Coin necklace', also: 'reji', gloss: 'A necklace of silver coins.', people: 'Limbu', wearer: 'women', shape: 'coins-silver' },
  { key: 'hukpangi', name: 'Hukpangi', gloss: 'A bangle of gold or silver, worn by men too.', people: 'Limbu', wearer: 'women', shape: 'hukpangi' },
  { key: 'sim', name: 'Sim', also: 'gunyo', gloss: 'A wrap skirt, tied at the waist.', people: 'Limbu', wearer: 'women', shape: 'sim', plain: true, unconfirmed: true },
  { key: 'ponche', name: 'Ponche', gloss: 'Strings of red coral beads.', people: 'Limbu', wearer: 'women', shape: 'ponche', unconfirmed: true },
  { key: 'yarling', name: 'Yarling', gloss: 'Gold earrings shaped like a lotus bud.', people: 'Limbu', wearer: 'women', shape: 'yarling', unconfirmed: true },
  // Limbu men
  { key: 'topi', name: 'Dhaka topi', gloss: 'A cap of dhaka cloth, woven on backstrap looms in Terhathum.', people: 'Limbu', wearer: 'men', shape: 'topi', worn: true },
  { key: 'taga', name: 'Taga', gloss: 'The long shirt. It is white at rituals.', people: 'Limbu', wearer: 'men', shape: 'shirt', worn: true, plain: true },
  { key: 'suruwal-limbu', name: 'Suruwal', gloss: 'Trousers.', people: 'Limbu', wearer: 'men', shape: 'trousers', worn: true, plain: true },
  { key: 'ningkheng', name: 'Ningkheng', gloss: 'A scarf of dhaka.', people: 'Limbu', wearer: 'men', shape: 'ningkheng', worn: true },
  { key: 'phaoee-m', name: 'Phaoee', gloss: 'A white cotton waistband, wound round and tied. Women wear one too.', people: 'Limbu', wearer: 'men', shape: 'sash-white', worn: true },
  { key: 'paga', name: 'Paga', gloss: 'A pointed cap of white cotton, tied at the back.', people: 'Limbu', wearer: 'men', shape: 'paga' },
  { key: 'sungrehba', name: 'Sungrehba', gloss: 'A coat.', people: 'Limbu', wearer: 'men', shape: 'coat', plain: true },
  // Yakkha women. Both sources describe the dress put on the figure in the Dokeni dance.
  { key: 'gunyu-yakkha', name: 'Gunyu', also: 'chhit ko gunyu', gloss: 'A wrap skirt of chhit, printed cotton.', people: 'Yakkha', wearer: 'women', shape: 'skirt-dots', worn: true, plain: true },
  { key: 'cholo-yakkha', name: 'Chaubandi cholo', gloss: 'A crossover blouse, tied at the front.', people: 'Yakkha', wearer: 'women', shape: 'blouse', worn: true, plain: true },
  { key: 'patuki-yakkha', name: 'Patuki', gloss: 'A waist cloth, wound round.', people: 'Yakkha', wearer: 'women', shape: 'sash-white', worn: true, plain: true },
  { key: 'sunko-phul', name: 'Sunko phul', also: 'shirphul', gloss: 'A round, flat gold disc worn on the head.', people: 'Yakkha', wearer: 'women', shape: 'disc-gold', worn: true },
  { key: 'bulaki', name: 'Bulaki', gloss: 'A gold ornament hung from the nose.', people: 'Yakkha', wearer: 'women', shape: 'bulaki', worn: true },
  { key: 'pachhyauri', name: 'Pachhyauri', gloss: 'A shawl of khadi cloth.', people: 'Yakkha', wearer: 'women', shape: 'shawl', plain: true },
  { key: 'mekhling', name: 'Mekhling', gloss: 'A long dress reaching the feet, once woven from nettle fibre.', people: 'Yakkha', wearer: 'women', shape: 'mekhli', plain: true, unconfirmed: true },
  // Yakkha men
  { key: 'daura-yakkha', name: 'Daura', gloss: 'The long shirt. A groom wears it white.', people: 'Yakkha', wearer: 'men', shape: 'shirt', worn: true, plain: true },
  { key: 'suruwal-yakkha', name: 'Suruwal', gloss: 'Trousers.', people: 'Yakkha', wearer: 'men', shape: 'trousers', worn: true, plain: true },
  { key: 'istakot', name: 'Istakot', gloss: 'A waistcoat, worn over the daura.', people: 'Yakkha', wearer: 'men', shape: 'bhoto', worn: true, plain: true },
  { key: 'topi-yakkha', name: 'Topi', gloss: 'A cap. A groom wears a dhaka topi.', people: 'Yakkha', wearer: 'men', shape: 'topi', worn: true, plain: true },
  // Sunuwar women. Sunuwar names come from one source, so Nepali names lead.
  { key: 'gune', name: 'Gunyu', also: 'gune', gloss: 'The skirt. One source says red tiktike gune; another names its patterns: Kaiche Mar, Chhipa Gune, Kamal Pokhari Gune.', people: 'Sunuwar', wearer: 'women', shape: 'sim', worn: true },
  { key: 'cholo-sunuwar', name: 'Cholo', also: 'lemphim', gloss: 'A blouse of velvet or cotton. One source says sky blue.', people: 'Sunuwar', wearer: 'women', shape: 'blouse-blue', worn: true },
  { key: 'bhoto-sunuwar-w', name: 'Bhoto', also: 'kotombechi tale bhoto', gloss: 'A vest, velvet at the front and sides. One source says a row of silver coins runs down its right side.', people: 'Sunuwar', wearer: 'women', shape: 'bhoto-coins', worn: true, plain: true },
  { key: 'patuka-sunuwar', name: 'Patuka', also: 'kipsyur', gloss: 'A yellow waistband. One source says older ones were handwoven in bars of blue, yellow and orange.', people: 'Sunuwar', wearer: 'women', shape: 'sash-saffron', worn: true },
  { key: 'charani', name: 'Charani-Athani-Kampin', gloss: 'The coin necklace.', people: 'Sunuwar', wearer: 'women', shape: 'coins-silver', worn: true },
  { key: 'majetro', name: 'Majetro', also: 'shelechi', gloss: 'A cloth tied on the head.', people: 'Sunuwar', wearer: 'women', shape: 'headband', worn: true, plain: true },
  { key: 'pachhyuri', name: 'Pachhyuri', also: 'lal buish kupni', gloss: 'A red and white shawl, worn only by married women.', people: 'Sunuwar', wearer: 'women', shape: 'shawl-red', unconfirmed: true },
  { key: 'punda', name: 'Punda', gloss: 'A necklace of white beads, worn for protection.', people: 'Sunuwar', wearer: 'women', shape: 'beads-white', unconfirmed: true },
  { key: 'chumrem', name: 'Chumrem', gloss: 'A needle-woven drawstring purse.', people: 'Sunuwar', wearer: 'women', shape: 'purse', plain: true, unconfirmed: true },
  // Sunuwar men
  { key: 'daura-sunuwar', name: 'Daura', gloss: 'The long shirt.', people: 'Sunuwar', wearer: 'men', shape: 'shirt', worn: true, plain: true },
  { key: 'suruwal-sunuwar', name: 'Suruwal', gloss: 'Trousers.', people: 'Sunuwar', wearer: 'men', shape: 'trousers', worn: true, plain: true },
  { key: 'bhoto-sunuwar-m', name: 'Bhoto', also: 'kotombechi tale bhoto', gloss: 'A velvet vest. One source says it is hung with silver.', people: 'Sunuwar', wearer: 'men', shape: 'bhoto', worn: true, plain: true },
  { key: 'patuka-sunuwar-m', name: 'Patuka', gloss: 'A waist cloth, wound round.', people: 'Sunuwar', wearer: 'men', shape: 'sash-white', worn: true, plain: true },
  { key: 'topi-sunuwar', name: 'Topi', gloss: 'A cap.', people: 'Sunuwar', wearer: 'men', shape: 'topi', worn: true, plain: true },
  { key: 'jalirumal', name: 'Jalirumal', gloss: 'A handwoven shawl with patterns.', people: 'Sunuwar', wearer: 'men', shape: 'shawl', plain: true, unconfirmed: true },
  { key: 'kambari', name: 'Kambari', also: 'kammari, jhammari', gloss: 'A knitted cape in bright stripes.', people: 'Sunuwar', wearer: 'men', shape: 'cape', plain: true, unconfirmed: true },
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
