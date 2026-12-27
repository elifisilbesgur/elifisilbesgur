// Karakterler. Bir harfi değiştirirsen o piksel değişir; nokta boşluktur.

// --- Elif: yandan, oturuyor ---
export const ELIF_RENK = {
  h: '#2e1b18', H: '#4d2f27', i: '#7a4d3b',       // saç: koyu, orta, parlak
  s: '#f6cdb4', S: '#dba489', b: '#ee9d95',       // ten, gölge, yanak
  e: '#2f3a35', m: '#c65a5e',                     // göz, dudak
  w: '#fbf7ff', g: '#3a3550',                     // beyaz gözlük, camı
  j: '#3b3a5c', J: '#55547f', t: '#f4f0fb', n: '#d5d9e6', // ceket, ışığı, tişört, kolye
  p: '#5877ab', P: '#40598a', k: '#f4f0fb', K: '#c9b8ff', // kot, gölge, ayakkabı, tabanı
};
export const ELIF = [
  '......hhhhhhh.........',
  '....hhHHHHHHHhh.......',
  '...hHHHiiHHHHHHh......',
  '..hHHHwwwwwwwwwwh.....',
  '..hHHHwggggwgggwh.....',
  '..hHHHHwwwHssHwwh.....',
  '.hHHiHHHHsssssss......',
  '.hHHiHHHssssssss......',
  '.hHHiHHHssssesse......',
  '.hHHiHHHssssesses.....',
  '.hHHiHHHssbssssss.....',
  '.hHHiHHHSsssssss......',
  '.hHHHiHHHSsssmm.......',
  '.hHHHiHHHSSssss.......',
  '.hHHHiHHHHSSS.........',
  '.hHHHiHHHjssnj........',
  '.hHHHiHHjjtntJj.......',
  '..hHHiHHjjttntJ.......',
  '..hHHiHHjjtttJj.......',
  '..hHHHiHjjtttJj.......',
  '..hHHHiHjjtttJj.......',
  '...hHHHHjjtttJj.......',
  '...hhHHhjjtttJj.......',
  '....hHhjjjtttJ........',
  '.....h.jjjjjjj........',
  '......jjjjjjjj........',
  '.....pppppppppppp.....',
  '....ppppppppppppppp...',
  '....pppppppppppppppp..',
  '....PPPPPPPPPPPppppp..',
  '...............Ppppp..',
  '................Pppp..',
  '................Pppp..',
  '................Pppp..',
  '................Pppp..',
  '................PPpp..',
  '................wwww..',
  '................kkkkk.',
  '................kkkkkk',
  '................KKKKKK',
];

// --- Luma tavşanı (LumaNote'taki yol arkadaşı) ---
export const TAVSAN_RENK = { a: '#e4d9ff', b: '#f4a7c3', c: '#33293e', d: '#e58fb0', g: '#c3b2ee', w: '#ffffff' };
export const TAVSAN = [
  '..aa..aa....',
  '..aa..aa....',
  '..ab..ab....',
  '..ab..ab....',
  '.aaaaaaaa...',
  'aaacaaacaa..',
  'aaacaaacaa..',
  'aadaaddada..',
  '.aaaaaaaa...',
  '..aaaaaaa...',
  '..aaaaaaaaw.',
  '..aaaaaaaaw.',
  '..gaaggaag..',
];

// --- Kapibara Uçuşu'ndan ---
export const OYUN_RENK = {
  K: '#3b2414', B: '#9c6b3f', L: '#c9a274', N: '#2a1a0e', E: '#16120f', W: '#ffffff', P: '#f2899a',
  G: '#a7afba', g: '#6b7380', R: '#e2483d', Y: '#ffd23f', O: '#ff8a2a', b: '#3f7fd9',
  T: '#5e9e4a', t: '#3b6b30', U: '#a6cf72', D: '#2e5527', M: '#6fae3e', H: '#a9db6c', S: '#4d8a33',
  o: '#c2551a', y: '#ffc27a',
};
const GOVDE = [
  '......................',
  '.........KK...........',
  '........KBLKKKKKKKKK..',
  '........KKKBBBBBBBBK..',
  '......KKBBBBBBBBBBBBK.',
  '......KBBBBBBBBBBEWBK.',
  '......KBBBBBBBBBBEEBBK',
  '......KBBBBBBBBBBBBBNK',
  '......KBBBBBBBBBBPPBBK',
  '......KBBBBBBBBBBBBBBK',
  '.....KLBBBBBBBBBBBBBK.',
  '.....KLLLLLLLBBBBBBK..',
  '......KLLLLLLLLLLKK...',
  '.......KBK....KBK.....',
  '.......KKK....KKK.....',
];
const JETPACK = ['..KKKKK', '.KgGGgK', '.KgGRgK', '.KgGRgK', '.KgGGgK', '.KgGGgK', '..KggK.', '..KKKK.', '...KK..'];
const ALEV = [['OYYO', '.YYO', '.OO.', '..O.'], ['OYYO', 'OYY.', '.OO.', '.O..']];
const SAPKA = ['...KKKK...', '..KYRYRK..', 'KKKKKKKKKK'];
const PERVANE = [['RRRRKKbbbb', '....KK....'], ['..RRKKbb..', '....KK....'], ['..bbKKRR..', '....KK....']];
const KUS = ['...KKK..', '..KbbEK.', '.KbbbbKY', 'KbWWbbK.', '.KWWbK..', '..KOOK..'];
const KAPLUMBAGA = ['..KKKK..', '.KTtTtK.', 'KTtTtTtK', 'KKKKKKUK', '.KUK.KEU', '.KK..KKK'];

