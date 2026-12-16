# Arhiva thaj Galeria LinkedIn — lashardine momenturi, bi kontosko

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · **Romani čhib** · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versia:** 2.4.3 · **Antuni nevkerdi data:** 2026-11-22

**Stari:** stabili · **Offline:** sasti pe Arhiva; i Galeria kamel internet (ankalel o oficialo embed le LinkedIn-esko, numai kana ashares „Load post“).

Ćhiba e interfaćako: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Jekh HTML file kaj ćhivesa lokale notițe pe posturi le LinkedIn-esko (kopiime anda vast) thaj jekh galeria e publike posturenqiri, sikade prekal o oficialo embed le LinkedIn-esko.

**Aplikacia ando trajo:** https://chiuta.github.io/Arhiva-LinkedIn/

![Screenshot](screenshot.en.png)

*(O screenshot ažutisarel exemplurja ćhivde vaś demonstracia.)*

## So si

Duj tabi: **Arhiva** (teksto, autoro, linko, tag-urja, ćhivde tyare anda posturi save dićhyan pe len) thaj **Galeria** (o linko le publiko post le LinkedIn-esko vaj o kodo „Embed this post“, sikado ande oficialo iframe le LinkedIn-esko). I aplikacia na ladzharel pe LinkedIn, na lel kontentos pe automat thaj na use-isarel o API le LinkedIn-esko: sa so si ando Arhiva si so ćhivyan tu, thaj i Galeria ankalel numai o embed so o LinkedIn del les publikones. Neoficialo, na si phandado le LinkedIn-esa.

## Funkcie

Verificime ando kodo:
- Čhivdipe / korigipe / mudaripe (le konfirmaciasa) le intrărilenqo, ande duj tabi; tag-urja, filtrul pe tag, rodipe (bi diakritiqe thaj bi diferența mare/cikni), sortipe pal data.
- Galeria: lel o iframe kodo „Embed this post“, jekh URN `urn:li:activity|share:…` vaj jekh linko le postosko kaj si `-activity-<number>-`; kerel i adresa `https://www.linkedin.com/embed/feed/update/...`; adresurja anda aver domenurja si sikade avri.
- Numeratori „N anda M intrări“, numaro le intrărilenqo pe tag, sortipe vi pal autoro (A–Z).
- Eksport Markdown le filtrime listako ando aktivo tab; buton „Copy“ pe intrări le Arhivako (teksto, titlu, linko).
- Avertisment kana ćhives jekh linko kaj si dija (šaj ćhives les vi kana ashares dujto data).
- Skurtaturi le klaviaturako: `/` vaś rodipe, `n` vaś nevi intrare (kana o fokus na si ande jekh tekstoski kutija).
- Stilo vaś printipe: printil numai e kartiqe le Arhivako, bi i bara le instrumenturenqiri.
- Import CSV ando Arhiva (buton „Load backup / CSV“): i kolona le tekstosqiri si obligatorie (`content`, `text`, `commentary` vaj `ShareCommentary`); opționale `url`/`link`/`ShareLink`, `author`, `title`, `date`, `tags`; separatori `,` vaj `;`, ćhetani kutije ande ghilimele; duplikaturja (o ćhidlo linko thaj teksto) thaj e rândurja bi teksto si ćhorde, thaj e linkurja save na si http(s) si ignorime. Kamlo vaś import mashkar but notițe anda tyiro tabel vaj anda jekh CSV eksport.
- Backup JSON (tele/opre); kana importil, e intrări si validime thaj kala save si len jekh `id` kaj si dija si ignorime.
- Tema ćhamli/kali, 8 ćhiba (RO, EN, FR, IT, ES, PT, DE, HU).
- **Jurnal e integritetoski (2.0.0):** sakaj notița le Arhivako lel jekh amprenta SHA-256 kana ashaves la, ćhivdi ande jekh lokalo jurnal le hash-ćhandosa. E kartiqe sikaven „pećatime“ vaj „ćhindo pal o pećatuipe“; o dialog „Integrity journal“ verificil o ćhand thaj sikavel lesko ćhoro. O eksport Markdown si les frontmatter thaj jekh rând integritetoski pe sakaj notița; o backup JSON si les o jurnal. Limita: sako save si les access ko browser šaj pherrel o ćhand — ćhiv o ćhoro le ćhandosko varekaj aver vaś buxlo dokazo.
- **Timeline pal autoro (2.1.0):** o buton „Timeline by author“ grupil e notițe le Arhivako pal autoro (bi diakritiqe thaj bi diferența mare/cikni) thaj liľil e notițe sakone autoroske ando hronologiko rând (data le postosko, vaj data kana ćhivdi si, kana naj data le postosko). Phirel pala o aktivo rodipe thaj tag, thaj jekh autoro šaj ćhivel pe sar filtrul jekhe klikosa.
- **Rodipe (2.1.0):** buteder termenurja si jungime le AND-esa thaj si rodine ande autoro, titlu, teksto, nota, linko thaj tag-urja (rodipe ande sa o teksto pe sa so lashardan).
- **Manager le tag-urenqo (2.2.0):** o buton „Manage tags“ (dikhlo kana si tag-urja) ćhivel aver anav jekhe tag-eske ande sa e intrări le akanutne tabosqe, jungil les ande jekh kaj si dija te o nevo anav si dija ušťardo, vaj mudarel les anda sa e intrări (duj klikuri vaś konfirmacia; o teksto ačhol). Ando Arhiva, sakaj intrare ćhindi lel jekh zapis `edit` ando jurnal e integritetoski, kaj o ćhand ačhol valido thaj e pećatur ačhon aktualne. Anava: maj but 60 karaktere, bi virgule. E tag-urja si ualo free teksto thaj diferencin e mare thaj cikne (`IT` thaj `it` si diferenta ji kana jungis len). O aktivo filtrul pe tag phirel pala o aver anav. Teksturja e interfaćake ande 8 ćhiba (FR/IT/ES/PT/DE/HU — kerde mašinaha). E tag-urja, e chip-urja le filtrurenqe le numeratorurenca thaj o rodipe pe tag-urja sas dija katar v1.x.

