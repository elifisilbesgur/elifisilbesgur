// Küçük piksel motoru. Hiçbir pakete ihtiyaç duymaz.
// Fikir: önce her şeyi gündüz renkleriyle çiz, en sonda ışığı hesapla.

export const DIS = 0;    // dışarıdaki şeyler (gece kararır, ay ışığı alır)
export const IC = 1;     // evin içi (lambalardan ışık alır)
export const PARLAK = 2; // kendi ışığı olan şeyler (ekran, neon, yıldız): hiç kararmaz

export const hex = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
export const karistir = (a, b, k) => a.map((v, i) => v + (b[i] - v) * k);
export const sinirla = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));

// Hep aynı sırayı veren rastgele sayı üretici: yıldızlar her karede yer değiştirmesin diye
export function rastgele(tohum) {
  let s = tohum >>> 0;
  return () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296;
}

const onbellek = new Map();
const renk = (c) => {
  if (Array.isArray(c)) return c;
  if (!onbellek.has(c)) onbellek.set(c, hex(c));
  return onbellek.get(c);
};

export class Tuval {
  constructor(en, boy) {
    this.en = en;
    this.boy = boy;
    this.px = new Float32Array(en * boy * 3);
    this.katman = new Uint8Array(en * boy);
    this.simdiki = DIS;
    this.isiklar = [];
  }

  // Dikdörtgen: bütün çizimin temeli. a = opaklık (cam gibi yarı saydam şeyler için)
  kutu(x, y, w, h, c, a = 1) {
    const [r, g, b] = renk(c);
    x = Math.round(x); y = Math.round(y);
    for (let j = Math.max(0, y); j < Math.min(this.boy, y + h); j++) {
      for (let i = Math.max(0, x); i < Math.min(this.en, x + w); i++) {
        const k = j * this.en + i;
        const n = k * 3;
        this.px[n] += (r - this.px[n]) * a;
        this.px[n + 1] += (g - this.px[n + 1]) * a;
        this.px[n + 2] += (b - this.px[n + 2]) * a;
        if (a === 1) this.katman[k] = this.simdiki;
      }
    }
  }

  // Harflerle çizilmiş resim: her harf bir renk, nokta boşluk
  resim(satirlar, x, y, renkler, ters = false) {
    satirlar.forEach((s, j) => {
      for (let i = 0; i < s.length; i++) {
        const c = renkler[s[i]];
        if (c) this.kutu(x + (ters ? s.length - 1 - i : i), y + j, 1, 1, c);
      }
    });
  }

  // Daire (elips)
  daire(cx, cy, rx, ry, c, a = 1) {
    for (let j = -Math.ceil(ry); j <= ry; j++) {
      const w = Math.round(rx * Math.sqrt(Math.max(0, 1 - (j * j) / (ry * ry))));
      if (w > 0) this.kutu(cx - w, cy + j, w * 2, 1, c, a);
    }
  }

  isik(katman, x, y, yaricap, c, guc) {
    this.isiklar.push({ katman, x, y, r: yaricap, c: hex(c).map((v) => (v / 255) * guc) });
  }

  // Işığı uygula. ortam = [dışarının rengi, içerinin rengi]
  bitir(ortam) {
    const cikti = new Uint8Array(this.en * this.boy * 3);
    for (let j = 0; j < this.boy; j++) {
      for (let i = 0; i < this.en; i++) {
        const k = j * this.en + i;
        const m = this.katman[k];
        let t = [1, 1, 1];
        if (m !== PARLAK) {
          t = [...ortam[m]];
          for (const l of this.isiklar) {
            if (l.katman !== m) continue;
            const d = 1 - Math.hypot(i - l.x, j - l.y) / l.r;
            if (d <= 0) continue;
            const kademe = Math.ceil(d * 5) / 5; // basamaklı ışık = piksel görünüm
            for (let q = 0; q < 3; q++) t[q] += l.c[q] * kademe;
          }
        }
        for (let q = 0; q < 3; q++) cikti[k * 3 + q] = Math.min(255, Math.round((this.px[k * 3 + q] * t[q]) / 8) * 8);
      }
    }
    return cikti;
  }
}
