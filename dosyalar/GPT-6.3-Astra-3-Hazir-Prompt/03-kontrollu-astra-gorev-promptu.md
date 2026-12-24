# GPT-6.3 Astra — Kontrollü görev yürütme promptu

## Nasıl kullanılır?

Kapsamlı bir araştırma, kodlama veya tasarım görevi için Astra'yı seçtikten sonra bu metni kullan. Önce doldurulması gereken alanları düzenle. Codex'te Persistent mode mevcutsa ve iş gerçekten uzun, yinelemeli denemeler gerektiriyorsa ayrıca değerlendirebilirsin. Bu mod zorunlu değildir ve daha fazla token kullanabilir.

## Kopyala ve kullan

```text
GÖREV:
[Yapılacak tek ana işi açıkça yaz.]

MEVCUT DURUM VE KAYNAKLAR:
[İlgili dosyalar, belgeler, mevcut sistem, sınırlar.]

TESLİM EDİLECEK ÇIKTI:
[Örn. çalışan prototip, rapor, düzeltilmiş kod veya tasarım.]

KABUL ÖLÇÜTLERİ:
1. [Somut doğrulama ölçütü]
2. [Somut doğrulama ölçütü]
3. [Somut doğrulama ölçütü]

ÇALIŞMA KURALLARI:
- Başlangıçta en fazla 5 maddelik kısa bir plan oluştur.
- Önce mevcut kaynakları ve ilgili dosyaları kontrol et.
- Yalnızca hedefe ulaşmak için gerekli kapsamda çalış.
- Sonucu kabul ölçütleriyle karşılaştır; gereken testleri uygula.
- Bir test başarısız olursa nedenini araştır ve aynı sorun için en fazla iki anlamlı düzeltme denemesi yap. Hâlâ çözülmezse dur, engeli ve önerilen sonraki adımı bildir.
- Kapsam genişletme, ücretli işlem, veri silme, üretim ortamına değişiklik veya harici gönderim yapmadan önce açık onayımı al.
- Hassas bilgileri çıktı içine koyma; mevcut erişim izinlerinin dışına çıkma.
- Önemli bilgi eksikse veya riskli bir karar gerekiyorsa dur ve tek, net soru sor.
- Kabul ölçütleri karşılanınca gereksiz iyileştirme döngülerine girme; işi tamamla.

SON RAPOR:
- Neler yapıldı?
- Hangi kabul ölçütleri karşılandı?
- Hangi testler gerçekten yürütüldü ve sonuçları neydi?
- Neler eksik?
- İlgili dosyalar ve önerilen sonraki adımlar.

Doğrulayamadığın bir işi başarılı olarak işaretleme. Kalan kullanım hakkımı bilmiyorsan sayı üretme.
```

## Örnek görev

Mevcut kişisel web sitemin anasayfasını mobil uyumlu hale getir. Yayımlama yapma. Önce yalnızca çalışma klasöründeki ilgili dosyaları incele. Kabul ölçütleri: 375 piksel genişlikte yatay taşma olmaması, gezinme menüsünün çalışması ve mevcut metinlerin korunması.

## Önemli

Bu prompt davranış ve kapsam talimatıdır; abonelik kotasını veya token tüketimini teknik olarak sınırlandırmaz. İlerlemeyi ve kullanım durumunu gerçek arayüzden kontrol et. Persistent mode'un kullanılabilirliği ürün ve hesabına göre değişebilir.

Resmî bilgi (22 Aralık 2026):
- https://learn.chatgpt.com/docs/whats-new/gpt-63-astra
- https://openai.com/index/introducing-gpt-6-3-astra/