export function kapibara(T, x, y, kare, yolcular = true) {
  T.resim(GOVDE, x, y, OYUN_RENK);
  T.resim(JETPACK, x, y + 4, OYUN_RENK);
  T.resim(ALEV[kare % 2], x + 2, y + 13, OYUN_RENK);
  T.resim(SAPKA, x + 11, y, OYUN_RENK);
  T.resim(PERVANE[kare % 3], x + 11, y - 2, OYUN_RENK);
  if (yolcular) {
    T.resim(KAPLUMBAGA, x + 2, y - 3, OYUN_RENK);
    T.resim(KUS, x + 2, y - 9, OYUN_RENK);
  }
}

// --- Uyuyan kedi ---
export const KEDI_RENK = { K: '#8d8fb8', T: '#6d6f99', W: '#2b2342', P: '#f4a7c3' };
export const KEDI = [
  '..K..K..........',
  '..KKKK...KKKK...',
  '.KKKKKKKKKTKTKK.',
  '.WWKWWKKKKTKTKKK',
  '.KKPKKKKKKKKKKKT',
  '..KKKKKKKKKKKKTT',
  '...KKKKTTTTTTTT.',
];

// --- Yazılar ---
const HARF = {
  e: ['', '', '.##.', '#..#', '####', '#...', '.###'],
  l: ['#', '#', '#', '#', '#', '#', '#'],
  i: ['#', '', '#', '#', '#', '#', '#'],
  f: ['.##', '#..', '###', '#..', '#..', '#..', '#..'],
  'ı': ['', '', '#', '#', '#', '#', '#'],
  'ş': ['', '', '.###', '#...', '.##.', '...#', '###.', '..#.', '.#..'],
  ' ': ['...'],
};
const SAYI = {
  0: ['###', '#.#', '#.#', '#.#', '###'], 1: ['.#.', '##.', '.#.', '.#.', '###'], 2: ['###', '..#', '###', '#..', '###'],
  3: ['###', '..#', '.##', '..#', '###'], 4: ['#.#', '#.#', '###', '..#', '..#'], 5: ['###', '#..', '###', '..#', '###'],
  6: ['###', '#..', '###', '#.#', '###'], 7: ['###', '..#', '..#', '.#.', '.#.'], 8: ['###', '#.#', '###', '#.#', '###'],
  9: ['###', '#.#', '###', '..#', '###'], ':': ['.', '#', '.', '#', '.'],
};
export function yazi(T, metin, x, y, c, aralik = 1) {
  for (const h of metin) {
    const g = HARF[h] || SAYI[h];
    T.resim(g, x, y, { '#': c });
    x += Math.max(...g.map((s) => s.length)) + aralik;
  }
  return x;
}

// --- Büyüyen çiçek: b = 0 (tohum) ... 1 (açmış) ---
export function cicek(T, x, y, b, salinim = 0) {
  const boy = Math.round(b * 25);
  const s = (j) => Math.round((salinim * j) / 25);
  if (b < 0.06) { T.kutu(x, y - 1, 2, 1, '#eac273'); return; }
  for (let j = 0; j < boy; j++) T.kutu(x + s(j), y - 1 - j, j < 9 ? 2 : 1, 1, j % 5 === 4 ? '#7cc29a' : '#4f8f5e');
  for (let j = 4, k = 0; j < boy - 2; j += 5, k++) {
    const w = Math.min(7, Math.round((boy - j) / 2) + 1);
    const yx = k % 2 ? x + 2 + s(j) : x - w + s(j);
    T.kutu(yx, y - 2 - j, w, 2, '#5aa36d');
    T.kutu(k % 2 ? yx + 1 : yx, y - 3 - j, Math.max(1, w - 1), 1, '#8fd6a6');
  }
  const ty = y - 1 - boy, tx = x + s(boy);
  if (b < 0.75) { T.kutu(tx - 1, ty - 1, 3, 3, '#8fd6a6'); return; }
  if (b < 0.98) { T.kutu(tx - 1, ty - 3, 3, 4, '#f4a7c3'); T.kutu(tx - 1, ty, 3, 1, '#5aa36d'); return; }
  T.resim(['...ppp...', '.ppPPPpp.', '.pPPpPPp.', 'pPPyyyPPp', 'pPpyoyPPp', 'pPPyyyPpp', '.pPPpPPp.', '.ppPPPpp.', '...ppp...'],
    tx - 4, ty - 6, { p: '#ffc6da', P: '#f08fb4', y: '#ffe08a', o: '#e9a23b' });
}

// --- Küçük büyük harfler (3×5) ---
const BUYUK = {
  A: ['.#.', '#.#', '###', '#.#', '#.#'], E: ['###', '#..', '##.', '#..', '###'], K: ['#.#', '#.#', '##.', '#.#', '#.#'],
  N: ['#..#', '##.#', '#.##', '#..#', '#..#'], O: ['.#.', '#.#', '#.#', '#.#', '.#.'], Y: ['#.#', '#.#', '.#.', '.#.', '.#.'],
  T: ['###', '.#.', '.#.', '.#.', '.#.'], M: ['#...#', '##.##', '#.#.#', '#...#', '#...#'], U: ['#.#', '#.#', '#.#', '#.#', '###'],
  Z: ['###', '..#', '.#.', '#..', '###'], '-': ['..', '..', '##', '..', '..'], '/': ['..#', '..#', '.#.', '#..', '#..'], ' ': ['.'],
};
export function buyukYazi(T, metin, x, y, c) {
  for (const h of metin) {
    const g = BUYUK[h] || SAYI[h];
    T.resim(g, x, y, { '#': c });
    x += g[0].length + 1;
  }
  return x;
}
