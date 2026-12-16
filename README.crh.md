# LinkedIn Arhivi ve Galereyası — saqlanğan anlar, hesapsız

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · **Qırımtatarca** · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versiya:** 2.4.3 · **Soñki yañartma:** 2026-11-22

**Alet:** sabit · **Oflayn:** Arhiv içün tam; Galereya internet talap eter (LinkedIn'niñ resmiy cebini yalñız "Load post" tüymesine basqandan soñ yükler).

Interfeys tilleri: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

LinkedIn paylaşımları aqqında yerli notalarnı (qol ile kopiyalanğan) saqlağan ve añlaşılğan paylaşımlarnı LinkedIn'niñ resmiy cebi vasıtasınen köstergen galereyası olğan bir HTML dosyası.

**Canlı ilova:** https://chiuta.github.io/Arhiva-LinkedIn/

![Ekran körüntisi](screenshot.en.png)

*(Ekran körüntisinde köstermek içün qoşulğan nümune yazılar bar.)*

## Bu nedir

Eki sekme: **Arhiv** (metin, müellif, bağlantı, etiketler; olarnı siz evelce körgen paylaşımlardan yapıştırasıñız) ve **Galereya** (añlaşılğan LinkedIn paylaşımınıñ bağlantısı yaki "Embed this post" kodu, resmiy LinkedIn iframe'inde kösterile). İlova LinkedIn'ge bağlanmay, mazmunnı avtomatik cıymay ve LinkedIn API'sini qullanmay: Arhivde körüngenniñ cümlesi siz yapıştırğanıñızdır, Galereya ise yalñız LinkedIn'niñ añlaşılğan şekilde teklif etken cebini yükler. Resmiy degil, LinkedIn ile bağlı degil.

## İmkânlar

Kodta tekşerildi:
- Eki sekmede de yazılarnı ilâve etmek / tüzetmek / silmek (tasdıq ile); etiketler, etiket boyunca süzgüç, qıdıruv (diakritikke ve büyük-kiçik arifke bakmadan), tarih boyunca tertiplev.
- Galereya: "Embed this post" iframe kodunı, `urn:li:activity|share:…` URN'ini yaki `-activity-<number>-` olğan paylaşım bağlantısını qabul eter; `https://www.linkedin.com/embed/feed/update/...` adresini yasar; başqa domenlerden adreslerni red eter.
- "M yazıdan N" sayğıcı, etiket başına yazı sayısı, müellif boyunca da tertiplev (A–Z).
- Faal sekmedeki süzülgen cedvelniñ Markdown ihracı; Arhiv yazılarında "Copy" tüymesi (metin, serlâva, bağlantı).
- Endi bar olğan bağlantını saqlağanda tenbi (ekinci basuvda yine saqlamaq mümkün).
- Klaviatura qısqa yolları: qıdıruv içün `/`, yañı yazı içün `n` (fokus metin quticığında olmağanda).
- Basma üslübi: yalñız Arhiv kartları, alât panelisiz basıla.
- Arhivge CSV ithali ("Load backup / CSV" tüymesi): metin sütunı mecburiy (`content`, `text`, `commentary` yaki `ShareCommentary`); ihtiyariy `url`/`link`/`ShareLink`, `author`, `title`, `date`, `tags`; `,` yaki `;` ayırıcı, tırnaq ışlığındaki saalar; tekrarlar (aynı bağlantı ve metin) ve metinsiz satırlar atlanıla, http(s) olmağan bağlantılar ğayrı itibar etilir. Notalarnı öz cedveliñizden yaki CSV ihracından top olaraq almaq içün faydalı.
- JSON yedek nusıhası (tüşürmek/yüklemek); ithalde yazılar tekşerile ve endi bar olğan `id`'li olğanları ğayrı itibar etile.
- Açıq/qara tema, 8 til (RO, EN, FR, IT, ES, PT, DE, HU).
- **Bütünlik jurnalı (2.0.0):** er Arhiv notası saqlanğanda SHA-256 barmaq izi ala, o yerli, heş zincirli jurnalğa yazıla. Kartlar "mühürlenğen" yaki "mühürlengennen soñ deñiştirilgen" köstere; "Integrity journal" diyalogı zincirni tekşere ve onıñ başını köstere. Markdown ihracında frontmatter ve er nota içün bütünlik satırı bar; JSON yedek nusıhası jurnalnı kiritir. Çek: brauzerge kirişi olğan er kes zincirni qayta yazabilir — küçlü isbat içün zincirniñ başını başqa yerde saqlañız.
- **Müellif boyunca zaman çizgisi (2.1.0):** "Timeline by author" tüymesi Arhiv notalarını müellif boyunca topla (diakritikke ve büyük-kiçik arifke bakmadan) ve er müellifniñ notalarını tarihiy tertipte köstere (paylaşım tarihi yaki paylaşım tarihi olmasa qoşulğan tarih). Faal qıdıruvnı ve etiketni ketire; müellifni bir basuv ile süzgüç olaraq qullanmaq mümkün.
- **Qıdıruv (2.1.0):** birqaç terim AND ile birleştirile ve müellif, serlâva, metin, nota, bağlantı ve etiketlerde tapıla (saqlağanıñız er şeyde tam metin).
- **Etiket idareçisi (2.2.0):** "Manage tags" tüymesi (etiket olğanda körüne) etiketniñ adını cari sekmeniñ bütün yazılarında deñiştire, yañı at endi qullanılğan olsa mevcut etiket ile birleştire yaki bütün yazılardan sile (tasdıq içün eki basuv; metin qala). Arhivde er deñiştirilgen yazı bütünlik jurnalında `edit` yazısını ala, şunıñ içün zincir sağlam qala ve mühürler yañı qala. Atlar: eñ çoq 60 işaret, vergülsiz. Etiketler erkin metin olaraq qala ve büyük-kiçik arifke duyğundır (`IT` ve `it` birleştirmegençe başqa). Faal etiket süzgüçi at deñiştirmesini ketire. 8 tilde interfeys metinleri (FR/IT/ES/PT/DE/HU maşina tercümesi). Etiketler, sayğıçlı süzgüç çipleri ve etiket qıdıruvı v1.x'ten berli bar edi.

## Qullanıcı rehberi

1. **Arhivde** "+" tüymesine basıñız, paylaşım metnini (mecburiy), ihtiyariy olaraq bağlantını, müellifni, serlâvanı, tarihni ve etiketlerni yapıştırıñız, soñra "Save".
2. **Galereyada** "+" tüymesine basıñız ve añlaşılğan paylaşımnıñ bağlantısını yaki "Embed this post" kodunı yapıştırıñız (LinkedIn'de: "…" tüymesi → "Embed this post").
3. Yazılarnı tapmaq içün qıdıruvnı, etiketlerni ve tertiplevni qullanıñız.
4. "Download backup" er şeyni bir JSON dosyasına saqlay; "Load backup" onı başqa brauzerde tikley.

## Mahremlik ve ağ

- Saqlav: `localStorage` (açarlar `lka_archive_v1`, `lka_gallery_v1`, `lka_theme_v1`, `lka_lang_v1`). Malümat brauzeriñizde qala; öz serverimiz ve statistika yoq. Saqlav bloklanğan olsa (hususiy rejim), ilova saqlağanda haber köstere.
- Haricî host: `www.linkedin.com`, **yalñız** Galereya sekmesinde, köstergen er paylaşım içün bir istek. "Hesapsız" "izlevsiz" demek degil: LinkedIn IP adresiñizni ve köstergen paylaşımnıñ adresini ala, o çerçevede öz cookie'lerini qoyabilir ve aynı brauzerde LinkedIn'ge kirgen olsañız, sizni tanıyabilir. Bunı istemeseñiz, yalñız Arhiv sekmesini qullanıñız.
- "Open original" bağlantıları yalñız basqanda, `noopener` ile açıla; yalñız `http(s)` bağlantıları qabul etile.
- Brauzer ruhsetleri: er hangi birini istemey.

## Çekler ve tenbiler

- Arhivdeki paylaşımlar başqalarnıñ şahsiy metinlerini ve malümatını kiritebilir ve müellif aqqı ile qorçalanğan; olarnı şahsiy qullanuv içün saqlañız ve qayta neşir etmezden evel LinkedIn Şartlarına ve şahsiy malümat qanunlarına riayet etiñiz.
- Galereya yalñız LinkedIn'niñ cebilemege izin berğenini köstere; silingen yaki hususiy paylaşımlar köstermeyler.
- Ceplemeniñ ögünden körünişi bu depoda real ağ ile sınalmadı; sınavlar LinkedIn çerçevesiniñ yerine yerli bir almaştırıcı qullandı.
- Çerçevenin sandbox'ı (`allow-scripts allow-same-origin allow-popups…`) ihtiyat çaresidir; bir cep doğru körünmese, evel bunı tekşeriñiz.
- **Müellif aqqı (2.1.0):** ilova endi müellif aqqı notasını köstere (alt qısım, yazı formı, zaman çizgisi): arhivlengen paylaşımlar müelliflerine aittir; olarnı şahsiy qullanuv içün saqlañız ve metinni qayta neşir etmezden yaki paylaşmazdan evel LinkedIn Şartlarını, müellifniñ razılığını ve şahsiy malümat qanunını tekşeriñiz. Bu nota malümattır, yuridik tavsiye degil.

## Yerli / oflayn qullanuv

`index.html` dosyasını tüşürip brauzerde açıñız. Arhiv sekmesi tam oflayn çalışa; Galereya internet talap eter.

## Tarih / Deñişiklikler jurnalı

### 2.2.0 — 2026-10-27
- Etiket idareçisi: cari sekmeniñ yazılarında etiketniñ adını deñiştirmek / birleştirmek / silmek, Arhivde jurnal yazıları ile. Yañı sınav: `tests/tags.test.mjs` (27 tekşerüv).

### 2.1.0 — 2026-10-27
- Müellif boyunca zaman çizgisi, çoq terimli tam metin qıdıruv, ilovada müellif aqqı notası, `CHANGELOG.md`. Evelki: v2.0.0.

### 1.2.3 — 2026-10-22
- fff-kit 1.1.4: tutunuv nişanları ve eñ az metin ölçüsi

### 1.2.2 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 600 000 tekrarlav, clickjacking'ten qorçalav

### 1.2.1 — 2026-10-22
- Galereya cepleri endi basqanda yüklene: ilovanı yaki Galereya sekmesini açmaq endi LinkedIn ile bağlanmay; er paylaşım yalñız "Load post" tüymesine basqanda yüklene (o vaqıt LinkedIn'niñ IP'ñizni körgeni aqqında not ile).
- Mobil: 12 px'ten kiçik metin yoq ve tutunuv nişanları eñ az 24 px (WCAG 2.5.8).

### 1.1.0 — 2026-10-14
- Malümat yedek nusıhası ve etiketlev (fff-kit).

### 12 oktyabr 2026 (v1.0.0)
- 1.0.0 — 2026-10-12: versiya ve soñki yañartma tarihi ilovada kösterile

### 11 oktyabr 2026 (üçünci yazı)
- Arhivge CSV ithali; ayırıcı ve sütunlarnı başlıqtan añlav, tekrarlarnı atlav ve 7 tilde haberler; ithal hata haberi endi CSV formatını da añdıra.

### 11 oktyabr 2026 (ekinci yazı)
- CSP siyaseti: `'unsafe-inline'` yerine heşli `script-src` (ilovada satır içi `on*` attributları yoqtı).
- Yañı imkânlar: Markdown ihracı, yazı kopiyası, sayğıç ve etiket başına sayılar, müellif boyunca tertiplev, tekrarlanğan bağlantı tenbisi, klaviatura qısqa yolları, basma üslübi; yañı metinler 7 tilniñ cümlesine tercime etildi.
- Ekran körüntisi yañartıldı ("Export Markdown" tüymesi, sayğıç ve "Copy" areketi).

### 11 oktyabr 2026
- Erişilebilirlik: asıl mazmun <main> içine alındı (axe: 0 qaide ihlâli).
- Boş yazını saqlağanda endi hata haberi ekran oqıyıcılar tarafından añdırılğan tenbi olaraq kösterile ve fokus "Content" saasına keçe.

## Lisenziya

MIT — [LICENSE](LICENSE) dosyasına baqıñız.

## Müellif

Alexio — Alexandru-Ionuț Chiuță, bağlantı: alexio@trom.tf

## Qırımtatarca hulâsa

LinkedIn paylaşımları içün bir dosyalı, resmiy olmağan defter: qol ile yapıştırılğan metin içün Arhiv sekmesi ve añlaşılğan paylaşımlarnı LinkedIn'niñ resmiy ceplev iframe'i vasıtasınen köstergen Galereya sekmesi. LinkedIn'den malümat cıymay ve onıñ API'sini qullanmay. Malümat localStorage'da saqlana; Galereya www.linkedin.com ile bağlana (o IP'ñizni ve paylaşım adresini kören). 8 interfeys tili, JSON yedek nusıhası, Markdown ihracı, yazı kopiyası, tekrarlanğan bağlantı tenbisi, klaviatura qısqa yolları (/ ve n), basma üslüb cedveli. Lisenziya: MIT (LICENSE'ge baqıñız).
