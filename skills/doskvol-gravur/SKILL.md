---
name: doskvol-gravur
description: "Doskvol Dedikoduları için onaylı tarihî gravür referansının çizgi dilinde, #211e1a mürekkepli, saydam zeminli AVIF görseller üret. Doskvol gravürü istendiğinde, bu stilde bir sahne tarif edildiğinde veya gravür için sahne belirtilmeden bir makale verildiğinde kullan."
---

# Doskvol gravürü

Kullanıcının belirttiği veya seçtiği sahneyi aşağıdaki referansın çizgi dilinde resimle. Son onaydan sonra AVIF ve medya kaydı için aşağıdaki adımları izle. Yayımlama kapsam dışındadır.

## Girdi ve referans seçimi

- Kullanıcı bir makale verip sahne belirtmediyse makalenin tamamını oku. Makaleye dayanan, konu veya bakış açısı bakımından birbirinden ayrılan iki kısa, yazılı sahne önerisi sun. Her öneride kadrajda neyin görüneceğini anlat. Görsel üretmeden kullanıcının seçimini bekle ve seçtiği sahneyle üretime başla.
- Kullanıcı sahneyi yazılı veya sözlü olarak tarif ettiyse, yanında makale de olsa doğrudan üretime başla.
- İlk girdi bir resimse, ImageGen çağrısından önce sor: “Resmi doğrudan görsel referans olarak mı kullanayım, yoksa gördüklerini muhabirin gazete ressamına anlatması gibi yalnızca yazıyla mı tasvir edeyim?” Kullanıcı zaten tercihini belirttiyse tekrar sorma.
- Tasvir seçildiyse resmi incele ve konu, nesne, kıyafet, mekân veya kompozisyon özelliklerini yazıyla anlat. **O resmi ImageGen'e gönderme.** Sonradan gelen nesne/giysi resimleri için de aynı ayrımı uygula.
- Doğrudan görsel referans seçildiyse onu yalnızca konu/kompozisyon hedefi olarak etiketle; stil referansı yapma.
- Sıfırdan üretim istendiğinde önceki üretimleri, başarılı olsalar bile, referans olarak gönderme. Yalnızca mevcut görsel üzerinde açıkça değişiklik istendiğinde onu düzenleme hedefi olarak kullan.

## Stil referansı

Tek stil referansı [onaylı kılıç talimi](assets/reference-approved-duel-bw.png) görselidir. Beyaz zeminli, opak siyah-beyaz PNG'dir; son mürekkep/alfa dönüşümü uygulanmamıştır. İnsanların çizimi, yüzler, kumaşlar ve taramalar için bunu esas al. Konusunu veya kompozisyonunu yeni sahneye taşıma. Meyhane kavgasını veya önceki üretimleri stil referansı olarak kullanma.

## Değişmeyen görsel dil

- 19. yüzyıl resimli gazete ahşap gravürü: vakti bol bir sanatçının ince işçiliğini değil, aceleci bir gazete ressamının canlı, ekonomik çizgisini taklit et. Referanstan biraz daha kalın, güçlü konturlar ve daha kalın, tek tek seçilebilen tarama çizgileri kullan; çizgilerin kalınlığı değişsin, hafif düzensizlikleri kalsın. Gereksiz ince ayrıntı ve saç teli gibi sık çizgilerden kaçın. Konturlar, paralel taramalar ve çapraz taramalar formu kurar. Karanlık, çizgi sıklığı ve yönüyle oluşur; çizgiler arasında boyasız boşluklar kalır.
- Yumuşak gri yüzeyler, airbrush, fotoğraf filtresi, sepya yıkama, kâğıt dokusu, 3B render ve kesintisiz büyük koyu dolgular kullanma. Belirgin çizgi yapısı olmadan yalnızca “eski resim” hissi yeterli değildir.
- Doskvol'un sıkışık, dikey, gotik/endüstriyel kent hissini koru. Yoksul mahallelerde küçük salaş işletmeler yaşam alanlarıyla iç içedir; dar sokaklar, üst üste katlar ve bol çamaşır ipi kullan. Ayın “Dimmer Sisters”ı istenirse iki sönük optik yansımadır; insan değildir.
- Yazı, imza, filigran ve dekoratif çerçeve ekleme. Varsayılan kadraj geniş yataydır; kullanıcı biçimi önceliklidir.

