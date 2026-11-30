# LinkedIn Arşivi ve Galerisi — kayıtlı anlar, hesapsız

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · **Türkçe** · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Sürüm:** 2.4.3 · **Son güncelleme:** 2026-11-22

**Durum:** kararlı · **Çevrimdışı:** Arşiv için tam; Galeri internet gerektirir (LinkedIn'in resmî gömme özelliğini yalnızca "Load post" düğmesine bastıktan sonra yükler).

Arayüz dilleri: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

LinkedIn gönderileri hakkında yerel notlar (elle kopyalanmış) tuttuğunuz ve herkese açık gönderileri LinkedIn'in resmî gömme özelliğiyle görüntüleyen bir galeri içeren tek bir HTML dosyası.

**Canlı uygulama:** https://chiuta.github.io/Arhiva-LinkedIn/

![Ekran görüntüsü](screenshot.en.png)

*(Ekran görüntüsü, gösterim amacıyla eklenmiş örnek kayıtlar içerir.)*

## Nedir

İki sekme: **Arşiv** (daha önce gördüğünüz gönderilerden sizin yapıştırdığınız metin, yazar, bağlantı, etiketler) ve **Galeri** (herkese açık bir LinkedIn gönderisinin bağlantısı veya "Embed this post" kodu, resmî bir LinkedIn iframe'inde görüntülenir). Uygulama LinkedIn'e bağlanmaz, içerik kazımaz ve LinkedIn API'sini kullanmaz: Arşiv'de görünen her şey sizin yapıştırdığınızdır, Galeri ise yalnızca LinkedIn'in herkese açık olarak sunduğu gömmeyi yükler. Resmî değildir, LinkedIn ile bağlantılı değildir.

## Özellikler

Kodda doğrulandı:
- Her iki sekmede kayıt ekleme / düzenleme / silme (onayla); etiketler, etikete göre filtreleme, arama (aksan ve büyük/küçük harf duyarsız), tarihe göre sıralama.
- Galeri: "Embed this post" iframe kodunu, bir `urn:li:activity|share:…` URN'sini veya `-activity-<number>-` içeren bir gönderi bağlantısını kabul eder; `https://www.linkedin.com/embed/feed/update/...` adresini oluşturur; başka alan adlarından gelen adresler reddedilir.
- "M kayıttan N" sayacı, etiket başına kayıt sayısı, yazara göre de sıralama (A–Z).
- Etkin sekmedeki filtrelenmiş listenin Markdown dışa aktarımı; Arşiv kayıtlarında "Copy" düğmesi (metin, başlık, bağlantı).
- Zaten var olan bir bağlantıyı kaydederken uyarı (ikinci basışta yine de kaydedilebilir).
- Klavye kısayolları: arama için `/`, yeni kayıt için `n` (odak bir metin alanında değilken).
- Yazdırma stili: araç çubuğu olmadan yalnızca Arşiv kartları yazdırılır.
- Arşiv'e CSV içe aktarma ("Load backup / CSV" düğmesi): metin sütunu zorunludur (`content`, `text`, `commentary` veya `ShareCommentary`); isteğe bağlı `url`/`link`/`ShareLink`, `author`, `title`, `date`, `tags`; `,` veya `;` ayırıcı, tırnak içindeki alanlar; yinelenenler (aynı bağlantı ve metin) ve metinsiz satırlar atlanır, http(s) olmayan bağlantılar yok sayılır. Notları kendi hesap tablonuzdan veya bir CSV dışa aktarımından toplu içe aktarmak için yararlıdır.
- JSON yedeği (indirme/yükleme); içe aktarırken kayıtlar doğrulanır ve zaten var olan bir `id`'ye sahip olanlar yok sayılır.
- Açık/koyu tema, 8 dil (RO, EN, FR, IT, ES, PT, DE, HU).
- **Bütünlük günlüğü (2.0.0):** her Arşiv notu, kaydedilirken bir SHA-256 parmak izi alır ve bu, yerel, karma zincirli bir günlüğe kaydedilir. Kartlar "mühürlü" veya "mühürlendikten sonra değiştirilmiş" gösterir; "Integrity journal" iletişim kutusu zinciri doğrular ve başını gösterir. Markdown dışa aktarımında frontmatter ve not başına bir bütünlük satırı bulunur; JSON yedeği günlüğü içerir. Sınırlama: tarayıcıya erişimi olan herkes zinciri yeniden yazabilir — daha güçlü kanıt için zincirin başını başka bir yerde saklayın.
- **Yazara göre zaman çizelgesi (2.1.0):** "Timeline by author" düğmesi Arşiv notlarını yazara göre gruplar (aksan ve büyük/küçük harf duyarsız) ve her yazarın notlarını kronolojik sırayla listeler (gönderi tarihi veya gönderi tarihi yoksa eklenme tarihi). Etkin aramayı ve etiketi izler; bir yazar tek tıklamayla filtre olarak uygulanabilir.
- **Arama (2.1.0):** birden çok terim AND ile birleştirilir ve yazar, başlık, metin, not, bağlantı ve etiketlerde eşleştirilir (kaydettiğiniz her şeyde tam metin).
- **Etiket yöneticisi (2.2.0):** "Manage tags" düğmesi (etiket olduğunda görünür), bir etiketi geçerli sekmenin tüm kayıtlarında yeniden adlandırır, yeni ad zaten kullanılıyorsa mevcut bir etiketle birleştirir veya tüm kayıtlardan siler (onay için iki tıklama; metin kalır). Arşiv'de değiştirilen her kayıt bütünlük günlüğünde bir `edit` kaydı alır; böylece zincir geçerli kalır ve mühürler güncel kalır. Adlar: en fazla 60 karakter, virgülsüz. Etiketler hâlâ serbest metindir ve büyük/küçük harfe duyarlıdır (`IT` ve `it` siz birleştirene kadar farklıdır). Etkin etiket filtresi yeniden adlandırmayı izler. 8 dilde arayüz metinleri (FR/IT/ES/PT/DE/HU makine çevirisidir). Etiketler, sayaçlı filtre çipleri ve etiket araması v1.x'ten beri zaten vardı.

## Kullanım kılavuzu

1. **Arşiv**'de "+" düğmesine basın, gönderi metnini (zorunlu), isteğe bağlı olarak bağlantıyı, yazarı, başlığı, tarihi ve etiketleri yapıştırın, ardından "Save".
2. **Galeri**'de "+" düğmesine basın ve herkese açık gönderinin bağlantısını veya "Embed this post" kodunu yapıştırın (LinkedIn'de: "…" düğmesi → "Embed this post").
3. Kayıtları bulmak için aramayı, etiketleri ve sıralamayı kullanın.
4. "Download backup" her şeyi bir JSON dosyasına kaydeder; "Load backup" onu başka bir tarayıcıda geri yükler.

## Gizlilik ve ağ

- Depolama: `localStorage` (anahtarlar `lka_archive_v1`, `lka_gallery_v1`, `lka_theme_v1`, `lka_lang_v1`). Veriler tarayıcınızda kalır; kendi sunucumuz ve istatistikler yoktur. Depolama engellenmişse (gizli mod), uygulama kaydederken bir ileti gösterir.
- Harici sunucu: `www.linkedin.com`, **yalnızca** Galeri sekmesinde, görüntülenen her gönderi için bir istek. "Hesapsız", "izlemesiz" demek değildir: LinkedIn IP adresinizi ve görüntülenen gönderinin adresini alır, bu çerçeve içinde kendi çerezlerini ayarlayabilir ve aynı tarayıcıda LinkedIn'de oturum açmışsanız sizi tanıyabilir. Bunu istemiyorsanız yalnızca Arşiv sekmesini kullanın.
- "Open original" bağlantıları yalnızca tıklamayla, `noopener` ile açılır; yalnızca `http(s)` bağlantıları kabul edilir.
- Tarayıcı izinleri: hiçbirini istemez.

## Sınırlar ve uyarılar

- Arşiv'deki gönderiler başkalarının kişisel metinlerini ve verilerini içerebilir ve telif hakkıyla korunur; bunları kişisel kullanım için saklayın ve yeniden yayımlamadan önce LinkedIn Şartları'na ve kişisel veri mevzuatına uyun.
- Galeri yalnızca LinkedIn'in gömülmesine izin verdiğini gösterir; silinmiş veya özel gönderiler görüntülenmez.
- Gömme önizlemesi bu depoda gerçek bir ağla test edilemedi; testler LinkedIn çerçevesi yerine yerel bir vekil kullandı.
- Çerçevenin sandbox'ı (`allow-scripts allow-same-origin allow-popups…`) bir önlemdir; bir gömme düzgün görüntülenmezse ilk kontrol edilecek şey budur.
- **Telif hakkı (2.1.0):** uygulama artık bir telif hakkı notu gösterir (alt bilgi, kayıt formu, zaman çizelgesi): arşivlenen gönderiler yazarlarına aittir; bunları kişisel kullanım için saklayın ve bir metni yeniden yayımlamadan veya paylaşmadan önce LinkedIn Şartları'nı, yazarın rızasını ve kişisel veri hukukunu kontrol edin. Bu not bilgidir, hukuki tavsiye değildir.

## Yerel / çevrimdışı kullanım

`index.html` dosyasını indirin ve bir tarayıcıda açın. Arşiv sekmesi tamamen çevrimdışı çalışır; Galeri internet gerektirir.

## Geçmiş / Değişiklik günlüğü

### 2.2.0 — 2026-10-27
- Etiket yöneticisi: geçerli sekmenin kayıtlarında bir etiketi yeniden adlandırma / birleştirme / silme, Arşiv'de günlük kayıtlarıyla. Yeni test: `tests/tags.test.mjs` (27 kontrol).

### 2.1.0 — 2026-10-27
- Yazara göre zaman çizelgesi, çok terimli tam metin arama, uygulama içi telif hakkı notu, `CHANGELOG.md`. Öncesinde: v2.0.0.

### 1.2.3 — 2026-10-22
- fff-kit 1.1.4: dokunma hedefleri ve en küçük metin boyutu

### 1.2.2 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 600.000 yineleme, tıklama gaspı (clickjacking) koruması

### 1.2.1 — 2026-10-22
- Galeri gömmeleri artık tıklayınca yükleniyor: uygulamayı veya Galeri sekmesini açmak artık LinkedIn ile iletişim kurmaz; her gönderi yalnızca "Load post" düğmesine bastığınızda yüklenir (LinkedIn'in o zaman IP'nizi gördüğüne dair bir notla).
- Mobil: 12 px'ten küçük metin yok ve dokunma hedefleri en az 24 px (WCAG 2.5.8).

### 1.1.0 — 2026-10-14
- Veri yedeği ve etiketleme (fff-kit).

### 12 Ekim 2026 (v1.0.0)
- 1.0.0 — 2026-10-12: sürüm ve son güncelleme tarihi uygulamada gösterilir

### 11 Ekim 2026 (üçüncü kayıt)
- Arşiv'e CSV içe aktarma; ayırıcı ve sütunların başlıktan algılanması, yinelenenlerin atlanması ve 7 dilde iletiler; içe aktarma hata iletisi artık CSV biçiminden de söz ediyor.

### 11 Ekim 2026 (ikinci kayıt)
- CSP politikası: `'unsafe-inline'` yerine karma (hash) içeren `script-src` (uygulamada satır içi `on*` öznitelikleri yoktu).
- Yeni özellikler: Markdown dışa aktarımı, kayıt kopyalama, sayaç ve etiket başına sayılar, yazara göre sıralama, yinelenen bağlantı uyarısı, klavye kısayolları, yazdırma stili; yeni metinler 7 dilin tümüne çevrildi.
- Ekran görüntüsü güncellendi ("Export Markdown" düğmesi, sayaç ve "Copy" eylemi).

### 11 Ekim 2026
- Erişilebilirlik: ana içerik <main> içine alındı (axe: 0 ihlal).
- Boş bir kaydı kaydetmek artık hata iletisini ekran okuyucular tarafından duyurulan bir uyarı olarak gösteriyor ve odağı "Content" alanına taşıyor.

## Lisans

MIT — [LICENSE](LICENSE) dosyasına bakın.

## Yazar

Alexio — Alexandru-Ionuț Chiuță, iletişim: alexio@trom.tf

## Türkçe özet

LinkedIn gönderileri için tek dosyalık, resmî olmayan bir not defteri: elle yapıştırdığınız metin için bir Arşiv sekmesi ve herkese açık gönderileri LinkedIn'in resmî gömme iframe'i aracılığıyla gösteren bir Galeri sekmesi. LinkedIn'den veri kazımaz veya API'sini kullanmaz. Veriler localStorage'da tutulur; Galeri www.linkedin.com ile iletişim kurar (IP'nizi ve gönderi adresini görür). 8 arayüz dili, JSON yedeği, Markdown dışa aktarımı, kayıt kopyalama, yinelenen bağlantı uyarısı, klavye kısayolları (/ ve n), yazdırma stil sayfası. Lisans: MIT (bkz. LICENSE).
