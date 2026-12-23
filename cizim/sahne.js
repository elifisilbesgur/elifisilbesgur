// ANA SAHNE: gece serada kod yazan Elif, büyüyen bahçe, gökten geçen kapibara.
// Bütün ölçüler piksel. Sahne 360×168; zemin çizgisi y = 128.
import { Tuval, DIS, IC, PARLAK, hex, karistir, sinirla, rastgele } from './motor.js';
import { ELIF, ELIF_RENK, TAVSAN, TAVSAN_RENK, KEDI, KEDI_RENK, kapibara, yazi, cicek } from './karakterler.js';

export const EN = 360, BOY = 168, SURE = 20, HIZ = 10; // 20 saniye, saniyede 10 kare
const ZEMIN = 128;

// Göğün saatleri: [döngünün neresi, gökyüzü bantları (üstten alta), dış ışık, iç ışık, gündüzlük]
const SAATLER = [
  [0.00, ['#0b1030', '#10173f', '#17204e', '#1f2a5e', '#2b356d'], [0.47, 0.51, 0.76], [0.52, 0.48, 0.68], 0],
  [0.56, ['#0b1030', '#10173f', '#17204e', '#1f2a5e', '#2b356d'], [0.47, 0.51, 0.76], [0.52, 0.48, 0.68], 0],
  [0.64, ['#2a2660', '#51397c', '#8d5090', '#d27a88', '#f6b286'], [0.78, 0.66, 0.80], [0.66, 0.58, 0.72], 0.45],
  [0.71, ['#6d9ad2', '#8db3df', '#b1cbe8', '#dadde8', '#f8e2cc'], [1.00, 0.97, 0.94], [0.86, 0.80, 0.80], 1],
  [0.83, ['#6d9ad2', '#8db3df', '#b1cbe8', '#dadde8', '#f8e2cc'], [1.00, 0.97, 0.94], [0.86, 0.80, 0.80], 1],
  [0.90, ['#241d55', '#472c70', '#7a4183', '#b8587e', '#e88a74'], [0.80, 0.62, 0.74], [0.66, 0.55, 0.70], 0.4],
  [0.97, ['#0b1030', '#10173f', '#17204e', '#1f2a5e', '#2b356d'], [0.47, 0.51, 0.76], [0.52, 0.48, 0.68], 0],
  [1.00, ['#0b1030', '#10173f', '#17204e', '#1f2a5e', '#2b356d'], [0.47, 0.51, 0.76], [0.52, 0.48, 0.68], 0],
];
function saat(d) {
  let i = 0;
  while (d >= SAATLER[i + 1][0]) i++;
  const [a, b] = [SAATLER[i], SAATLER[i + 1]];
  const k = Math.round(((d - a[0]) / (b[0] - a[0])) * 7) / 7; // 7 basamakta geçiş
  return {
    gok: a[1].map((c, j) => karistir(hex(c), hex(b[1][j]), k)),
    dis: karistir(a[2], b[2], k), ic: karistir(a[3], b[3], k), gunduz: a[4] + (b[4] - a[4]) * k,
  };
}

const KITAP = ['#c9b8ff', '#7fb2e5', '#ffcf70', '#f4a7c3', '#7cc29a', '#e98b6d', '#a48bd6', '#5d8fd6'];
const YILDIZ = (() => {
  const r = rastgele(7);
  return Array.from({ length: 70 }, () => [Math.floor(r() * EN), Math.floor(r() * 78), r() * 6.28, r()]);
})();

