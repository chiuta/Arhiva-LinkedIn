# Arkivi dhe Galeria e LinkedIn — çaste të ruajtura, pa llogari

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · **Shqip** · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versioni:** 2.4.3 · **Përditësuar së fundi:** 2026-11-22

**Statusi:** i qëndrueshëm · **Jashtë linje:** i plotë për Arkivin; Galeria kërkon internet (ngarkon ngulitjen zyrtare të LinkedIn, vetëm pasi të shtypni "Ngarko postimin").

Gjuhët e ndërfaqes: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Një skedar i vetëm HTML ku mbani shënime lokale për postimet e LinkedIn (të kopjuara me dorë) dhe një galeri postimesh publike të shfaqura përmes ngulitjes zyrtare të LinkedIn.

**Aplikacioni live:** https://chiuta.github.io/Arhiva-LinkedIn/

![Screenshot](screenshot.en.png)

*(Pamja e ekranit përmban shënime shembull të shtuara për demonstrim.)*

## Çfarë është

Dy skeda: **Arkivi** (tekst, autor, lidhje, etiketa, të ngjitura nga ju nga postime që i keni parë tashmë) dhe **Galeria** (lidhja e një postimi publik të LinkedIn ose kodi "Embed this post", i shfaqur në një iframe zyrtar të LinkedIn). Aplikacioni nuk lidhet me LinkedIn, nuk nxjerr përmbajtje automatikisht dhe nuk përdor API-n e LinkedIn: gjithçka që shfaqet në Arkiv është ajo që keni ngjitur ju, ndërsa Galeria ngarkon vetëm ngulitjen që LinkedIn ofron publikisht. Jozyrtar, pa lidhje me LinkedIn.

## Veçoritë

