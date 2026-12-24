# Lüleburgaz Web Siteleri

Lüleburgaz'da web sitesi olmayan işletmelere site tasarlayıp satma projesi.
Benimle Türkçe konuş. Kısa yaz, doğrudan çalışan kod ver.

## Plan

1. ☑ Haritada sitesi görünmeyen işletmeleri bul (`data/adaylar.csv`)
2. ☐ Adayların gerçekten sitesi olmadığını tek tek doğrula
3. ☑ Bir sektör için örnek site (şablon) yap — düğün, yeme içme
4. ☐ Şablonu seçilen işletmelere uyarla, taslak olarak yayınla
5. ☐ İşletmelerle görüş, geri bildirimi ve durumu kaydet
6. ☐ Anlaşılan siteyi gerçek içerik ve alan adıyla yayına al

## Veri

`data/adaylar.csv`: 134 işletme, UTF-8, virgülle ayrılmış. 24.12.2026 tarihli Google Haritalar kayıtları.

| Sütun | Anlamı |
| --- | --- |
| Öncelik | A: en az 100 yorum, en az 4,3 puan, telefon var, şube değil. B: en az 30 yorum, en az 3,8 puan, telefon var. C: diğerleri |
| Durum | Aranmadı, Görüşüldü, Teklif verildi, Kazanıldı, İstemiyor, Sitesi varmış |
| Web | Site yok (109), Sadece Instagram (17), Sadece ilan sitesi (8) |
| Not | Şube/bayi ihtimali, yinelenen telefon gibi uyarılar |
| Harita | Google Haritalar bağlantısı |
| Mevcut sayfa | Varsa Instagram veya ilan sayfası |

Dağılım: A 17, B 42, C 75.

Sınırlar:

- "Site yok", harita kaydında bağlantı olmadığı anlamına gelir. Kesin bilgi değildir.
- 10 sektörün yalnızca ilk 20 sonucu tarandı. Liste ilçenin tamamı değildir.
- Sektörler: diş, düğün, emlak, fotoğraf, güzellik, mobilya, oto servis, yeme içme, spor, veteriner.

## İlk sektör: düğün (onaylandı)

Taranan 18 düğün kaydının 15'inde harita üzerinde site yok.

| İşletme | Puan | Yorum | Öncelik |
| --- | --- | --- | --- |
| Carmen Wedding House | 4,3 | 571 | A |
| Love Garden Kır Bahçesi | 3,9 | 470 | B |
| Olcay Düğün Salonları Cadde | 4,0 | 414 | B |
| Şölen Düğün Salonu | 3,9 | 143 | B |
| Bella Garden Wedding House | 4,1 | 118 | B |

Düğün şablonunda olacaklar:

- Açılış: salon adı, tek cümle tanıtım, "Tarih sor" düğmesi
- Salonlar: kapasite, açık/kapalı alan
- Galeri
- Paketler (fiyat yerine "teklif al" seçeneği de olsun)
- Tarih sorma formu: ad, telefon, tarih, kişi sayısı
- Konum haritası, telefon ve WhatsApp düğmesi

## İkinci sektör: yeme içme

Gerekçe ve sıralama: `satis/sonraki-sektor.md`. 15 kaydın 14'ünde site yok, hepsi A veya B, hepsinde telefon var.

Yeme içme şablonunda olanlar:

- Açılış: işletme adı, tek cümle tanıtım, "Menüyü gör" ve "Hemen ara"
- Menü: kategori ve ürün, fiyat bilinmiyorsa `null` ve "—" olarak görünür
- Ayrı menü sayfası `/<slug>/menu/` — masa karekodu bu adrese bakar
- Masa karekodu bölümü: karekodla fiyat listesi sunulabilir, basılı liste yükümlülüğü ayrıca sürer (Fiyat Etiketi Yönetmeliği, 11.10.2025). "Zorunlu" denmez.
- Galeri, çalışma saatleri, rezervasyon formu (ad, telefon, tarih-saat, kişi sayısı), konum ve telefon