## Ghid le userosko

1. Ando **Arhiva**, ashar „+“, ćhiv o teksto le postosko (obligatorio), opțional o linko, autoro, titlu, data thaj tag-urja, tegani „Save“.
2. Ando **Galeria**, ashar „+“ thaj ćhiv o linko le publiko postosko vaj o kodo anda „Embed this post“ (ko LinkedIn: o buton „…“ → „Embed this post“).
3. Use-isar o rodipe, e tag-urja thaj o sortipe te arakhes e intrări.
4. „Download backup“ ćhivel sa ande jekh JSON file; „Load backup“ pherrel les ando aver browser.

## Privatitate thaj rețea

- Ćhivdipe: `localStorage` (cheile `lka_archive_v1`, `lka_gallery_v1`, `lka_theme_v1`, `lka_lang_v1`). E datenqe ačhon ando tyiro browser; naj amaro server thaj naj statistike. Te o ćhivdipe si phandlo (privat mod), i aplikacia sikavel jekh mesaj kana ćhives.
- Avrutni host: `www.linkedin.com`, **numai** ando tab Galeria, jekh cerere vaś sakaj sikado post. „Bi kontosko“ na vakeril „bi urmaripe“: o LinkedIn lel i IP adresa tyiri thaj i adresa le sikade postosqiri, šaj ćhivel pesqe cookie-urja andre kodo frame thaj, te san ladzhime ko LinkedIn ande kodo browser, šaj te pheneltyi. Te na kames kado, use-isar numai o tab Arhiva.
- E linkurja „Open original“ phundrin pe numai pe klik, le `noopener`-esa; si lime numai linkurja `http(s)`.
- Permisie le browseroske: na manglel khanči.

## Limite thaj avertismentura

- E postura andi Arhiva šaj ažutisaren personale teksturja thaj date aver manušenqe thaj si arakhle le autorosko drepturenca; ćhiv len vaś personalo use thaj respektuisar e Termenurja le LinkedIn-eskere thaj i legislatia pe personale date angla te publikuis len palpale.
- I Galeria sikavel numai so o LinkedIn muklel te si embed-uime; mudarde vaj privat postura na si sikade.
- O preview le embed-esko na sas testuime le reale rețeaua ande kadja repozitorie; e testurja use-isarde jekh lokalo substitut vaś o frame le LinkedIn-esko.
- O sandbox le frame-esko (`allow-scripts allow-same-origin allow-popups…`) si jekh precauție; te jekh embed na sikavel pe sar trebul, kava si o primo so te verifices.
- **Copyright (2.1.0):** i aplikacia sikavel akana jekh nota vaś copyright (footer, formularo le intrărako, timeline): e arhivime postura si le autorenqe; ćhiv len vaś personalo use thaj verifică e Termenurja le LinkedIn-eskere, o acordo le autorosko thaj i lege pe personale date angla te publikuis vaj te kes share jekh teksto. Kadja nota si informația, na juridikano ažutipe.

