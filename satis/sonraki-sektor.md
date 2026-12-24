# Düğünden sonra hangi sektör?

Tarih: 24.12.2026. Kaynak: `data/adaylar.csv` (10 sektör, her birinde ilk 20 harita sonucu).

## Sayılar

| Sektör | Kayıt | Sitesiz | Yalnız IG | A | B | C | Telefonu var | Medyan puan | Toplam yorum |
| --- | --: | --: | --: | --: | --: | --: | --: | --: | --: |
| Yeme içme | 15 | 14 | 1 | 7 | 8 | 0 | 15 | 4,3 | 4925 |
| Güzellik | 18 | 13 | 5 | 3 | 6 | 9 | 17 | 4,95 | 989 |
| Düğün | 18 | 15 | 3 | 1 | 6 | 11 | 13 | 3,9 | 2542 |
| Fotoğraf | 15 | 13 | 2 | 2 | 4 | 9 | 13 | 5,0 | 855 |
| Veteriner | 13 | 12 | 1 | 1 | 5 | 7 | 11 | 4,9 | 485 |
| Oto servis | 10 | 10 | 0 | 1 | 3 | 6 | 6 | 4,65 | 719 |
| Spor | 13 | 12 | 1 | 1 | 3 | 9 | 11 | 5,0 | 518 |
| Emlak | 13 | 4 | 1 | 0 | 4 | 9 | 12 | 5,0 | 280 |
| Diş | 10 | 10 | 0 | 1 | 1 | 8 | 9 | 4,95 | 631 |
| Mobilya | 9 | 6 | 3 | 0 | 2 | 7 | 9 | 3,9 | 237 |

## Öneri: 2. sektör yeme içme

- Listedeki 15 yeme içme kaydının **tamamı A veya B**; hiç C yok. Başka hiçbir sektörde bu yok.
- 15'inin de telefonu var, 14'ünde site yok. Yorum hacmi diğer sektörlerin toplamından yüksek (4925) — talebin olduğu yer burası.
- Somut gerekçe: 11.10.2025'te Resmî Gazete'de yayımlanan Fiyat Etiketi Yönetmeliği değişikliğiyle lokanta, restoran, kafe ve pastanelerde fiyat listesinin karekodla sunulabilmesi düzenlendi ve işletmelere dijital ortamda fiyat bilgisi paylaşma yükümlülüğü getirildi; usul ve esasları Ticaret Bakanlığı belirleyecek. Kaynak: https://ticaret.gov.tr/haberler/fiyat-etiketinde-yeni-donem-basliyor
  **Dikkat:** QR menü tek başına zorunlu değil, fiziksel fiyat listesi bulundurma yükümlülüğü sürüyor. Satış konuşmasında "zorunlu" deme; "kendi sitenizde kalıcı QR menü" de.
- Şablon: menü (kategori + ürün + fiyat), QR menü sayfası, çalışma saatleri, rezervasyon/paket sipariş formu, yol tarifi. Menünün JSON'dan gelmesi düğün şablonundaki yapıyla birebir aynı.
- İlk adaylar: Tarihi Aytaç Çorbacısı (A, 4,3 / 1659), Tarihi Tuna (B, 4,2 / 863), Gıyb-et (B, 4,2 / 371), Asmalı (A, 4,3 / 364), Gastronot (A, 4,7 / 253).
- Risk: menü fiyatları sık değişir; bakım sözleşmesi için fırsat ama "fiyatı kim güncelleyecek" sorusu baştan cevaplanmalı.

## Sıralama

1. Düğün (devam ediyor)
2. **Yeme içme** — yukarıdaki gerekçeler
3. Güzellik — 17'sinde telefon var, puanlar çok yüksek, randevu formu iyi satar; ama 9'u C ve 5'i Instagram'da, "zaten Instagram'ım var" itirazı bekleniyor
4. Oto servis — 10/10 sitesiz, karar tek kişide; ama yalnız 6'sında telefon var, listenin yarısı önce aranmalı
5. Fotoğraf — galeri şablonu düğünden devşirilir, en düşük maliyet; bütçe küçük
6. Spor — 12 sitesiz ama 9'u C, küçük stüdyolar; üyelik/ders programı sayfası satılabilir
7. Veteriner — puanlar yüksek, ödeme gücü var; veteriner hekim tanıtım kuralları önce araştırılmalı
8. Mobilya — 9 kayıt, medyan puan 3,9, 3'ü zaten Instagram'da; zayıf
9. Emlak — 13'ün 8'i sahibinden/hepsiemlak'ta, yani dijital kanalı zaten var; en düşük ihtiyaç
10. Diş — en son. Sağlık Hizmetlerinde Tanıtım ve Bilgilendirme Faaliyetleri Hakkında Yönetmelik (29.07.2023, 12.11.2025'te değişti) reklamı yasaklıyor, bilgilendirmeyi sağlığı koruyucu içerikle sınırlıyor, öncesi/sonrası görsellerini yasaklıyor, sitede son güncelleme tarihi ve editör bilgisi istiyor. Ayrı ve kısıtlı bir şablon gerekir.

## Not

Liste her sektörün yalnız ilk 20 harita sonucu. Yeme içme Lüleburgaz'da büyük ihtimalle 20'den çok işletme demek; bu sektöre geçmeden önce taramayı genişletmek sayfa başına maliyeti düşürür.
