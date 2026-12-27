// PROJE KARTLARI: her projenin küçük, hareketli sahnesi. 120×68 piksel, 5 saniye.
import { Tuval, DIS, IC, PARLAK, rastgele } from './motor.js';
import { TAVSAN, TAVSAN_RENK, KEDI, KEDI_RENK, kapibara, yazi, cicek, buyukYazi } from './karakterler.js';
import { ILCELER, ALANLAR } from './bursa.js';

export const KART_EN = 120, KART_BOY = 68, KART_SURE = 5, KART_HIZ = 10;
const TAM = Math.PI * 2;
const RENK = ['#c9b8ff', '#7fb2e5', '#ffcf70', '#f4a7c3', '#7cc29a', '#e98b6d', '#a48bd6', '#5d8fd6'];
const yeni = () => new Tuval(KART_EN, KART_BOY);
const d_ = (t) => (t / KART_SURE) % 1;

function yildizlar(T, t, n, yukseklik, tohum) {
  const r = rastgele(tohum);
  for (let i = 0; i < n; i++) {
    const x = Math.floor(r() * KART_EN), y = Math.floor(r() * yukseklik), f = r() * TAM;
    T.kutu(x, y, 1, 1, '#efeaff', [0.35, 0.7, 1][Math.round(1 + Math.sin(d_(t) * TAM * 2 + f))]);
  }
}

// LumaNote: sayaç indikçe çiçek büyür
function lumanote(t) {
  const T = yeni(), d = d_(t), b = Math.min(1, d / 0.7), kutla = d >= 0.7, kare = Math.round(t * KART_HIZ);
  T.simdiki = PARLAK;
  ['#0f1838', '#162149', '#1f2c5a'].forEach((c, i) => T.kutu(0, i * 18, 120, 30, c));
  yildizlar(T, t, 26, 40, 5);
  T.daire(102, 13, 11, 11, '#cfc6ff', 0.12); T.daire(102, 13, 7, 7, '#f8f0d2'); T.kutu(99, 10, 3, 2, '#e2d6aa'); T.kutu(103, 14, 3, 2, '#e2d6aa');
  T.simdiki = DIS;
  for (let x = 0; x < 120; x++) { const h = Math.round(12 + 4 * Math.sin(x * 0.08) + 2 * Math.sin(x * 0.3)); T.kutu(x, 50 - h, 1, h, '#4f8076'); }
  // Kulübe
  for (let j = 0; j < 9; j++) T.kutu(80 - j * 1.4, 26 + j, 14 + j * 2.8, 1, j % 2 ? '#a8577d' : '#bd6c91');
  T.kutu(72, 35, 30, 16, '#9a6a48'); for (let y = 38; y < 51; y += 4) T.kutu(72, y, 30, 1, '#7a5238');
  T.simdiki = PARLAK; T.kutu(76, 39, 6, 6, '#ffd98a'); T.kutu(92, 39, 6, 6, '#ffd98a'); T.simdiki = DIS;
  T.kutu(78.5, 39, 1, 6, '#7a5238'); T.kutu(94.5, 39, 1, 6, '#7a5238'); T.kutu(84, 41, 6, 10, '#5c3a2b');
  T.kutu(0, 50, 120, 18, '#5f9a63'); T.kutu(0, 50, 120, 1, '#8ac47f'); T.kutu(0, 61, 120, 7, '#4e8557');
  T.kutu(39, 56, 20, 5, '#6e4a37'); T.kutu(38, 55, 22, 1, '#b98a62');
  cicek(T, 48, 56, b, Math.sin(d * TAM * 2) * 1.4);
  const zip = kutla ? [0, 3, 6, 7, 6, 3][kare % 6] : 0;
  T.kutu(16, 63, 11, 1, '#3f7a4d'); T.resim(TAVSAN, 15, 50 - zip, TAVSAN_RENK);
  T.simdiki = PARLAK;
  const sn = Math.round((1 - b) * 25);
  T.kutu(4, 4, 27, 11, '#10211f'); yazi(T, String(sn).padStart(2, '0') + ':00', 8, 7, kutla ? '#ffcf70' : '#f3ecd8');
  const r = rastgele(8);
  for (let i = 0; i < 6; i++) { const f = r() * TAM, x = r() * 116, y = 40 + r() * 24; if (Math.sin(d * TAM * 2 + f) > 0.1) T.kutu(x + 2 * Math.sin(d * TAM + f), y, 2, 2, '#ffe9a8'); }
  T.isik(DIS, 48, 42, 34, '#ffd9a0', 0.45); T.isik(DIS, 87, 48, 26, '#ffbf73', 0.5);
  return T.bitir([[0.62, 0.64, 0.82], [1, 1, 1]]);
}

