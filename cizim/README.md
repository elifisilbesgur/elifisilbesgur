# Sahneler nasıl çalışıyor?

```bash
node uret.js          # hepsini yeniden üretir (yaklaşık 10 saniye)
node uret.js sahne    # yalnızca üstteki büyük sahne
```

Node dışında kurulacak bir şey yok.

| Dosya | İşi |
|---|---|
| `motor.js` | Tuval, dikdörtgen, resim ve ışık hesabı |
| `karakterler.js` | Elif, Luma tavşanı, kapibara, kedi, çiçek ve yazılar |
| `sahne.js` | Büyük sahne: gökyüzü, bahçe, ev, atari |
| `kartlar.js` | Proje kartları (staj kartı geniş, 240×68) |
| `gif.js` | Kareleri GIF dosyasına çevirir |

## Mantık

1. `sahneCiz(t)` verilen saniyedeki resmi çizer. Her şey dikdörtgendir: `T.kutu(x, y, en, boy, renk)`.
2. Karakterler harflerle çizilir; her harf bir renktir, nokta boşluktur.
3. Renkler gündüz hâliyle yazılır. Gece, `T.isik(...)` ve ortam rengiyle en sonda hesaplanır.
4. `uret.js` bunu 200 kez çağırır (20 saniye × 10 kare) ve GIF yapar.

## Kolay değişiklikler

- **Saç, ceket, gözlük rengi:** `karakterler.js` → `ELIF_RENK`
- **Tabeladaki yazı:** `sahne.js` → `'elif ışıl'` (yeni harf gerekirse `HARF` listesine ekle)
- **Gökyüzü renkleri ve saatleri:** `sahne.js` → `SAATLER`
- **Yeni proje kartı:** `kartlar.js` içine bir fonksiyon yaz, en alttaki `KARTLAR` listesine ekle
