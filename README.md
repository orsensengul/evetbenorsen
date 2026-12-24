# evetbenorsen — komutlar

YouTube videolarında paylaşılan komutlar (prompt'lar). GitHub Pages ile yayınlanır.

## Yeni komut ekleme

1. `_komutlar/` klasörüne yeni bir `.md` dosyası ekle (örn. `video-fikri-uretici.md`). Dosya adı adres olur: `/komut/video-fikri-uretici/`
2. Üstüne şu bilgileri yaz:

```
---
title: Komutun adı
ozet: Tek cümlelik açıklama
video: https://www.youtube.com/watch?v=...
tarih: 2026-12-24
---
```

3. Altına açıklamanı yaz, komutun kendisini ```` ```text ```` bloğu içine koy — sitede otomatik "Kopyala" butonu çıkar.
4. Commit + push. Site 1–2 dakikada güncellenir.

> Komut içinde `{{ }}` ya da `{% %}` geçiyorsa bloğu `{% raw %}` … `{% endraw %}` arasına al.
