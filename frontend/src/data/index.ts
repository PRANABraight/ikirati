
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