// LumaRaf: raf kitapla dolar, kedi uyur
function lumaraf(t) {
  const T = yeni(), d = d_(t);
  T.simdiki = IC;
  T.kutu(0, 0, 120, 68, '#8a5540'); for (let x = 0; x < 120; x += 7) T.kutu(x, 0, 1, 56, '#74452f');
  T.kutu(0, 56, 120, 12, '#7a4a34'); T.kutu(0, 56, 120, 1, '#b0714e');
  T.kutu(70, 6, 42, 30, '#5c3a2b'); T.simdiki = PARLAK; T.kutu(72, 8, 38, 26, '#141c42');
  const r = rastgele(4);
  for (let i = 0; i < 6; i++) { const h = 7 + r() * 12; T.kutu(72 + i * 6.4, 34 - h, 6, h, '#0c1230'); for (let k = 0; k < 4; k++) T.kutu(73 + i * 6.4 + Math.floor(r() * 4), 34 - h + 2 + r() * (h - 3), 1, 1, '#ffcf70'); }
  for (let i = 0; i < 16; i++) { const y = (r() + d * (3 + (i % 3))) % 1; T.kutu(73 + r() * 36, 8 + y * 23, 1, 3, '#7f95dd', 0.7); }
  T.simdiki = IC; T.kutu(90, 6, 2, 28, '#5c3a2b'); T.kutu(67, 35, 48, 2, '#c98f64');
  T.kutu(6, 5, 52, 57, '#6b4632'); T.kutu(8, 7, 48, 53, '#3a2428'); T.kutu(6, 5, 52, 1, '#c08c64');
  const k = [], r2 = rastgele(23);
  for (let raf = 0; raf < 3; raf++) for (let x = 9; ;) { const w = 3 + Math.floor(r2() * 3), h = 9 + Math.floor(r2() * 5); if (x + w > 56) break; k.push([x, 23 + raf * 18, w, h, RENK[Math.floor(r2() * 8)]]); x += w; }
  k.forEach(([x, y, w, h, c], i) => {
    const sira = i - (k.length - 12), q = d * 16 - sira;
    if (sira >= 0 && q < 0) return;
    const dus = sira >= 0 && q < 1 ? 3 : 0;
    T.kutu(x, y - h - dus, w, h, c); T.kutu(x + w - 1, y - h - dus, 1, h, '#2a1a24', 0.25); T.kutu(x, y - h + 2 - dus, w, 1, '#fff6e0', 0.5);
  });
  for (let i = 0; i < 3; i++) T.kutu(7, 23 + i * 18, 50, 2, '#a87550');
  T.kutu(66, 42, 48, 13, '#d0704a'); T.kutu(66, 42, 48, 1, '#ea9068'); T.kutu(63, 46, 6, 16, '#b95d3b'); T.kutu(111, 46, 6, 16, '#b95d3b'); T.kutu(67, 54, 46, 7, '#c4663f'); T.kutu(90, 43, 1, 17, '#a5512f');
  T.resim(KEDI, 72, 47 + (Math.sin(d * TAM * 2) > 0 ? 1 : 0), KEDI_RENK);
  const z = Math.floor(d * 10) % 5; T.simdiki = PARLAK; if (z < 4) T.resim(['###', '.#.', '###'], 70 - z, 43 - z * 2, { '#': '#e9e1ff' });
  T.isik(IC, 62, 10, 74, '#ffc47a', 0.62);
  return T.bitir([[1, 1, 1], [0.6, 0.55, 0.66]]);
}