function gokyuzu(T, t, d, S) {
  T.simdiki = PARLAK;
  [0, 26, 46, 62, 76].forEach((y, i) => {
    T.kutu(0, y, EN, 60, S.gok[i]);
    if (i) for (let x = 0; x < EN; x += 2) T.kutu(x, y - 1, 1, 1, S.gok[i]); // bant geçişi
  });
  for (const [x, y, f, b] of YILDIZ) {
    const p = Math.round((0.35 + 0.65 * Math.abs(Math.sin(t * 0.314 * 3 + f))) * 3) / 3;
    const a = p * (1 - Math.min(1, S.gunduz * 2));
    if (a <= 0.05) continue;
    T.kutu(x, y, 1, 1, b > 0.7 ? '#ffe9b0' : '#efeaff', a);
    if (b > 0.93 && p > 0.9) { T.kutu(x - 1, y, 3, 1, '#efeaff', a * 0.5); T.kutu(x, y - 1, 1, 3, '#efeaff', a * 0.5); }
  }
  // Ay: sabaha doğru dağın arkasına iner, akşam geri çıkar
  const in_ = d > 0.5 && d < 0.75 ? (d - 0.5) / 0.2 : d >= 0.75 ? 1 - (d - 0.86) / 0.12 : 0;
  const ay = 27 + Math.round(sinirla(in_) * 80);
  if (S.gunduz < 0.9) {
    for (const [r, a] of [[26, 0.05], [20, 0.07], [15, 0.1]]) T.daire(312, ay, r, r, '#cfc6ff', a * (1 - S.gunduz));
    T.daire(312, ay, 10, 10, '#f8f0d2');
    [[307, -4, 3, 2], [314, 1, 4, 3], [309, 4, 2, 2], [316, -6, 2, 2]].forEach(([x, y, w, h]) => T.kutu(x, ay + y, w, h, '#e2d6aa'));
  }
  // Bulutlar
  [[20, 34, 26], [150, 16, 32], [262, 50, 24], [330, 38, 20]].forEach(([x0, y, w], i) => {
    const x = ((x0 + (d * (EN + 60))) % (EN + 60)) - 40;
    const c = karistir(S.gok[Math.min(4, 2 + (i % 2))], [255, 250, 245], 0.1 + 0.6 * S.gunduz);
    T.kutu(x, y, w, 3, c); T.kutu(x + 4, y - 2, w - 11, 2, c); T.kutu(x + 9, y - 4, w - 20, 2, c);
  });
  // Uludağ
  T.simdiki = DIS;
  for (let x = 0; x < EN; x++) {
    const h = Math.round(Math.max(
      62 - Math.abs(x - 62) * 0.62 + 4 * Math.sin(x * 0.31) + 2 * Math.sin(x * 0.9),
      44 - Math.abs(x - 128) * 0.45 + 3 * Math.sin(x * 0.27),
      40 - Math.abs(x - 292) * 0.42 + 4 * Math.sin(x * 0.23), 14 + 3 * Math.sin(x * 0.08)));
    T.kutu(x, ZEMIN - h, 1, h, '#7489bd');
    const kar = h - 42 + Math.round(2.5 * Math.sin(x * 0.55) + 2 * Math.sin(x * 0.21));
    if (kar > 0) T.kutu(x, ZEMIN - h, 1, kar, '#eef2ff');
    const h2 = Math.round(20 + 7 * Math.sin(x * 0.045 + 1) + 2 * Math.sin(x * 0.4));
    T.kutu(x, ZEMIN - h2, 1, h2, '#4d6f8c');
  }
  // Uzak şehir ışıkları
  T.simdiki = PARLAK;
  const r = rastgele(21);
  for (let i = 0; i < 46; i++) {
    const x = Math.floor(r() * EN), y = ZEMIN - 5 - Math.floor(r() * 11), f = r() * 6.28;
    if (Math.sin(t * 0.314 * 2 + f) < 0.94) T.kutu(x, y, 1, 1, r() > 0.3 ? '#ffcf70' : '#ffb0a0', 0.85 * (1 - S.gunduz));
  }
}