Canva medya kimlikleri: salon `MAHeqrkIVFg`, meze `MAHeqryJ-Dk`, çorba `MAHeqi0HueY`, ızgara `MAHequUx9WI`. Tasarım: `DAHeqt_nM5U`.

## Teknik

- Astro + TypeScript + Tailwind, statik çıktı
- Sektör başına bir şablon, işletme başına bir JSON dosyası
- Şablonda işletmeye özel sabit metin olmasın, hepsi JSON'dan gelsin

```
.
├── CLAUDE.md
├── data/adaylar.csv
└── src/
    ├── content/isletmeler/<slug>.json
    ├── templates/<sektor>/
    ├── pages/[slug].astro
    └── pages/[slug]/menu.astro   (yalnız yeme içme)
```

Komutlar: `npm run dev`, `npm run build`, `npm run preview`.

Her site için kabul ölçütleri:

- Önce mobil: 360 px genişlikte yatay kaydırma yok
- Lighthouse mobil: performans ve erişilebilirlik en az 90
- Telefon `tel:`, WhatsApp `wa.me` bağlantısıyla açılıyor
- `lang="tr"`, başlık, açıklama ve `LocalBusiness` yapısal verisi var
- Türkçe karakterler (ğ, ş, ı, İ) seçilen yazı tipinde düzgün görünüyor

## Görseller

- Taslak görselleri Canva ile üretilir (`generate-image`), tam çözünürlük için tek tasarıma full-bleed yerleştirilip `export-design` ile 1920x1080 JPG alınır. Canva medya kimlikleri: kapak `MAHeqdzwXfU`, bahçe `MAHeqREIGiA`, masa `MAHeqQvLqXA`, sahne `MAHeqRtvod0`. Tasarım: `DAHeqXoes2E`.
- `public/gorsel/` içinde her görselin 1600x900 ve 1200x900 JPG'si ile WebP karşılıkları durur. Şablon `<picture>` ile WebP sunar, JPG'ye düşer.
- Üretilen görseller temsilidir. Sayfada "Görseller temsilidir, salona ait değildir" uyarısı ve alt metinlerde "Temsili görsel" ibaresi kalmalı.
- `public/yer-tutucu/` içindeki SVG'ler görselsiz sektörler için yedek.

## Kurallar

- İşletme onay verene kadar logo, fotoğraf ve yorumlarını kullanma. Yer tutucu veya lisanslı stok görsel koy.
- Taslakta görünür biçimde "Taslak tasarım, resmî site değildir" yazsın ve `noindex` olsun.
- Taslaktaki form gerçek müşteri verisi toplamasın; gönderim kapalı olsun.
- Bilinmeyen kapasite, fiyat veya hizmeti uydurma. Boş bırak ya da "örnek" diye işaretle.
- Sahte yorum veya referans yazma.
- İşletmelere benim onayım olmadan mesaj gönderme, form doldurma, alan adı alma.
- Yayındaki formlar için KVKK aydınlatma metni gerekir. Metni hukukçu kontrol etsin.
- Diş ve sağlık işletmelerinde tanıtım kurallarını siteyi yapmadan önce araştır.

## İletişim

- İlk tercih yüz yüze ziyaret, telefonda taslağı göstererek.
- Toplu SMS veya e-posta yok. Esnaf ve tacire ön onay gerekmez, ama göndermeden önce adres İYS'ye kaydedilip ret durumu kontrol edilmeli. Kaynak: Ticari Elektronik İletiler Yönetmeliği, madde 6.
- Her görüşmeden sonra `Durum` sütununu güncelle.

## Karar bekleyenler

- Fiyat: kurulum ücreti ve yıllık bakım
- Alan adı ve barındırma kimin üzerine olacak
- Faturalama yöntemi
