# Shorts Ofisi

Türkçe, yüzsüz bir tarih Shorts kanalı için 3D "yapay zekâ ofisi". Sekiz çalışan her gün özgün Shorts paketleri hazırlar: trend, senaryo, prompt, paket, doğrulama, kurgu, yayın planı ve skill önerileri.

- **Canlı site:** https://axmedooo.github.io/shorts-ofisi/
- `index.html`: 3D ofis ve panel (Three.js). Son 30 günün verisi sayfaya gömülüdür.
- `gunler/`: günlük paketler (JSON).
- `build.js`: `gunler/` içindeki günleri `index.html`'e gömer (`node build.js`).
- `calistir.cmd`, `yerel-gorev.md`: Docs panosundaki günleri bilgisayara arşivleyen günlük Windows görevi.

Hiçbir şey otomatik olarak YouTube'a yüklenmez; videolar elle gözden geçirilip yayınlanır.