function bahce(T, t, d, S) {
  T.simdiki = DIS;
  T.kutu(0, ZEMIN, EN, 40, '#5f9a63');
  T.kutu(0, ZEMIN, EN, 2, '#82bb77');
  T.kutu(0, 146, EN, 22, '#528a5a');
  T.kutu(0, 160, EN, 8, '#457a50');
  const r = rastgele(3);
  for (let i = 0; i < 230; i++) {
    const x = Math.floor(r() * EN), y = ZEMIN + 2 + Math.floor(r() * 37);
    T.kutu(x, y, 1, 2, r() > 0.5 ? '#7ab370' : '#477f52');
  }
  // Çamlar
  [[8, 28], [334, 34], [352, 28], [318, 22]].forEach(([x, h]) => {
    T.kutu(x - 1, ZEMIN - 4, 3, 6, '#6e4a37');
    for (let j = 0; j < h; j++) {
      const w = 2 + Math.floor((j % 9) * 0.55 + j * 0.24);
      T.kutu(x - w, ZEMIN - 3 - h + j, w, 1, '#58936b'); T.kutu(x, ZEMIN - 3 - h + j, w, 1, '#43775a');
    }
  });
  // Çit
  for (let x = 0; x < 112; x += 9) { T.kutu(x + 2, 119, 3, 13, '#a87a55'); T.kutu(x + 2, 118, 3, 1, '#c99a70'); }
  T.kutu(0, 122, 112, 2, '#b98a62'); T.kutu(0, 127, 112, 2, '#936747');
  for (let x = 268; x < EN; x += 9) { T.kutu(x + 2, 119, 3, 13, '#a87a55'); T.kutu(x + 2, 118, 3, 1, '#c99a70'); }
  T.kutu(264, 122, 96, 2, '#b98a62'); T.kutu(264, 127, 96, 2, '#936747');
  // Sakura
  T.kutu(33, 100, 6, 34, '#6b4438'); T.kutu(33, 100, 2, 34, '#8a5b49');
  T.kutu(30, 133, 12, 2, '#6b4438'); T.kutu(25, 104, 9, 3, '#6b4438'); T.kutu(38, 98, 10, 3, '#6b4438');
  [[36, 82, 21, 15], [21, 94, 14, 10], [52, 91, 14, 11], [36, 70, 13, 9]].forEach(([x, y, a, b]) => T.daire(x, y + 2, a, b, '#c96a93'));
  [[36, 82, 20, 14], [21, 93, 13, 9], [52, 90, 13, 10], [36, 70, 12, 8]].forEach(([x, y, a, b]) => T.daire(x, y, a, b, '#ee93b5'));
  [[32, 77, 13, 8], [18, 90, 8, 5], [49, 86, 8, 5], [33, 67, 8, 5]].forEach(([x, y, a, b]) => T.daire(x, y, a, b, '#ffbcd3'));
  const y2 = rastgele(12);
  for (let i = 0; i < 95; i++) {
    const a = y2() * 6.28, q = Math.sqrt(y2());
    T.kutu(36 + Math.cos(a) * q * 28, 83 + Math.sin(a) * q * 18, 2, 1, y2() > 0.45 ? '#ffdbe7' : '#d9789f');
  }
  // Dökülmüş yapraklar
  for (let i = 0; i < 26; i++) T.kutu(8 + y2() * 62, 133 + y2() * 20, 2, 1, '#ffbcd3');
  // Taş yol
  [[182, 132, 22], [176, 138, 26], [168, 145, 30], [160, 153, 34], [150, 162, 40]].forEach(([x, y, w]) => {
    T.kutu(x, y, w, 4, '#c3b7a6'); T.kutu(x, y + 4, w, 1, '#8a8078'); T.kutu(x + w * 0.45, y, 1, 4, '#9a8f84');
  });
  // Gölet
  T.daire(306, 151, 36, 9, '#3f6f58'); T.daire(306, 151, 34, 7.6, '#3d78a8'); T.daire(306, 150, 30, 5.4, '#4a8abb');
  T.kutu(284, 147, 6, 2, '#8fd08b'); T.kutu(286, 146, 2, 1, '#ffc6da'); T.kutu(327, 153, 7, 2, '#8fd08b');
  T.simdiki = PARLAK;
  if (S.gunduz < 0.4) for (let i = 0; i < 4; i++) {
    const w = [10, 7, 9, 5][i];
    T.kutu(312 - w / 2 + Math.round(Math.sin(t * 0.314 * 5 + i * 2) * 1.4), 147 + i * 2, w, 1, '#f8f0d2', 0.65);
  }
  T.simdiki = DIS;
  // Çiçekler
  [[84, 158, '#c9b8ff'], [112, 150, '#ffcf70'], [120, 160, '#fff'], [12, 156, '#ffcf70'], [54, 162, '#c9b8ff'], [226, 156, '#f4a7c3'],
    [240, 148, '#fff'], [250, 161, '#c9b8ff'], [350, 160, '#ffcf70'], [34, 160, '#fff']].forEach(([x, y, c]) => {
    c = c === '#fff' ? '#ffffff' : c;
    T.kutu(x + 1, y, 1, 5, '#3f7a4d'); T.kutu(x, y - 2, 3, 2, c); T.kutu(x + 1, y - 3, 1, 1, c); T.kutu(x + 1, y - 1, 1, 1, '#e9a23b');
  });
}