// Kapibara Uçuşu: oyunun kendisi
function kapibaraUcusu(t) {
  const T = yeni(), d = d_(t), kare = Math.round(t * KART_HIZ);
  T.simdiki = PARLAK;
  ['#86cdea', '#a3daef', '#c0e6f4', '#dcf2f8'].forEach((c, i) => T.kutu(0, i * 15, 120, 20, c));
  [[10, 8, 22], [80, 16, 18]].forEach(([x0, y, w]) => { const x = ((x0 - d * 150 + 300) % 150) - 28; T.kutu(x, y, w, 3, '#ffffff'); T.kutu(x + 4, y - 2, w - 9, 2, '#ffffff'); });
  T.kutu(0, 60, 120, 8, '#3fa4d4'); T.kutu(0, 60, 120, 1, '#e6f8fc'); for (let x = -10; x < 120; x += 10) T.kutu(x + 10 - ((d * 300) % 10), 63, 5, 1, '#7fd0ec');
  const bosluk = [14, 24, 19];
  const X = (i) => ((i * 60 - d * 180 + 360) % 180) - 14;
  for (let i = 0; i < 3; i++) {
    const x = X(i), g = bosluk[i];
    for (const [y, h] of [[0, g - 9], [g + 29, 68]]) {
      T.kutu(x, y, 9, h, '#2e5527'); T.kutu(x + 1, y, 7, h, '#6fae3e'); T.kutu(x + 2, y, 2, h, '#a9db6c'); T.kutu(x + 6, y, 2, h, '#4d8a33');
      for (let q = y + 5; q < Math.min(68, y + h); q += 9) T.kutu(x, q, 9, 1, '#2e5527');
    }
    const ox = x + 31; if (ox > 46 && ox < 125) { T.daire(ox + 3, 30, 3, 3, '#c2551a'); T.daire(ox + 3, 30, 2, 2, '#ff9a3c'); T.kutu(ox + 2, 28, 1, 1, '#ffc27a'); T.kutu(ox + 3, 26, 2, 1, '#5aa36d'); }
  }
  // Boşluğun ortasını yumuşakça takip et
  let ust = 0, agir = 0;
  for (let i = 0; i < 3; i++) { const u = Math.abs(X(i) - 30); const a = 1 / (4 + Math.min(u, 180 - u)) ** 2; ust += bosluk[i] * a; agir += a; }
  kapibara(T, 24, ust / agir + 5 + Math.sin(d * TAM * 3), kare);
  return T.bitir([[1, 1, 1], [1, 1, 1]]);
}

