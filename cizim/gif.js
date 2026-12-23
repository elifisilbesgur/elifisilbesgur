// Karelerden GIF dosyası yazar. Yalnızca değişen pikselleri kaydeder, dosya küçük kalır.

function lzw(bit, veri) {
  const cikti = [];
  let tampon = 0, dolu = 0;
  const yaz = (kod, n) => {
    tampon |= kod << dolu; dolu += n;
    while (dolu >= 8) { cikti.push(tampon & 255); tampon >>>= 8; dolu -= 8; }
  };
  const temizle = 1 << bit, son = temizle + 1;
  let sozluk = new Map(), sonraki = son + 1, n = bit + 1;
  yaz(temizle, n);
  let on = veri[0];
  for (let i = 1; i < veri.length; i++) {
    const anahtar = (on << 8) | veri[i];
    const kod = sozluk.get(anahtar);
    if (kod !== undefined) { on = kod; continue; }
    yaz(on, n);
    if (sonraki < 4096) {
      sozluk.set(anahtar, sonraki);
      if (sonraki === 1 << n) n++;
      sonraki++;
    } else {
      yaz(temizle, n);
      sozluk = new Map(); sonraki = son + 1; n = bit + 1;
    }
    on = veri[i];
  }
  yaz(on, n); yaz(son, n);
  if (dolu) cikti.push(tampon & 255);
  return cikti;
}

export function gifYap(kareler, en, boy, kat, gecikme) {
  const b = [];
  const u16 = (v) => b.push(v & 255, v >> 8);
  b.push(...Buffer.from('GIF89a')); u16(en * kat); u16(boy * kat); b.push(0x70, 0, 0);
  b.push(0x21, 0xff, 11, ...Buffer.from('NETSCAPE2.0'), 3, 1, 0, 0, 0);
  let once = null;
  let enCokRenk = 0;
  for (const k of kareler) {
    const K = (i) => (k[i * 3] << 16) | (k[i * 3 + 1] << 8) | k[i * 3 + 2];
    // Değişen bölgeyi bul
    let x0 = en, y0 = boy, x1 = -1, y1 = -1;
    const farkli = new Uint8Array(en * boy);
    const sayim = new Map();
    for (let i = 0; i < en * boy; i++) {
      const n = i * 3;
      if (once && once[n] === k[n] && once[n + 1] === k[n + 1] && once[n + 2] === k[n + 2]) continue;
      farkli[i] = 1;
      const x = i % en, y = (i / en) | 0;
      if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y;
      sayim.set(K(i), (sayim.get(K(i)) || 0) + 1);
    }
    if (x1 < 0) { x0 = y0 = x1 = y1 = 0; }
    enCokRenk = Math.max(enCokRenk, sayim.size);
    // Palet: en çok kullanılan 255 renk; kalanlar en yakın renge gider (0 = saydam)
    const palet = [...sayim].sort((p, q) => q[1] - p[1]).map((p) => p[0]);
    const secili = palet.slice(0, 255);
    const no = new Map(secili.map((c, i) => [c, i + 1]));
    for (const c of palet.slice(255)) {
      let en1 = 1e9, s = 1;
      secili.forEach((d, i) => {
        const f = ((c >> 16) - (d >> 16)) ** 2 + (((c >> 8) & 255) - ((d >> 8) & 255)) ** 2 + ((c & 255) - (d & 255)) ** 2;
        if (f < en1) { en1 = f; s = i + 1; }
      });
      no.set(c, s);
    }
    let bit = 2;
    while (1 << bit < secili.length + 1) bit++;
    const w = x1 - x0 + 1, h = y1 - y0 + 1;
    b.push(0x21, 0xf9, 4, 0x05); u16(gecikme); b.push(0, 0);
    b.push(0x2c); u16(x0 * kat); u16(y0 * kat); u16(w * kat); u16(h * kat); b.push(0x80 | (bit - 1));
    for (let i = 0; i < 1 << bit; i++) {
      const c = i > 0 && i <= secili.length ? secili[i - 1] : 0;
      b.push(c >> 16, (c >> 8) & 255, c & 255);
    }
    const buyuk = new Uint8Array(w * kat * h * kat);
    for (let y = 0; y < h * kat; y++) {
      for (let x = 0; x < w * kat; x++) {
        const i = (y0 + ((y / kat) | 0)) * en + x0 + ((x / kat) | 0);
        if (farkli[i]) buyuk[y * w * kat + x] = no.get(K(i));
      }
    }
    b.push(bit);
    const v = lzw(bit, buyuk);
    for (let i = 0; i < v.length; i += 255) {
      const p = v.slice(i, i + 255);
      b.push(p.length); for (const z of p) b.push(z);
    }
    b.push(0);
    once = k;
  }
  b.push(0x3b);
  return { dosya: Buffer.from(b), enCokRenk };
}