## Üretim

Mevcut görsel üretim aracını kullan; gerektiğinde imagegen skill’ini oku. **ImageGen yalnızca düz beyaz üzerine siyah mürekkepli gravür üretsin.** `transparent_background: false` kullan. Üretim isteminde saydamlık, alfa, arka plan kaldırma veya son mürekkep rengi #211e1a hakkında hiçbir talimat verme. Beyaz alanlar üretim aşamasında doğaldır; bunları yeniden çizdirerek gidermeye çalışma.

Kısa bir sahne tarifi, tek onaylı stil referansı ve çizgi dili yeterlidir: keskin, biraz daha kalın ve kalınlığı değişen konturlar; ayrı ayrı okunabilen paralel/çapraz taramalar; çizgiler arasında beyaz boşluklar; yumuşak gri yıkama ve boyalı gölgeler yok. Kullanıcı mevcut görseli dönüştürüyorsa onu ayrıca **konu ve kompozisyon hedefi** olarak tanımla; çizgi üslubunu onaylı referanstan al. Eski başarısız üretimleri referans olarak taşıma.

**Gökyüzü kuralını ilk üretimde ve her revizyonda ImageGen istemine açıkça yaz.** Dışarıda veya pencere ya da kapı aralığından gökyüzü görünüyorsa, Doskvol’un göğü karanlık ve kapalı olsun. Karanlığı yönlü taramalarla çiz, çizgiler arasında beyaz boşluklar bırak ve gündüz aydınlığı verme. İç mekân sahnesinde dışarısı görünmüyorsa kadraja gökyüzü ekleme. Aracı çağırmadan önce bu talimatın istemde yer aldığını kontrol et.

Özgün siyah-beyaz üretimi aracın çıktı konumunda koru; `src/assets/images/` içine PNG veya ara dosya kopyalama. Onaylanıp kalıcı stil referansı olacak opak siyah-beyaz PNG’leri bu skill’in `assets/` klasöründe tut. Geçici işlem ve önizleme dosyalarını geçici dizinde tut. Önce siyah-beyaz gravürü kullanıcıya sun ve son onayı bekle. Revizyonları bu aşamada yap. **Kullanıcı son görseli onaylayıp AVIF üretimini istediğinde** aşağıdaki ImageMagick adımıyla beyazı kaldırıp son mürekkep rengini uygula. Sadece kendi kalite değerlendirmen dönüşümü başlatmak için yeterli değildir. Bu işlem yeni çizgi yaratmaz; yumuşak tonlu bir üretimi gravüre dönüştürmez.

## Saydam AVIF

Onay ve AVIF isteği geldikten sonra [ortak dönüşüm ve doğrulama adımlarını](../saydam-avif.md) uygula.

## Medya kaydı

Yeni gravürler koyu mod gravür stilini varsayılan olarak alır. Sayfanın genel renk ters çevirmesini doğrudan alması istenen gravürleri `src/settings/media.json` dosyasındaki `darkModeImageExceptions` listesine ekle. Yol biçimi: `../../assets/images/<dosya-adi>.avif`.

## Makaleye ekleme

Eğer orijinal talepte mevcut bir makale varsa, son AVIF dosayasını bu makaleye bir kapak resmi (`cover`) olarak ekle. Alternatif metin (`coverAlt`) ve altyazısını (`coverCaption`) da yaz. Eğer zaten kapak resmi varsa kullanıcının tercihini sor. Yenilemek veya eskiyi tutmak.