function atari(T, t, S) {
  // BAÜN Game Jam için bahçedeki atari
  const x = 272, y = 97;
  T.simdiki = DIS;
  T.kutu(x + 1, y + 35, 22, 2, '#3b6b47');
  T.kutu(x, y, 21, 36, '#6a55d0'); T.kutu(x, y, 3, 36, '#8b78e6'); T.kutu(x + 18, y, 3, 36, '#4c3aa6');
  T.kutu(x + 1, y + 21, 19, 5, '#3a3060'); T.kutu(x + 6, y + 29, 9, 4, '#3a2c84');
  T.simdiki = PARLAK;
  T.kutu(x + 2, y + 1, 17, 4, '#ffcf70'); T.kutu(x + 4, y + 2, 2, 2, '#d6455d'); T.kutu(x + 8, y + 2, 5, 2, '#6a3b1f'); T.kutu(x + 15, y + 2, 2, 2, '#d6455d');
  T.kutu(x + 3, y + 7, 15, 13, '#171a3a');
  const k = Math.floor(t * 5);
  for (let i = 0; i < 4; i++) { const ex = 17 - ((k + i * 6) % 24); if (ex >= 3 && ex < 17) T.kutu(x + ex, y + 16, 2, 2, '#f4a7c3'); }
  T.kutu(x + 3, y + 18, 15, 2, '#7cc29a');
  const z = [0, 2, 4, 5, 4, 2, 0, 0, 0, 0][k % 10];
  T.kutu(x + 6, y + 15 - z, 3, 3, '#ffcf70'); T.kutu(x + 8, y + 15 - z, 1, 1, '#171a3a');
  T.kutu(x + 5, y + 22, 1, 2, '#d6455d'); T.kutu(x + 4, y + 21, 3, 1, '#d6455d');
  T.kutu(x + 12, y + 23, 2, 1, '#7fb2e5'); T.kutu(x + 15, y + 22, 2, 1, '#7cc29a');
  T.isik(DIS, x + 10, y + 16, 30, '#ff9ad0', 0.95 * (1 - S.gunduz));
}