Të verifikuara në kod:
- Shtim / ndryshim / fshirje (me konfirmim) e shënimeve, në të dyja skedat; etiketa, filtrim sipas etiketës, kërkim (pa dallim diakritikësh dhe shkronjash të mëdha/të vogla), renditje sipas datës.
- Galeria: pranon kodin iframe "Embed this post", një URN `urn:li:activity|share:…` ose një lidhje postimi që përmban `-activity-<numër>-`; ndërton adresën `https://www.linkedin.com/embed/feed/update/...`; adresat nga domene të tjera refuzohen.
- Numërues "N nga M shënime", numri i shënimeve për etiketë, renditje edhe sipas autorit (A–Z).
- Eksport në Markdown i listës së filtruar në skedën aktive; butoni "Kopjo" te shënimet e Arkivit (tekst, titull, lidhje).
- Paralajmërim kur ruhet një lidhje që ekziston tashmë (mund të ruhet prapë me shtypjen e dytë).
- Shkurtore tastiere: `/` për kërkim, `n` për një shënim të ri (kur fokusi nuk është në një fushë teksti).
- Stil printimi: printohen vetëm kartat e Arkivit, pa shiritin e veglave.
- Importim CSV në Arkiv (butoni "Ngarko kopjen rezervë / CSV"): kolona e tekstit është e detyrueshme (`content`, `text`, `commentary` ose `ShareCommentary`); opsionale `url`/`link`/`ShareLink`, `author`, `title`, `date`, `tags`; ndarës `,` ose `;`, fusha me thonjëza; dublikatat (e njëjta lidhje dhe tekst) dhe rreshtat pa tekst anashkalohen, ndërsa lidhjet që nuk janë http(s) shpërfillen. E dobishme për importim në masë të shënimeve nga tabela juaj ose nga një eksport CSV.
- Kopje rezervë JSON (shkarkim/ngarkim); gjatë importit, shënimet validohen dhe ato me një `id` ekzistuese shpërfillen.
- Temë e çelët/e errët, 8 gjuhë (RO, EN, FR, IT, ES, PT, DE, HU).
- **Regjistri i integritetit (2.0.0):** çdo shënim i Arkivit merr gjatë ruajtjes një shenjë gishti SHA-256, të regjistruar në një regjistër lokal me zinxhir hash-esh. Kartat shfaqin "vulosur" ose "ndryshuar pas vulosjes"; dialogu "Regjistri i integritetit" verifikon zinxhirin dhe tregon kokën e tij. Eksporti Markdown ka frontmatter dhe një rresht integriteti për çdo shënim; kopja rezervë JSON e përfshin regjistrin. Kufizim: kushdo që ka akses te shfletuesi mund ta rishkruajë zinxhirin — ruajeni kokën e zinxhirit diku tjetër për provë më të fortë.
- **Vija kohore sipas autorit (2.1.0):** butoni "Vija kohore sipas autorit" grupon shënimet e Arkivit sipas autorit (pa dallim diakritikësh dhe shkronjash të mëdha/të vogla) dhe liston shënimet e secilit autor në rend kronologjik (data e postimit, ose data e shtimit kur mungon data e postimit). Ndjek kërkimin dhe etiketën aktive, dhe një autor mund të aplikohet si filtër me një klikim.
- **Kërkimi (2.1.0):** disa terma kombinohen me AND dhe kërkohen te autori, titulli, teksti, shënimi, lidhja dhe etiketat (kërkim në tekst të plotë mbi gjithçka që keni ruajtur).
- **Menaxheri i etiketave (2.2.0):** butoni "Menaxho etiketat" (i dukshëm kur ka etiketa) riemërton një etiketë në të gjitha shënimet e skedës aktuale, e bashkon me një ekzistuese nëse emri i ri përdoret tashmë, ose e fshin nga të gjitha shënimet (dy klikime për konfirmim; teksti mbetet). Në Arkiv, çdo shënim i ndryshuar merr një regjistrim `edit` në regjistrin e integritetit, kështu zinxhiri mbetet i vlefshëm dhe vulat mbeten të përditësuara. Emrat: më së shumti 60 karaktere, pa presje. Etiketat janë ende tekst i lirë dhe e dallojnë shkronjën e madhe nga e vogla (`IT` dhe `it` janë të ndryshme derisa t'i bashkoni). Filtri aktiv i etiketës ndjek riemërtimin. Tekstet e ndërfaqes në 8 gjuhë (FR/IT/ES/PT/DE/HU përkthyer automatikisht). Etiketat, çipat e filtrit me numërues dhe kërkimi sipas etiketës ekzistonin tashmë qysh nga v1.x.

## Udhëzues përdorimi

1. Te **Arkivi**, shtypni "+", ngjitni tekstin e postimit (i detyrueshëm), opsionalisht lidhjen, autorin, titullin, datën dhe etiketat, pastaj "Ruaj".
2. Te **Galeria**, shtypni "+" dhe ngjitni lidhjen e postimit publik ose kodin nga "Embed this post" (në LinkedIn: butoni "…" → "Embed this post").
3. Përdorni kërkimin, etiketat dhe renditjen për të gjetur shënime.
4. "Shkarko kopjen rezervë" ruan gjithçka në një skedar JSON; "Ngarko kopjen rezervë" e rikthen në një shfletues tjetër.

## Privatësia dhe rrjeti

- Ruajtja: `localStorage` (çelësat `lka_archive_v1`, `lka_gallery_v1`, `lka_theme_v1`, `lka_lang_v1`). Të dhënat mbeten në shfletuesin tuaj; nuk ka server tonin dhe nuk ka statistika. Nëse ruajtja është e bllokuar (mënyra private), aplikacioni shfaq një mesazh gjatë ruajtjes.
- Hosti i jashtëm: `www.linkedin.com`, **vetëm** në skedën Galeria, një kërkesë për çdo postim të shfaqur. "Pa llogari" nuk do të thotë "pa gjurmim": LinkedIn merr adresën tuaj IP dhe adresën e postimit të shfaqur, mund të vendosë cookie-t e veta brenda atij kuadri dhe, nëse jeni i identifikuar në LinkedIn në të njëjtin shfletues, mund t'ju njohë. Nëse nuk e doni këtë, përdorni vetëm skedën Arkivi.
- Lidhjet "Hap origjinalin" hapen vetëm me klikim, me `noopener`; pranohen vetëm lidhje `http(s)`.
- Lejet e shfletuesit: nuk kërkon asnjë.

## Kufizime dhe paralajmërime

- Postimet në Arkiv mund të përmbajnë tekste dhe të dhëna personale të të tjerëve dhe mbrohen nga e drejta e autorit; mbajini për përdorim personal dhe respektoni Kushtet e LinkedIn dhe legjislacionin për të dhënat personale përpara se t'i ripublikoni.
- Galeria shfaq vetëm atë që LinkedIn lejon të ngulitet; postimet e fshira ose private nuk shfaqen.
- Pamja paraprake e ngulitjes nuk mund të testohej me një rrjet real në këtë depo; testet përdorën një zëvendësues lokal të kuadrit të LinkedIn.
- Sandbox-i i kuadrit (`allow-scripts allow-same-origin allow-popups…`) është një masë paraprake; nëse një ngulitje nuk shfaqet saktë, kjo është gjëja e parë që duhet kontrolluar.
- **E drejta e autorit (2.1.0):** aplikacioni tani shfaq një shënim për të drejtën e autorit (fund faqeje, formulari i shënimit, vija kohore): postimet e arkivuara u përkasin autorëve të tyre; mbajini për përdorim personal dhe kontrolloni Kushtet e LinkedIn, pëlqimin e autorit dhe ligjin për të dhënat personale përpara se të ripublikoni ose ndani një tekst. Ky shënim është informacion, jo këshillë ligjore.

## Përdorimi lokal / jashtë linje

Shkarkoni `index.html` dhe hapeni në një shfletues. Skeda Arkivi funksionon plotësisht jashtë linje; Galeria kërkon internet.

## Historiku / Regjistri i ndryshimeve

### 2.2.0 — 2026-10-27
- Menaxheri i etiketave: riemërtim / bashkim / fshirje e një etikete në shënimet e skedës aktuale, me regjistrime në regjistrin e Arkivit. Test i ri: `tests/tags.test.mjs` (27 kontrolle).

### 2.1.0 — 2026-10-27
- Vija kohore sipas autorit, kërkim në tekst të plotë me disa terma, shënim për të drejtën e autorit brenda aplikacionit, `CHANGELOG.md`. Më parë: v2.0.0.

### 1.2.3 — 2026-10-22
- fff-kit 1.1.4: objektiva prekjeje dhe madhësi minimale e tekstit

### 1.2.2 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 me 600 000 përsëritje, mbrojtje kundër clickjacking

### 1.2.1 — 2026-10-22
- Ngulitjet e Galerisë tani ngarkohen me klikim: hapja e aplikacionit ose e skedës Galeria nuk kontakton më LinkedIn; çdo postim ngarkohet vetëm kur shtypni "Ngarko postimin" (me një shënim se LinkedIn atëherë e sheh IP-në tuaj).
- Celular: asnjë tekst nën 12 px dhe objektiva prekjeje të paktën 24 px (WCAG 2.5.8).

### 1.1.0 — 2026-10-14
- Kopje rezervë e të dhënave dhe etiketim (fff-kit).

### 12 tetor 2026 (v1.0.0)
- 1.0.0 — 2026-10-12: versioni dhe data e përditësimit të fundit shfaqen në aplikacion

### 11 tetor 2026 (hyrja e tretë)
- Importim CSV në Arkiv, me zbulim të ndarësit dhe të kolonave nga kreu, anashkalim të dublikatave dhe mesazhe në 7 gjuhët; mesazhi i gabimit të importit tani përmend edhe formatin CSV.

### 11 tetor 2026 (hyrja e dytë)
- Politika CSP: `script-src` me hash në vend të `'unsafe-inline'` (aplikacioni nuk kishte atribute `on*` brenda kodit).
- Veçori të reja: eksport Markdown, kopjim i shënimit, numërues dhe numra për etiketë, renditje sipas autorit, paralajmërim për lidhje dublikatë, shkurtore tastiere, stil printimi; tekstet e reja janë përkthyer në të 7 gjuhët.
- Pamja e ekranit u përditësua (butoni "Export Markdown", numëruesi dhe veprimi "Kopjo").

### 11 tetor 2026
- Aksesueshmëria: përmbajtja kryesore është e mbështjellë në <main> (axe: 0 shkelje).
- Ruajtja e një shënimi bosh tani shfaq mesazhin e gabimit si alarm të njoftuar nga lexuesit e ekranit dhe e kalon fokusin te fusha "Përmbajtja".

## Licenca

MIT — shihni skedarin [LICENSE](LICENSE).

## Autori

Alexio — Alexandru-Ionuț Chiuță, kontakt: alexio@trom.tf

## Përmbledhje në anglisht

Një fletore jozyrtare me një skedar të vetëm për postimet e LinkedIn: një skedë Arkivi për tekstin që ngjitni me dorë dhe një skedë Galeria që shfaq postime publike përmes iframe-it zyrtar të ngulitjes së LinkedIn. Nuk nxjerr të dhëna nga LinkedIn dhe nuk përdor API-n e tij. Të dhënat ruhen në localStorage; Galeria kontakton www.linkedin.com (që sheh IP-në tuaj dhe adresën e postimit). 8 gjuhë të ndërfaqes, kopje rezervë JSON, eksport Markdown, kopjim shënimi, paralajmërim për lidhje dublikatë, shkurtore tastiere (/ dhe n), stilfletë printimi. Licenca: MIT (shihni LICENSE).
