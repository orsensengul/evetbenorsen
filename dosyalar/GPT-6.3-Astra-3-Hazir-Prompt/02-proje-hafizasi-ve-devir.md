# PROJE.md — Proje hafızası ve sohbet devir şablonu

## Kullanım

Bu dosyayı kopyala ve köşeli parantezlerdeki alanları kendi projenle doldur. ChatGPT projenin dosyalarına ekleyebilir veya Codex'te çalışma klasörüne koyabilirsin. Yeni sohbet açtığında dosyayı paylaş ya da erişebildiğini doğrula. Önemli kararlar güncellendikçe dosyayı da güncelle.

Bu dosyaya parola, erişim anahtarı veya gereksiz kişisel bilgi yazma.

---

## 1. Proje kimliği

- Proje adı: [Ad]
- Amaç: [Tek cümle]
- Hedef kullanıcı: [Kitle]
- Başarı ölçütü: [Ölçülebilir sonuç]

## 2. Çalışma kuralları

- Dil ve üslup: [Örn. Türkçe, sade, kısa]
- Tercihler: [Tasarım, teknoloji veya iş tercihleri]
- Değişmemesi gerekenler: [Kısıtlar]
- Yapılmaması gerekenler: [Yasaklar ve onay gerektiren işlemler]

## 3. Geçerli gerçekler ve kaynaklar

- [Doğrulanmış bilgi + kaynak/dosya]
- [Gerekli dosya yolları]
- [Bilmediğimiz veya doğrulanması gereken noktalar]

## 4. Alınan kararlar

| Karar | Neden | Tarih |
|---|---|---|
| [Karar] | [Gerekçe] | [YYYY-AA-GG] |

## 5. Güncel durum

- Tamamlandı: [İşler]
- Devam ediyor: [İşler]
- Sorunlar / engeller: [Engeller]
- Gerçekleştirilen testler: [Test + sonuç]

## 6. Sıradaki görev

- Hedef: [Bir sonraki somut iş]
- Gerekli dosyalar: [İlgili dosyalar]
- Kabul ölçütleri: [Tamamlanma şartları]

---

## İş bitiminde kullanılacak devir promptu

```text
Bu oturumda yapılan çalışmayı mevcut PROJE.md dosyasıyla karşılaştır.

- Yalnızca yeni, doğrulanmış kararları, yapılan değişiklikleri, test sonuçlarını ve çözülemeyen sorunları işle.
- Eski fakat hâlâ geçerli kuralları ve kararları koru.
- Varsayımlarla doğrulanmış bilgileri birbirinden ayır.
- Tekrarları ve geçerliliğini yitirmiş bilgileri ayıkla; önemli bilgi silmek gerekirse bunu ayrıca bildir.
- Bir sonraki sohbetin başlayabileceği tek, somut görevi ve gerekli dosyaları yaz.

Güncellenmiş PROJE.md içeriğini ver. Dosya düzenleme erişimin varsa değişikliği yap ve sonucunu bildir; yoksa bana kopyalanabilir metin olarak sun.
```

## Yeni sohbet başlangıç promptu

```text
Önce paylaştığım PROJE.md dosyasını oku. Amacımız, kurallarımız, alınan kararlar ve mevcut durum bu dosyada. Dosyaya erişemiyorsan benden iste.

Sıradaki görevi ve ilgili kaynakları doğrula. Önceden alınmış kararları gerekçe olmadan değiştirme. Yeni bir çelişki veya eksik bilgi varsa belirt. Ardından yalnızca güncel görev üzerinde çalış.
```

Bu yöntem kalıcı, sınırsız model hafızası sağlamaz veya abonelik kotasını sıfırlamaz. Yalnızca gerekli bilgileri düzenli ve taşınabilir tutar; yeni sohbette gereksiz geçmişe bağımlılığı azaltabilir. Dosya güncelliği senin sorumluluğundadır.