## Lokalo / offline use

Tele-ćhiv `index.html` thaj phundrav les ande browser. O tab Arhiva kerel buti sasto offline; i Galeria kamel internet.

## Istoria / Changelog

### 2.2.0 — 2026-10-27
- Manager le tag-urenqo: aver anav / jungipe / mudaripe jekhe tag-eske ande e intrări le akanutne tabosqe, le zapisurenca ando jurnal ando Arhiva. Nevo test: `tests/tags.test.mjs` (27 verificipe).

### 2.1.0 — 2026-10-27
- Timeline pal autoro, rodipe ande sa o teksto le buteder termenenca, nota vaś copyright ande aplikacia, `CHANGELOG.md`. Maj anglal: v2.0.0.

### 1.2.3 — 2026-10-22
- fff-kit 1.1.4: zonurja vaś tuš thaj minimalo baro le tekstoski

### 1.2.2 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 600.000 iteracie, arakhipe anglal clickjacking

### 1.2.1 — 2026-10-22
- E embed-urja le Galeriako si akana pe klik: kana phundraves i aplikacia vaj o tab Galeria na sikavel pe maj but ko LinkedIn; sakaj post ankalel pe numai kana ashares „Load post“ (jekha notasa kaj o LinkedIn dićhel akana i IP).
- Mobil: naj teksto maj cikno decât 12 px thaj zonurja vaś tuš maj cikne 24 px (WCAG 2.5.8).

### 1.1.0 — 2026-10-14
- Backup thaj etichetipe le datenqo (fff-kit).

### 12 oktombri 2026 (v1.0.0)
- 1.0.0 — 2026-10-12: i versia thaj i data le palutne nevkeripeski si sikade ande aplikacia

### 11 oktombri 2026 (trito zapis)
- Import CSV ando Arhiva, le arakhipesa le separatorosko thaj le kolonenqo anda o header, ćhordipe le duplikatenqo thaj mesajurja ande 7 ćhiba; o mesaj vaś errori le importosko phenel akana vi o format CSV.

### 11 oktombri 2026 (dujto zapis)
- Politika CSP: `script-src` le hash-esa ando than le `'unsafe-inline'` (i aplikacia na sas les inline atributurja `on*`).
- Nevi funkcie: eksport Markdown, kopiipe le intrărako, numeratori thaj numaro pe tag, sortipe pal autoro, avertisment vaś duplikat linkurja, skurtaturi le klaviaturako, stilo vaś printipe; e neve teksturja si ćhiba ande sa e 7 ćhiba.
- Screenshot nevkerdo (o buton „Export Markdown“, o numeratori thaj i aktia „Copy“).

### 11 oktombri 2026
- Accesibilitate: o kreso kontentos si ćhivdo ande <main> (axe: 0 violacie).
- Kana ćhives jekh khuvli intrare, sikavel akana o mesaj vaś errori sar alertă kaj le ekranoskere citiťorurja phenen les thaj ćhivel o fokus pe o than „Content“.

## Licenca

MIT — dik o file [LICENSE](LICENSE).

## Autoro

Alexio — Alexandru-Ionuț Chiuță, kontakto: alexio@trom.tf

## Rezumato ande Romani ćhib

Jekh neoficialo notes ande jekh file vaś postura le LinkedIn-eskere: jekh tab Arhiva vaś teksto so ćhives pe vast, thaj jekh tab Galeria so sikavel publike postura prekal o oficialo embed iframe le LinkedIn-esko. Na lel date katar LinkedIn thaj na use-isarel o API lesko. E datenqe si ćhivde ando localStorage; i Galeria ladzharel pe le www.linkedin.com (kaj dićhel i IP tyiri thaj i adresa le postosqiri). 8 ćhiba vaś interfața, backup JSON, eksport Markdown, kopiipe le intrărako, avertisment vaś duplikat linko, skurtaturi le klaviaturako (/ thaj n), stylesheet vaś printipe. Licenca: MIT (dik LICENSE).