// SoniCore: sesi tanı, ışığa çevir
function sonicore(t) {
  const T = yeni(), d = d_(t) * 3, tur = Math.floor(d), q = d % 1;
  const c = ['#5aa9ff', '#ffd257', '#ff5d5d'][tur];
  const dinle = q < 0.3, acik = !dinle && (tur < 2 || Math.floor(q * 6) % 2 === 0);
  T.simdiki = IC;
  T.kutu(0, 0, 120, 68, '#4a4f86'); for (let x = 0; x < 120; x += 16) T.kutu(x, 0, 8, 68, '#464b80');
  T.kutu(0, 54, 120, 14, '#94694b'); T.kutu(0, 54, 120, 1, '#d2a57d'); T.kutu(0, 60, 120, 1, '#7a5238');
  // Cihaz
  const tit = acik ? Math.round(Math.sin(q * 60)) : 0;
  T.kutu(45 + tit, 21, 32, 33, '#e9e4f6'); T.kutu(44 + tit, 23, 34, 29, '#e9e4f6'); T.kutu(44 + tit, 48, 34, 4, '#b9b1d3'); T.kutu(45 + tit, 52, 32, 2, '#a097c0');
  T.simdiki = PARLAK;
  T.daire(61 + tit, 35, 12, 12, acik ? c : '#59608a'); T.daire(61 + tit, 35, 9, 9, '#1d2246');
  for (let i = 0; i < 7; i++) { const h = dinle ? 2 + Math.round(5 * Math.abs(Math.sin(q * 30 + i * 1.7))) : 2; T.kutu(55 + i * 2 + tit, 35 - h / 2, 1, h, dinle ? '#c9b8ff' : c); }
  if (dinle) {
    // Ses dalgası soldan gelir
    for (let i = 0; i < 3; i++) { const x = 6 + ((q * 90 + i * 12) % 36), h = 5 + i * 3; T.kutu(x, 35 - h / 2, 2, h, '#c9b8ff'); }
  } else if (acik) {
    for (let i = 0; i < 3; i++) { const g = 20 + ((q * 60 + i * 10) % 30), h = 8 + (g - 20) * 0.7; T.kutu(61 - g, 35 - h / 2, 1, h, c); T.kutu(61 + g, 35 - h / 2, 1, h, c); }
    T.isik(IC, 61, 35, 62, c, 0.95);
  }
  // Üç simge: zil, bebek, alarm
  const sim = [['..#..', '.###.', '.###.', '#####', '..#..'], ['.###.', '#.#.#', '#####', '#.#.#', '.###.'], ['..#..', '.#.#.', '.#.#.', '#...#', '#####']];
  sim.forEach((s, i) => T.resim(s, 45 + i * 13, 5, { '#': i === tur && !dinle ? ['#5aa9ff', '#ffd257', '#ff5d5d'][i] : '#747bb5' }));
  return T.bitir([[1, 1, 1], [0.62, 0.6, 0.78]]);
}

// BAÜN Game Jam: atari salonu
function gamejam(t) {
  const T = yeni(), d = d_(t), k = Math.round(t * KART_HIZ);
  T.simdiki = IC;
  T.kutu(0, 0, 120, 68, '#4b3f8a'); for (let y = 4; y < 54; y += 8) for (let x = (y % 16) - 6; x < 120; x += 16) T.kutu(x, y, 9, 1, '#5a4d9e');
  T.kutu(0, 54, 120, 14, '#3a3268'); for (let x = 0; x < 120; x += 12) T.kutu(x, 54, 6, 7, '#453c7c');
  T.simdiki = PARLAK;
  for (let i = 0; i < 9; i++) { const x = 4 + i * 13; T.kutu(x, 0, 12, 1, '#e4d9ff'); for (let j = 0; j < 5; j++) T.kutu(x + 1 + j + Math.round(Math.sin(d * TAM * 2 + i) * (j > 2 ? 1 : 0)), 1 + j, 10 - j * 2, 1, RENK[i % 5]); }
  const oyun = [
    (x, y) => { T.kutu(x, y + 13, 18, 2, '#7cc29a'); const e = 17 - ((k * 1.6) % 20); if (e > 0 && e < 16) T.kutu(x + e, y + 11, 2, 2, '#f4a7c3'); const z = [0, 3, 5, 6, 5, 3, 0, 0, 0, 0][(k + 2) % 10]; T.kutu(x + 4, y + 10 - z, 3, 3, '#ffcf70'); },
    (x, y) => { for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) T.kutu(x + 2 + i * 5 + (Math.floor(k / 5) % 2), y + 2 + j * 4, 3, 2, RENK[j + 3]); T.kutu(x + 3 + Math.round(5 + 5 * Math.sin(d * TAM * 2)), y + 12, 4, 2, '#e4d9ff'); T.kutu(x + 5 + Math.round(5 + 5 * Math.sin(d * TAM * 2)), y + 10 - ((k * 2) % 8), 1, 2, '#ffcf70'); },
    (x, y) => { [[2, 11, 3], [2, 8, 3], [5, 11, 3], [8, 11, 6], [14, 8, 3], [14, 11, 3]].forEach(([a, b], i) => T.kutu(x + a, y + b, 3, 3, RENK[i])); T.kutu(x + 8, y + 1 + (Math.floor(k / 2) % 5) * 2, 3, 3, '#ffcf70'); T.kutu(x + 11, y + 1 + (Math.floor(k / 2) % 5) * 2, 3, 3, '#e9a23b'); },
  ];
  [['#6a55d0', '#8b78e6', '#4c3aa6'], ['#d65f8c', '#f08fb4', '#a5426b'], ['#3f8fa8', '#6cc0d6', '#2c6a80']].forEach(([a, b, c], i) => {
    const x = 10 + i * 35, y = 12;
    T.simdiki = IC; T.kutu(x + 2, 60, 28, 2, '#2a2450');
    T.kutu(x, y, 30, 48, a); T.kutu(x, y, 3, 48, b); T.kutu(x + 27, y, 3, 48, c); T.kutu(x + 1, y + 28, 28, 6, '#2c2750'); T.kutu(x + 9, y + 38, 12, 6, c); T.kutu(x + 11, y + 40, 2, 2, '#ffcf70'); T.kutu(x + 17, y + 40, 2, 2, '#ffcf70');
    T.simdiki = PARLAK; T.kutu(x + 3, y + 2, 24, 5, '#ffcf70'); [6, 12, 18].forEach((q) => T.kutu(x + q, y + 3, 4, 3, Math.floor(k / 4 + q / 6) % 3 ? '#c9803a' : '#d6455d'));
    T.kutu(x + 5, y + 10, 20, 17, '#141733'); oyun[i](x + 6, y + 11);
    T.kutu(x + 8 + (Math.floor(k / 3 + i) % 2), y + 27, 2, 3, '#d6455d'); T.kutu(x + 8, y + 30, 1, 1, '#b9b1d3'); T.kutu(x + 17, y + 30, 2, 2, '#7cc29a'); T.kutu(x + 21, y + 30, 2, 2, '#7fb2e5');
    T.isik(IC, x + 15, y + 18, 34, ['#ffd9a0', '#ff9ad0', '#a0f0ff'][i], 0.5);
  });
  return T.bitir([[1, 1, 1], [0.66, 0.62, 0.8]]);
}

