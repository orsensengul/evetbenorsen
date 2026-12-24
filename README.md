# evetbenorsen — video dosyaları

YouTube videolarında paylaşılan komutlar ve dosyalar, video video. GitHub Pages ile yayınlanır:
https://orsensengul.github.io/evetbenorsen/

## Yeni video ekleme

Her video için bir **kısa ad** seç, örn. `claude-ile-otomasyon`. Bu ad iki yerde aynı olmalı:

1. **Video sayfası:** `_videolar/claude-ile-otomasyon.md`

   ```
   ---
   title: Claude ile otomasyon
   ozet: Tek cümlelik açıklama
   video: https://www.youtube.com/watch?v=...
   tarih: 2026-12-24
   ---

   Videoyla ilgili açıklama (isteğe bağlı).
   ```

2. **Dosyalar:** `dosyalar/claude-ile-otomasyon/` klasörüne istediğin dosyaları koy
   (`.txt`, `.md`, `.py`, `.json`, `.zip`, `.pdf` …). Hepsi video sayfasında otomatik listelenir;
   metin dosyaları sayfada gösterilir ve **Kopyala** butonu çıkar, diğerleri **İndir** ile alınır.

Commit + push → 1–2 dakikada yayında. Video açıklamasına verilecek link:
`https://orsensengul.github.io/evetbenorsen/claude-ile-otomasyon/`