function ev(T, t, d, S, sayac) {
  const L = 112, R = 262, UST = 66; // sol duvar, sağ duvar, kiriş
  const gece = 1 - S.gunduz;
  // Cam çatı
  T.simdiki = DIS;
  for (let j = 0; j < 32; j++) {
    const w = Math.round(((j + 1) / 32) * 79);
    T.kutu(187 - w, 34 + j, w * 2, 1, '#9fd6d2', 0.2);
  }
  // Arka duvar
  T.simdiki = IC;
  T.kutu(L, UST, R - L, 60, '#b98d6a');
  for (let x = L; x < R; x += 8) T.kutu(x, UST, 1, 60, '#a27856');
  T.kutu(L, 116, R - L, 8, '#94694b'); T.kutu(L, 115, R - L, 1, '#d2a57d');
  // Arkadaki geniş cam
  T.kutu(196, 74, 62, 36, '#7a5238');
  T.simdiki = PARLAK;
  T.kutu(198, 76, 58, 32, S.gok[3]); T.kutu(198, 76, 58, 12, S.gok[2]);
  for (let x = 198; x < 256; x++) T.kutu(x, 100 - Math.round(4 * Math.sin(x * 0.12) + 2 * Math.sin(x * 0.5)), 1, 8 + Math.round(4 * Math.sin(x * 0.12) + 2 * Math.sin(x * 0.5)), karistir([24, 38, 66], [110, 150, 130], S.gunduz));
  T.simdiki = IC;
  [216, 236].forEach((x) => T.kutu(x, 76, 2, 32, '#7a5238')); T.kutu(198, 90, 58, 1, '#7a5238');
  T.kutu(194, 109, 66, 2, '#d2a57d');
  // Zemin
  T.kutu(L, 124, R - L, 6, '#8a5c40'); T.kutu(L, 124, R - L, 1, '#b07a55');
  for (let x = L + 9; x < R; x += 21) T.kutu(x, 125, 1, 5, '#6b4430');

  // Kitaplık (LumaRaf): oturum ilerledikçe dolar
  T.kutu(117, 74, 25, 50, '#6b4632'); T.kutu(119, 76, 21, 47, '#3f2a2c'); T.kutu(117, 74, 25, 1, '#a87550');
  const r = rastgele(17);
  let say = 0;
  const kitaplar = [];
  for (let raf = 0; raf < 4; raf++) for (let x = 120; x < 139;) {
    const w = 2 + Math.floor(r() * 2), h = 6 + Math.floor(r() * 4);
    if (x + w > 140) break;
    kitaplar.push([x, 87 + raf * 12, w, h, KITAP[Math.floor(r() * 8)]]); x += w + (r() < 0.12 ? 1 : 0);
  }
  for (const [x, y, w, h, c] of kitaplar) {
    const yeni = say - kitaplar.length + 9; // son 9 kitap sonradan eklenir
    say++;
    if (yeni >= 0 && sayac * 9 < yeni + 0.5) continue;
    T.kutu(x, y - h, w, h, c); T.kutu(x, y - h + 2, w, 1, '#fff6e0', 0.45);
  }
  for (let i = 0; i < 4; i++) T.kutu(118, 87 + i * 12, 23, 1, '#a87550');
  T.kutu(128, 70, 8, 4, '#c97a52'); T.kutu(129, 66, 2, 4, '#5aa36d'); T.kutu(132, 64, 2, 6, '#7cc29a'); T.kutu(126, 67, 3, 2, '#7cc29a'); T.kutu(135, 66, 3, 2, '#5aa36d');

  // Bursa haritası
  T.kutu(144, 78, 19, 17, '#d8c9a4'); T.kutu(145, 79, 17, 15, '#f3ead0');
  T.resim(['........aa..bbb', '.......aaabbbb.', 'ccc.dddaaa..bb.', 'cccddddeeefffff', '.cccdddeeeffff.', '.cccgggheeffff.', '...ggghhhhff...', '....ggiihhh....', '.....iiihh.....', '......iii......'],
    146, 81, { a: '#8fc3b0', b: '#b7a3f2', c: '#e9b487', d: '#8fb5de', e: '#eda6bf', f: '#b9d08a', g: '#a48bd6', h: '#efcf7a', i: '#7cc29a' });
  [[153, 84], [155, 85], [148, 84], [158, 85], [152, 87], [156, 88], [158, 82]].forEach(([x, y], i) => {
    if (Math.floor(t * 1.5 + i) % 7 !== 0) T.kutu(x, y, 1, 1, '#d6455d'); else T.kutu(x - 1, y - 1, 2, 2, '#ff3d5a');
  });
  T.kutu(153, 77, 2, 2, '#d6455d');

  // SoniCore: sesi duyunca halka ışığı yanar (mavi = zil, sarı = bebek, kırmızı = alarm)
  const ses = Math.floor((t % 10) / 3.34), an = (t % 10) % 3.34;
  const halka = ['#5aa9ff', '#ffd257', '#ff5d5d'][ses];
  T.kutu(241, 98, 17, 2, '#6b4632'); T.kutu(243, 88, 12, 10, '#e9e4f6'); T.kutu(243, 96, 12, 2, '#b9b1d3');
  T.simdiki = PARLAK;
  T.daire(249, 92, 4, 4, '#2b3052');
  const yanik = an < 1.8 && (ses < 2 || Math.floor(t * 5) % 2 === 0);
  T.resim(['.###.', '#...#', '#...#', '#...#', '.###.'], 246, 90, { '#': yanik ? halka : '#59608a' });
  if (yanik) {
    T.isik(IC, 249, 92, 16, halka, 0.8);
    const q = Math.floor(an * 5) % 4;
    for (let i = 0; i < Math.min(q, 2) + 1; i++) { T.kutu(240 - i * 3, 90 - i, 1, 5 + i * 2, halka); T.kutu(258 - 1 + i * 3, 90 - i, 1, 5 + i * 2, halka); }
  }
  T.simdiki = IC;
  // Büyük yapraklı bitki
  T.kutu(243, 116, 13, 8, '#c97a52'); T.kutu(242, 114, 15, 2, '#e09a6d');
  const s = Math.round(Math.sin(t * 0.314 * 4));
  [[249, 103, 1, 11], [246, 106, 1, 8], [253, 107, 1, 7]].forEach((k) => T.kutu(...k, '#4f8f5e'));
  [[245 + s, 101, 7, 3], [241, 105, 6, 3], [251 + s, 103, 7, 3], [252, 108, 6, 3], [243, 109, 5, 2]].forEach(([x, y, w, h], i) => {
    T.kutu(x, y, w, h, i % 2 ? '#7cc29a' : '#5aa36d'); T.kutu(x + 1, y, w - 2, 1, '#a5e0b8');
  });

  // Halı ve kedi
  T.kutu(150, 125, 84, 3, '#7b69c4'); for (let x = 152; x < 233; x += 4) T.kutu(x, 126, 2, 1, '#e4d9ff');
  const nefes = Math.sin(t * 0.314 * 6) > 0 ? 0 : 1;
  // Sandalye
  T.kutu(161, 98, 3, 16, '#5a4a8f'); T.kutu(160, 97, 3, 13, '#7b69c4');
  T.kutu(161, 113, 18, 3, '#7b69c4'); T.kutu(161, 115, 18, 1, '#5a4a8f');
  T.kutu(169, 116, 2, 6, '#4a4568'); T.kutu(163, 121, 14, 1, '#4a4568'); T.kutu(163, 122, 2, 2, '#2f2b48'); T.kutu(175, 122, 2, 2, '#2f2b48');
  // Masa
  T.kutu(188, 106, 3, 18, '#7a5238'); T.kutu(232, 106, 3, 18, '#7a5238'); T.kutu(214, 107, 18, 9, '#94694b'); T.kutu(221, 111, 4, 1, '#e0b98f');
  T.resim(KEDI, 193, 117 + nefes, KEDI_RENK); T.kutu(196, 123, 11, 1, '#6d6f99');
  // Elif
  const bas = Math.floor(t * 0.8) % 5 === 0 ? 1 : 0;
  const ex = 160, ey = 85;
  T.resim(ELIF.slice(0, 26).filter((_, i) => !(bas && i === 22)), ex, ey + bas, ELIF_RENK);
  T.resim(ELIF.slice(26), ex, ey + 26, ELIF_RENK);
  if (Math.floor(t * 10) % 37 < 2) { T.kutu(ex + 14, ey + 8 + bas, 1, 1, '#f6cdb4'); T.kutu(ex + 14, ey + 9 + bas, 1, 1, '#6b4438'); } // göz kırpma
  // Masa üstü (bacakların önünde)
  T.kutu(182, 104, 56, 2, '#d2a57d'); T.kutu(182, 106, 56, 1, '#8a5c40');
  // Klavye ve kol
  T.kutu(188, 102, 13, 2, '#e9e4f6'); T.kutu(188, 103, 13, 1, '#a9a2c6');
  const bitti = sayac >= 1;
  const el = bitti ? 0 : Math.floor(t * 10) % 2;
  if (bitti && S.gunduz > 0.6) {
    // Oturum bitti: kollar havada
    T.kutu(ex + 13, ey + 12, 3, 7, '#55547f'); T.kutu(ex + 16, ey + 6, 3, 8, '#55547f'); T.kutu(ex + 18, ey + 2, 3, 6, '#55547f'); T.kutu(ex + 18, ey - 1, 3, 3, '#f6cdb4');
  } else {
    T.kutu(ex + 11, ey + 15, 4, 7, '#55547f'); T.kutu(ex + 11, ey + 15, 1, 7, '#3b3a5c');
    T.kutu(ex + 13, ey + 18, 11, 1, '#6b6a97'); T.kutu(ex + 12, ey + 19, 13, 2, '#55547f'); T.kutu(ex + 12, ey + 21, 11, 1, '#3b3a5c');
    T.kutu(ex + 25, ey + 18 - el, 4, 2, '#f6cdb4'); T.kutu(ex + 28, ey + 17 + el, 2, 1, '#f6cdb4');
  }
  // Monitör: LumaNote odak sayacı
  T.kutu(217, 101, 4, 3, '#4a4568'); T.kutu(212, 103, 14, 1, '#4a4568');
  T.kutu(202, 77, 34, 25, '#3a3560'); T.kutu(202, 77, 34, 1, '#7b75a8');
  T.simdiki = PARLAK;
  T.kutu(204, 79, 30, 21, '#10211f');
  const kalan = Math.round((1 - sayac) * 1500);
  const m = String(Math.floor(kalan / 60)).padStart(2, '0'), sn = String(Math.floor((kalan % 60) / 10) * 10).padStart(2, '0');
  yazi(T, m + ':' + sn, 211, 81, bitti ? '#ffcf70' : '#f3ecd8');
  T.kutu(206, 97, 26, 1, '#2f4a42'); T.kutu(206, 97, Math.round(26 * sayac), 1, '#7cc29a');
  const fb = Math.round(sayac * 6);
  T.kutu(219, 94 - fb, 1, fb + 1, '#7cc29a'); if (fb > 2) { T.kutu(216, 92, 3, 1, '#7cc29a'); T.kutu(220, 91, 3, 1, '#7cc29a'); }
  if (fb > 4) T.kutu(218, 87, 3, 3, '#f4a7c3'); T.kutu(217, 95, 5, 1, '#c97a52');
  [[206, 88, 5], [206, 90, 7], [206, 92, 4], [226, 88, 6], [227, 90, 5], [225, 92, 7]].forEach(([x, y, w], i) => {
    const u = bitti ? w : Math.floor(t * 3 + i * 2) % (w + 1); T.kutu(x, y, u, 1, KITAP[i]);
  });
  T.isik(IC, 214, 94, 30, '#a8e6cf', 0.45);
  // Kupa ve buhar
  T.simdiki = IC;
  T.kutu(226, 99, 5, 5, '#f4a7c3'); T.kutu(231, 100, 2, 3, '#f4a7c3'); T.kutu(226, 99, 5, 1, '#6b4430');
  // Asılı lamba
  T.kutu(187, UST, 1, 5, '#4a3932'); T.kutu(184, 70, 7, 1, '#9d8ad6'); T.kutu(182, 71, 11, 2, '#c9b8ff'); T.kutu(181, 73, 13, 1, '#9d8ad6');
  T.simdiki = PARLAK; T.kutu(185, 74, 5, 1, '#fff3c4');
  T.isik(IC, 187, 80, 78, '#ffc47a', 0.72 * (0.4 + 0.6 * gece));
  // Kirişler
  T.simdiki = IC;
  T.kutu(L - 4, UST - 2, R - L + 8, 4, '#7a5238'); T.kutu(L - 4, UST - 2, R - L + 8, 1, '#c08c64');
  T.simdiki = DIS;
  T.kutu(L - 2, UST + 2, 5, 62, '#8a5c40'); T.kutu(L - 2, UST + 2, 1, 62, '#b98a62');
  T.kutu(R - 3, UST + 2, 5, 62, '#8a5c40'); T.kutu(R + 1, UST + 2, 1, 62, '#6b4430');
  T.kutu(L - 5, 128, R - L + 10, 3, '#a39a92'); T.kutu(L - 5, 131, R - L + 10, 1, '#6f6a68');
  // Çatı iskeleti
  for (let j = 0; j < 33; j++) {
    const w = Math.round((j / 32) * 80);
    T.kutu(187 - w - 2, 32 + j, 5, 2, '#8a5c40'); T.kutu(187 + w - 2, 32 + j, 5, 2, '#8a5c40');
    T.kutu(187 - w - 2, 32 + j, 4, 1, '#c79a72'); T.kutu(187 + w - 1, 32 + j, 4, 1, '#c79a72');
  }
  [147, 227].forEach((x) => T.kutu(x, 50, 1, 14, '#a87550'));
  T.kutu(185, 28, 5, 5, '#8a5c40'); T.kutu(186, 25, 3, 3, '#ffcf70');
  // Neon isim
  T.simdiki = PARLAK;
  const n = S.gunduz > 0.6 ? '#5b43b8' : Math.floor(t * 10) % 83 === 5 ? '#8b7bc0' : '#efe7ff';
  if (S.gunduz <= 0.6) T.kutu(164, 47, 46, 13, '#8f74f0', 0.16);
  yazi(T, 'elif ışıl', 168, 49, n, 2);
  T.isik(DIS, 187, 53, 34, '#b79cff', 0.8 * gece); T.isik(IC, 186, 60, 22, '#b79cff', 0.4 * gece);
  // Işık zinciri
  for (let i = 0; i <= 18; i++) {
    const x = 118 + i * 7.7, sark = Math.round(3 * Math.abs(Math.sin((i / 18) * Math.PI * 3)));
    T.simdiki = IC; T.kutu(x, 68 + sark, 6, 1, '#5a4030');
    T.simdiki = PARLAK;
    const ac = (i + Math.floor(t * 1.5)) % 4 !== 0;
    T.kutu(x + 2, 69 + sark, 2, 2, ac ? ['#ffe08a', '#f4a7c3', '#a9e6c4', '#c9b8ff'][i % 4] : '#8c7a86');
  }
  // Dışarı taşan ışık
  T.isik(DIS, 187, 132, 78, '#ffbf73', 0.5 * gece);
}

