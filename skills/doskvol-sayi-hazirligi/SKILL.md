---
name: doskvol-sayi-hazirligi
description: Doskvol Dedikoduları'nda bir sayının görsel hazırlığını, bağımsız onay sohbetlerini ve yayın öncesi kontrollerini koordine et. Tek bir görsel üretimi için depodaki ilgili görsel becerisini kullan.
---

# Doskvol sayısı hazırlığı

## Kapsam ve dal

- Sayının `src/content/sayi/<NNN>.yml` dosyasını bul. Çalışma dalı, varsayılan dal ve editör dalları arasında fark varsa sayının güncel metinlerinin nerede olduğunu Git ile doğrula. `lead`, `articles` ve `chapters` kayıtlarından iş listesini çıkar. Manşet makalesini iki kez sayma. Sayı içindeki `letters` ile ayrı makale dosyalarını ayırt et.
- İstenen dalı güncel sayı metinlerinden aç. Gerekli görsel becerisi başka bir daldaysa ilgili dosyaları ve bağımlılıklarını birlikte taşı. PR istendiyse hedef dalı sayı metinlerinin konumuna ve kullanıcının yayın isteğine göre seç. Git ve GitHub metinlerini Türkçe yaz.
- Görsel adedini ve yerleşimini sayı veya metin bazında kullanıcının talebinden al. Sayı 007’ye özgü adetleri sonraki sayılara taşıma.

## Tefrika başlıkları ve dosya adları

- Sayıya bağlı bölümlerin `title` alanını ve ara başlıklarını aynı tefrikanın önceki bölümleriyle karşılaştır. Başlıklardaki açık yazım ve biçim tutarsızlıklarını düzelt. Yedi Gölgeler ve Doskvol Günlükleri'nin ara başlıklarını `##` (`h2`), Boş Bedenler’in saat başlıklarını `####` (`h4`) yap. Saat adlarını, bölüm numaralarını ve varsa dipnot işaretlerini koru.
- Başlıklar kesinleşince `src/content/bolum/` altındaki dosya adını bölümün `title` alanıyla uyumlu hâle getir. Başlığı küçük Latin harflerine çevir, kelimeleri kısa çizgiyle ayır ve noktalama işaretlerini çıkar. Örneğin “Derinin Altında” için `derinin-altinda.md` kullan. Aynı ada sahip başka bir bölüm varsa serinin mevcut adlandırma düzenine göre ayırt edici bir ek kullan.
- Eski dosya adını ve çıplak dosya kimliğini depoda ara. Yeniden adlandırmayla birlikte sayı YAML’ındaki `chapters` girdisini ve dosya kimliğine dayanan diğer başvuruları güncelle. Kalıcı tefrika adresi `series` ve `episode` alanlarından oluşur. Dosya adı düzeltirken bu alanları koru ve derlemede bölümün aynı adreste açıldığını doğrula. Dosya yolu kullanılacak sohbetleri mümkünse bu adı kesinleştirdikten sonra aç.

## Görseller ve onay sohbetleri

- Makaleler için depodaki `skills/doskvol-ektolitografi/SKILL.md`, tefrikalar için `skills/doskvol-gravur/SKILL.md` dosyasını kullan. Sahne seçimi, önizleme onayı ve saydam AVIF teslimi için ilgili becerinin akışını izle.
- Bağımsız sohbetler istenirse Codex’te her makale ve her tefrika bölümü için başlıklı bir proje sohbeti aç. İlk mesaja metnin yolu, beceri, görsel adedi, yerleşim ve teslim ölçütlerini yaz. Kullanıcıya sohbet bağlantılarını ver. Tefrika sohbetlerinde önceki bölümlerin ilgili gravürlerini incelet. Karakterlerin yüz, saç, giysi ve aksesuar ayrıntılarını yazılı olarak yeni sahnelere taşı.
- Aynı çalışma ağacını kullanan sohbetlere yalnızca kendi metin ve varlıklarını düzenlet. Dal değiştirme, ortak dosya düzenleme ve Git işlemlerini koordinasyon sohbetinde tut. Kullanıcı bir alt sohbette ortak dosyaya ilişkin ek düzenleme isterse değişikliği commit kapsamına almadan önce isteği ve diff’i doğrula.
- Durumu sohbet çıktısı ve çalışma ağacı üzerinden doğrula. Sahne seçimi, önizleme ve onaylı AVIF teslimi farklı aşamalardır. İstenen bütün görselleri ve bağlantıları hazır olan metni ayrı commit’e al. Yalnızca o teslimin dosyalarını stage et ve yazma yetkisi verildiyse PR dalına gönder. Kullanıcı kararı bekleyen işleri, ilgili sohbet bağlantılarıyla bildir.

## Son kontrol ve önizleme

- Metni, başlıkları, görsel dosyalarını, erişilebilirlik metinlerini ve paylaşım kartlarını kontrol et. Yazım incelemesinde evren terimlerini önceki bölümler ve gazetenin takvimiyle karşılaştır.
- Makale kapaklarının `cover`, `coverAlt` ve `coverCaption` alanlarını, tefrika içi gravürlerin Markdown yollarını ve alt metinlerini doğrula. Makaleler Open Graph için kapaklarını kullanır. Bölüme özel paylaşım görseli için tefrikada `shareImage` ve `shareImageAlt` kullan. Derlenen HTML’de `og:image`, `og:image:alt` ve üretilen görsel dosyasını kontrol et. `npm run build` ve `npm run test:editorial` çalıştır. Node sürümü uyuşmazsa deponun `.nvmrc` değerine bak.
- Yayımlanmış önizleme istenirse GitHub Pages üzerindeki güncel PR veya dal önizlemesini aç. Adres biçimi için depo README’sine bak. Sayfada son değişikliklerden ayırt edici bir ayrıntıyı doğrula. Yayımlanan sürüm gerideyse bunu belirt.
- Yazdırma düzeni istenirse `src/styles/editorial.css` içindeki `@media print` bölümünü kullan. Makale sonu tefrika önerisi ile bölüm gezinmesi `.reading-ending` sınıfını paylaşır.
- Birleştirme veya sohbet arşivleme istendiğinde yalnızca ilgili PR ve sohbetleri işle. Fast-forward istenirse dalın güncel hedef commit’inin devamı olduğunu doğrula. Dal koruması işlemi engellerse farklı bir birleştirme yöntemi için kullanıcı tercihini bekle.