// Bursa Hazırlık Atlası: gerçek ilçe sınırları ve toplanma alanları
function bursa(t) {
  const T = yeni(), d = d_(t);
  T.simdiki = PARLAK;
  T.kutu(0, 0, 120, 68, '#1f3a5c'); for (let y = 4; y < 68; y += 8) for (let x = (y * 3) % 14; x < 120; x += 14) T.kutu(x + (Math.floor(d * 10) % 2), y, 4, 1, '#2b4c73');
  const ox = 21, oy = 5, R = ['#f6eed6', '#ecdfc0', '#e6d9f7', '#d5e6cf', '#f7ddcd', '#d3e2f2'];
  ILCELER.forEach((s, y) => { for (let x = 0; x < s.length; x++) if (s[x] !== '.') T.kutu(ox + x + 1, oy + y + 2, 1, 1, '#132640'); });
  ILCELER.forEach((s, y) => {
    for (let x = 0; x < s.length; x++) {
      const h = s[x]; if (h === '.') continue;
      const sag = s[x + 1], alt = (ILCELER[y + 1] || '')[x];
      const sinir = (sag && sag !== '.' && sag !== h) || (alt && alt !== '.' && alt !== h);
      T.kutu(ox + x, oy + y, 1, 1, sinir ? '#9a93a8' : R[(h.charCodeAt(0) * 5) % 6]);
    }
  });
  ALANLAR.forEach(([x, y]) => T.kutu(ox + x, oy + y, 1, 1, '#d6455d', 0.8));
  // Seçilen noktadan yayılan halka ve iğne
  const yer = [[41, 23], [12, 22], [59, 29], [38, 38]][Math.floor(d * 4)], q = (d * 4) % 1;
  const a = Math.round(q * 9) + 2, px = ox + yer[0], py = oy + yer[1];
  for (let i = 0; i < 40; i++) T.kutu(px + Math.cos((i / 40) * TAM) * a, py + Math.sin((i / 40) * TAM) * a * 0.75, 1, 1, '#d6455d', 1 - q * 0.8);
  const du = q < 0.15 ? -6 : q < 0.25 ? -2 : 0;
  T.resim(['.rrrrr.', 'rrRRRrr', 'rRwwwRr', 'rRwwwRr', 'rrRRRrr', '.rrrrr.', '..rrr..', '...r...', '...r...'], px - 3, py - 9 + du, { r: '#b52e47', R: '#ef5a72', w: '#ffffff' });
  return T.bitir([[1, 1, 1], [1, 1, 1]]);
}

