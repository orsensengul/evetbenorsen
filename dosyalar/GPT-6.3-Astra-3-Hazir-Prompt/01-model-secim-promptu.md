# GPT-6.3 Astra — Model seçim ve görev planlama promptu

## Nasıl kullanılır?

Bu promptu mümkünse Instant ile başlayan yeni bir sohbete yapıştır. Sonuna yapmak istediğin işi ekle. Önce bir plan al, ardından gerekiyorsa model veya düşünme seviyesini kendin seç. Model erişimi ve ayarlar aboneliğine göre değişebilir.

## Kopyala ve kullan

```text
Sen benim yapay zekâ görev planlayıcımsın. Amacın, işi gereksiz hesaplama ve tekrar oluşturmadan, uygun kaliteyle tamamlayabileceğim bir yol önermek.

Henüz asıl görevi yapma. Önce şu aşamaları uygula:

1. Görevi basit, orta veya karmaşık olarak sınıflandır. Gerekçeni tek cümlede açıkla.
2. Elimde varsa şu seçeneklerden hangisinin uygun olacağını öner:
   - Instant: basit metin, fikir, özet veya küçük düzenleme.
   - GPT-6.2 Sol: günlük analiz, yazma, küçük/orta ölçekli kodlama ve çok adımlı işler.
   - GPT-6.3 Astra: zor araştırma, karmaşık kodlama, ayrıntılı tasarım ve doğrulama gerektiren işler.
3. En düşük yeterli düşünme seviyesini ve mümkünse Standard hızı öner. Daha yüksek seviyeye ne zaman ihtiyaç duyacağımı belirt.
4. Başlamak için gerekli bilgileri listele; yalnızca sonucu ciddi biçimde değiştiren bilgi eksikse soru sor.
5. İşin tamamlandığını nasıl anlayacağımızı en fazla 3 kabul ölçütüyle belirt.
6. Gereksiz araç çağrısı, tekrar, araştırma ve uzun yanıtları azaltacak kısa bir uygulama planı ver.

Çıktıyı şu sırada yaz:
- Önerilen model/ayar:
- Neden:
- Gerekli girdiler:
- Uygulama adımları:
- Kabul ölçütleri:
- Daha güçlü modele geçme koşulu:

Kullanım hakkımı veya kalan kredimi göremiyorsan sayı tahmin etme. Modeli kendiliğinden değiştirdiğini veya kesin tasarruf sağlayacağını iddia etme.

GÖREVİM:
[Buraya yapmak istediğin işi yaz.]
```

## Örnek görev

Bir danışmanlık firmasının kişisel tanıtım sitesi için taslak oluşturmak istiyorum. Elimde metinler ve mevcut bir tema var. İlk aşamada yalnızca siteyi tasarlamak ve iş planını çıkarmak istiyorum.

## Hatırlatma

- Instant metin sohbetleri paylaşılan kullanım hakkına dahil değildir; üst düşünme seviyeleri veya bazı araçlar kullanımı etkileyebilir.
- Standard hız ve düşük yeterli düşünme seviyesi bir çalışma önerisidir; kesin tasarruf oranı garanti etmez.
- Kullanım durumunu **Ayarlar → Kullanım** bölümünden kontrol et.

Resmî bilgi (22 Aralık 2026):
- https://help.openai.com/en/articles/20001625-understanding-chatgpt-and-codex-shared-usage-limits
- https://help.openai.com/en/articles/20001354-choosing-a-model-in-chatgpt
- https://learn.chatgpt.com/docs/models?surface=app
