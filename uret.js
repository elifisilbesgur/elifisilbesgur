// Çalıştır: node uret.js          → bütün GIF'leri assets/ klasörüne yazar
//           node uret.js sahne    → yalnızca ana sahneyi yazar
import { writeFileSync, mkdirSync } from 'node:fs';
import { gifYap } from './cizim/gif.js';
import { sahneCiz, EN, BOY, SURE, HIZ } from './cizim/sahne.js';
import { KARTLAR, KART_EN, KART_BOY, KART_SURE, KART_HIZ, GENIS_EN } from './cizim/kartlar.js';

const istek = process.argv[2];
mkdirSync('assets', { recursive: true });

function yaz(ad, ciz, en, boy, sure, hiz, kat) {
  if (istek && istek !== ad) return;
  const kareler = Array.from({ length: Math.round(sure * hiz) }, (_, i) => ciz(i / hiz));
  const { dosya, enCokRenk } = gifYap(kareler, en, boy, kat, Math.round(100 / hiz));
  writeFileSync(`assets/${ad}.gif`, dosya);
  console.log(`assets/${ad}.gif  ${en * kat}×${boy * kat}  ${kareler.length} kare  ${(dosya.length / 1e6).toFixed(2)} MB  (en çok ${enCokRenk} renk)`);
}

yaz('sahne', sahneCiz, EN, BOY, SURE, HIZ, 4);
for (const [ad, ciz] of Object.entries(KARTLAR)) {
  const genis = ad === 'staj';
  yaz(ad, ciz, genis ? GENIS_EN : KART_EN, KART_BOY, genis ? 6 : KART_SURE, KART_HIZ, 4);
}