export const KARTLAR = { lumanote, lumaraf, kapibara: kapibaraUcusu, sonicore, gamejam, bursa };

// STAJ YÖNETİM SİSTEMİ: geniş, öne çıkan kart. Form dolar, 25 kural işaretlenir, ONAY mührü basılır.
export const GENIS_EN = 240;
function staj(t) {
  const T = new Tuval(GENIS_EN, KART_BOY), d = (t / 6) % 1, k = Math.round(t * KART_HIZ);
  const ara = (a, b) => Math.min(1, Math.max(0, (d - a) / (b - a)));
  T.simdiki = PARLAK;
  ['#24166a', '#2c1b7c', '#35208e', '#3f26a0'].forEach((c, i) => T.kutu(0, i * 17, GENIS_EN, 18, c));
  // Arka plandaki bina çizgileri ve nabız atan noktalar (uygulamanın giriş ekranındaki gibi)
  for (let i = 0; i < 70; i++) { T.kutu(150 + i, 40 - i * 0.5, 1, 1, '#5b45c9'); T.kutu(150 + i, 40 + i * 0.25, 1, 1, '#5b45c9'); }
  for (let x = 160; x < 216; x += 9) T.kutu(x, 36 - (x - 150) * 0.5 + 6, 1, 40, '#4a36b5');
  [[22, 10], [146, 8], [228, 20], [138, 58], [60, 62]].forEach(([x, y], i) => {
    const p = Math.sin(d * TAM * 2 + i * 1.7) > 0.3;
    T.kutu(x, y, 2, 2, ['#c9b8ff', '#ffcf70', '#8fe0ff', '#f4a7c3', '#c9b8ff'][i]); if (p) T.kutu(x - 1, y - 1, 4, 4, '#c9b8ff', 0.25);
  });

  // Takvim: staj günleri sayılır (20 iş günü)
  T.kutu(14, 15, 34, 36, '#1b1250', 0.35);
  T.kutu(12, 12, 34, 36, '#ffffff'); T.kutu(12, 12, 34, 10, '#6d4cf0'); T.kutu(12, 21, 34, 1, '#4b31c9');
  T.kutu(18, 9, 2, 6, '#f4a7c3'); T.kutu(38, 9, 2, 6, '#f4a7c3');
  buyukYazi(T, 'TEMMUZ', 15, 15, '#ffffff');
  const gun = Math.max(1, Math.min(20, Math.ceil(ara(0.08, 0.62) * 20)));
  yazi(T, String(gun).padStart(2, '0'), 23, 28, '#2a1a6e');
  for (let i = 0; i < 20; i++) T.kutu(15 + (i % 10) * 3, 38 + Math.floor(i / 10) * 4, 2, 2, i < gun ? '#7cc29a' : '#ded6fb');

  // Form kâğıdı
  const kay = Math.round((1 - ara(0, 0.1)) * 70 + ara(0.92, 1) * 70);
  const fx = 66, fy = 5 + kay;
  T.kutu(fx + 3, fy + 3, 56, 62, '#1b1250', 0.35);
  T.kutu(fx, fy, 56, 62, '#fbfaff'); T.kutu(fx, fy, 56, 1, '#ffffff');
  buyukYazi(T, 'EK-1', fx + 4, fy + 4, '#5b3df5'); T.kutu(fx + 4, fy + 11, 48, 1, '#d9d2fb');
  // Alanlar yazılarak dolar
  [[40], [30], [36], [24]].forEach(([w], i) => {
    const y = fy + 15 + i * 6;
    T.kutu(fx + 4, y, 8, 1, '#b7acdf'); T.kutu(fx + 14, y + 2, 38, 1, '#ece8fb');
    const dolu = Math.round(ara(0.1 + i * 0.06, 0.16 + i * 0.06) * (w - 8));
    T.kutu(fx + 14, y, dolu, 2, '#3a2a86');
  });
  // 25 kural: kutular sırayla yeşil işaret alır
  const isaretli = Math.floor(ara(0.36, 0.62) * 25);
  for (let i = 0; i < 25; i++) {
    const x = fx + 5 + (i % 5) * 9, y = fy + 40 + Math.floor(i / 5) * 4;
    T.kutu(x, y, 3, 3, i < isaretli ? '#3fbf7f' : '#e4def9');
    if (i === isaretli && d < 0.62) T.kutu(x - 1, y - 1, 5, 5, '#ffcf70', 0.6);
  }
  // Mühür
  const in_ = ara(0.62, 0.7), vurdu = d >= 0.7 && d < 0.92;
  if (vurdu) {
    const sx = fx + 14, sy = fy + 25;
    T.kutu(sx, sy, 29, 11, '#e0407a'); T.kutu(sx + 1, sy + 1, 27, 9, '#fbfaff'); T.kutu(sx + 2, sy + 2, 25, 7, '#e0407a');
    buyukYazi(T, 'ONAY', sx + 5, sy + 3, '#fbfaff');
  }
  if (d >= 0.6 && d < 0.78) {
    const my = Math.round(-30 + in_ * 50 - (d > 0.7 ? (d - 0.7) * 300 : 0)) + fy;
    const mx = fx + 18;
    T.kutu(mx + 7, my - 12, 7, 10, '#7a5238'); T.kutu(mx + 5, my - 14, 11, 3, '#a87550');
    T.kutu(mx, my - 2, 21, 4, '#5b3df5'); T.kutu(mx + 1, my + 2, 19, 2, '#e0407a');
  }
  if (d >= 0.7 && d < 0.76) for (let i = 0; i < 6; i++) { const a = (i / 6) * TAM; T.kutu(fx + 28 + Math.cos(a) * 22, fy + 30 + Math.sin(a) * 14, 2, 2, '#ffcf70'); }

  // Çanta ve uçuşan kartlar
  const zip = Math.round(Math.sin(d * TAM * 2) * 2);
  T.kutu(160, 52, 34, 3, '#1b1250', 0.35);
  T.kutu(171, 22 + zip, 12, 3, '#4b31c9'); T.kutu(171, 22 + zip, 12, 1, '#7b5cff'); T.kutu(173, 24 + zip, 8, 2, '#2c1b7c');
  T.kutu(160, 26 + zip, 34, 22, '#6d4cf0'); T.kutu(160, 26 + zip, 34, 3, '#8f74ff'); T.kutu(160, 36 + zip, 34, 1, '#4b31c9'); T.kutu(174, 34 + zip, 6, 4, '#ff9a3c');
  [[150, 18, '#f4a7c3', 0], [198, 14, '#3fbfb0', 1], [202, 42, '#5aa9ff', 2]].forEach(([x, y, c, i]) => {
    const s = Math.round(Math.sin(d * TAM * 2 + i * 2) * 2);
    T.kutu(x, y + s, 10, 8, c); T.kutu(x + 2, y + 2 + s, 6, 1, '#ffffff'); T.kutu(x + 2, y + 4 + s, 4, 1, '#ffffff');
  });
  buyukYazi(T, '20', 205, 44 + Math.round(Math.sin(d * TAM * 2 + 4) * 2), '#ffffff');

  // Zil: onaydan sonra çalar
  const cal = d >= 0.72 && d < 0.92;
  const sal = cal ? [0, 1, 0, -1][k % 4] : 0;
  T.resim(['..#..', '.###.', '.###.', '.###.', '#####', '..#..'], 222 + sal, 6, { '#': cal ? '#ffcf70' : '#8f7fd0' });
  if (cal) { T.kutu(226 + sal, 4, 4, 4, '#e0407a'); T.kutu(227 + sal, 5, 2, 2, '#ffffff'); }
  return T.bitir([[1, 1, 1], [1, 1, 1]]);
}
KARTLAR.staj = staj;