export function sahneCiz(t) {
  t = (t + 9) % SURE; // GIF, çiçeğin yarıya geldiği gece yarısından başlasın
  const T = new Tuval(EN, BOY);
  const d = (t / SURE) % 1;
  const S = saat(d);
  // Odak oturumu: akşam başlar (0.84), gece sürer, gün doğarken biter (0.66)
  const sayac = d >= 0.84 ? (d - 0.84) / 0.82 : d < 0.66 ? (d + 0.16) / 0.82 : 1;
  gokyuzu(T, t, d, S);
  bahce(T, t, d, S);

  // Kapibara gökyüzünden geçer
  const kare = Math.round(t * HIZ);
  T.simdiki = S.gunduz > 0.5 ? DIS : PARLAK;
  const kx = ((d + 0.79) % 1) * 460 - 40, ky = 14 + Math.round(4 * Math.sin(d * Math.PI * 2 * 5));
  T.simdiki = PARLAK;
  if (kx > -30 && kx < EN) {
    for (let i = 1; i < 5; i++) if ((kare + i) % 2) T.kutu(kx + 2 - i * 3, ky + 17 + i, 2, 2, ['#ffe08a', '#ff9a3c', '#c99ab8', '#8f83b5'][i - 1], 0.8);
    kapibara(T, kx, ky, kare);
  }
  atari(T, t, S);
  ev(T, t, d, S, sayac);

  // Odak çiçeği ve tarhı
  T.simdiki = DIS;
  T.kutu(83, 137, 20, 6, '#5f3f30'); T.kutu(82, 136, 22, 2, '#a87a55'); T.kutu(84, 137, 18, 1, '#7b5340'); T.kutu(82, 142, 22, 2, '#936747');
  T.simdiki = DIS;
  cicek(T, 92, 137, Math.floor(sayac * 40) / 40, Math.sin(t * 0.314 * 5) * 1.4);
  const kutla = d >= 0.66 && d < 0.84;
  T.isik(DIS, 93, 124, 26, '#ffe2a8', (0.35 + 0.4 * sayac) * (1 - S.gunduz));
  // Tavşan: bitince zıplar
  const zip = kutla ? [0, 3, 6, 7, 6, 3, 0, 0][kare % 8] : 0;
  T.kutu(60, 143, 11, 1, '#3f7a4d');
  T.resim(TAVSAN, 60, 130 - zip, TAVSAN_RENK);
  if (!kutla && kare % 34 < 2) { T.kutu(63, 135, 1, 1, '#e4d9ff'); T.kutu(67, 135, 1, 1, '#e4d9ff'); }
  if (!kutla && kare % 50 > 44) T.kutu(66, 130, 2, 2, '#c3b2ee');
  // Kazanılan jetonlar
  T.simdiki = PARLAK;
  if (kutla) for (let i = 0; i < 4; i++) {
    const q = (kare - Math.round(0.66 * SURE * HIZ) - i * 5);
    if (q < 0 || q > 13) continue;
    const jx = 78 + i * 9, jy = 116 - q;
    T.kutu(jx, jy, 5, 5, '#e9a23b'); T.kutu(jx + 1, jy - 1, 3, 7, '#e9a23b'); T.kutu(jx + 1, jy, 3, 5, '#ffd76a'); T.kutu(jx + 2, jy + 1, 1, 3, '#fff3c4');
  }
  // Düşen sakura yaprakları
  const r = rastgele(31);
  for (let i = 0; i < 11; i++) {
    const kat = 2 + Math.floor(r() * 3), f = r();
    const q = (d * kat + f) % 1;
    const x = 12 + r() * 56 + q * 34 + Math.sin(q * 14 + i) * 3, y = 80 + q * 66;
    T.simdiki = DIS; T.kutu(x, y, 2, 1, i % 2 ? '#ffdbe7' : '#ff9fc0');
  }
  // Ateş böcekleri
  T.simdiki = PARLAK;
  if (S.gunduz < 0.5) for (let i = 0; i < 13; i++) {
    const bx = r() * EN, by = 112 + r() * 48, f = r() * 6.28;
    const a = Math.round(Math.max(0, Math.sin(d * 6.283 * (3 + (i % 3)) + f)) * 3) / 3;
    const x = Math.round(bx + Math.sin(d * 6.283 * 2 + f) * 7), y = Math.round(by + Math.cos(d * 6.283 * 3 + f) * 4);
    if (!a || (x > 108 && x < 266 && y < 130)) continue;
    T.kutu(x - 1, y - 1, 4, 4, '#ffe08a', 0.18 * a); T.kutu(x, y, 2, 2, '#fff0b0', a);
  }
  return T.bitir([S.dis, S.ic]);
}
