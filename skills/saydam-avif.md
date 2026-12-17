# Gazete görselleri için saydam AVIF

Bu aşama siyah-beyaz üretimin son kullanıcı onayından sonradır. Son üründe tek mürekkep sRGB **#211e1a (33, 30, 26)** olur. Yüzler ve kumaşlardaki açık alanlar dahil bütün boyasız alanlar saydamdır; çizgi kenarlarında kısmi alfa korunur.

ImageMagick 7 yeterlidir; bu adım için ek Python script’i gerekmez. Kaynağı sRGB/8 bit olarak oku. **Alfa = (255 − kırmızı kanal) × mevcut alfa / 255**; ardından bütün RGB’yi #211e1a yap. Böylece beyaz saydam, siyah opak, ara değerler kısmen saydam olur. Mevcut alfa ile çarpma, zaten saydam alanların gizli siyah RGB’sinin opaklaşmasını engeller.

Aşağıdaki komutlarda `source` özgün üretim, `scratch` yeni bir geçici dizindir. Çıktılar için yeni dosya adları seç:

```sh
source='/absolute/path/generated.png'
scratch=$(mktemp -d)
magick "$source" -colorspace sRGB -depth 8 \
  -channel R -separate +channel -negate "$scratch/inverse-red.png"
magick "$source" -alpha extract -depth 8 "$scratch/original-alpha.png"
magick "$scratch/inverse-red.png" "$scratch/original-alpha.png" \
  -compose Multiply -composite "$scratch/alpha.png"
magick "$source" -colorspace sRGB -alpha off \
  -fill '#211e1a' -colorize 100 "$scratch/alpha.png" \
  -alpha off -compose CopyOpacity -composite -depth 8 "$scratch/ink.png"
```

Eşikleme uygulama; çizgi kenarlarının alfa ayrıntısını koru. Açık alanlar artık saydam olmalıdır; yalnızca görüntünün dış çevresini kesmek yeterli değildir.

## AVIF ve doğrulama

Son ürün **AVIF**. ImageMagick kanal dönüşümünü yapar; mevcut [finalize.py](doskvol-gravur/scripts/finalize.py) ise kayıpsız AVIF kodlama ve kesin renk/alfa doğrulaması için korunur. Python 3, ImageMagick 7 ve AV1 kodlayıcılı libheif (`heif-enc`) gerekir. Script Homebrew libheif konumlarını da bulur.

```sh
python3 skills/doskvol-gravur/scripts/finalize.py "$scratch/ink.png" <yeni-cikti.avif>
```

Araç boyutları ve alfayı korur, RGB kimlik matrisiyle kayıpsız AVIF kodlar, tekrar açıp görünür her pikselin #211e1a olduğunu ve tüm alfa değerlerinin değişmediğini doğrular. Mevcut dosyayı ezmez. **Özgün üretimi doğrudan bu script’e verme:** script beyazı alfaya dönüştürmez; önce yukarıdaki kanal işlemi gerekir. Doğrulama başarısızsa dosyayı son ürün olarak sunma veya sessizce PNG’ye geçme.

AVIF’i açık gazete zemini ve farklı bir renk/dama zemini üzerinde incele: yüzler, kumaşlar ve çizgiler arasındaki boşluklar alttaki zemini göstermeli; opak beyazlar, haleler veya koyu dikdörtgen oluşmamalı. Önizleme için geçici zeminli kopyalar yapılabilir; bunları teslim edilen AVIF’e gömme. Krem zeminli önizlemenin yalnızca önizleme olduğunu belirt.

Bu projede üretilen son AVIF’leri yalnızca `src/assets/images/` içine yeni adla kaydet. Bu klasöre üretimden yalnızca son AVIF dosyaları gider; referans PNG’leri, özgün üretimler ve önizlemeler gitmez. Açık değiştirme isteği yoksa mevcut varlığı değiştirme. Dosya bağlantısını ver. Çizgi üslubunun her üretimde birebir aynı olacağını garanti etme.

