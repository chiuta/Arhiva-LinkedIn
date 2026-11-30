# Archivum et Pinacotheca LinkedIn — momenta servata, sine ratione

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · **Latina**

**Versio:** 2.4.3 · **Ultima renovatio:** 2026-11-22

**Status:** stabilis · **Sine rete:** plene pro Archivo; Pinacotheca interrete eget (inserta officialia LinkedIn onerat, solum postquam "Onera nuntium" premis).

Linguae interfaciei: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Unum fasciculum HTML in quo notas locales de nuntiis LinkedIn (manu exscriptis) servas, et pinacothecam nuntiorum publicorum per insertum officiale LinkedIn expositorum.

**Applicatio viva:** https://chiuta.github.io/Arhiva-LinkedIn/

![Screenshot](screenshot.en.png)

*(Imago scaenae exempla adiecta ad demonstrationem continet.)*

## Quid sit

Duae tabulae: **Archivum** (textus, auctor, nexus, notae, a te inserta ex nuntiis quos iam vidisti) et **Pinacotheca** (nexus nuntii publici LinkedIn aut codex "Embed this post", in iframe officiali LinkedIn expositus). Applicatio cum LinkedIn non coniungitur, contentum non extrahit, API LinkedIn non adhibet: omnia quae in Archivo apparent sunt ea quae inseruisti, et Pinacotheca solum insertum onerat quod LinkedIn publice praebet. Non officialis, cum LinkedIn non coniuncta.

## Facultates

In codice comprobatae:
- Adde / muta / dele (cum confirmatione) inscriptiones, in utraque tabula; notae, filtratio per notam, quaestio (sine discrimine signorum diacriticorum et litterarum maiorum minorumve), ordinatio per diem.
- Pinacotheca: codicem iframe "Embed this post", URN `urn:li:activity|share:…` aut nexum nuntii `-activity-<numerus>-` continentem accipit; inscriptionem `https://www.linkedin.com/embed/feed/update/...` aedificat; inscriptiones ex aliis dominiis repudiantur.
- Numerator "N ex M inscriptionibus", numerus inscriptionum per notam, ordinatio etiam per auctorem (A–Z).
- Exportatio in Markdown indicis filtrati in tabula activa; bulla "Exscribe" apud inscriptiones Archivi (textus, titulus, nexus).
- Monitio cum nexus iam exstans servatur (iterum premendo tamen servari potest).
- Compendia claviaturae: `/` ad quaestionem, `n` ad novam inscriptionem (cum focus non est in campo textus).
- Stilus impressionis: solae chartae Archivi imprimuntur, sine fascia instrumentorum.
- Importatio CSV in Archivum (bulla "Onera exemplar tutelare / CSV"): columna textus necessaria est (`content`, `text`, `commentary` aut `ShareCommentary`); optionalia `url`/`link`/`ShareLink`, `author`, `title`, `date`, `tags`; separator `,` aut `;`, campi inter virgulas duplices; duplicata (idem nexus et textus) et lineae sine textu praetereuntur, nexus autem non http(s) neglegentur. Utilis ad notas ex tua tabula aut ex exportatione CSV acervatim importandas.
- Exemplar tutelare JSON (depositio/impositio); in importatione inscriptiones probantur et eae cum `id` iam exstanti neglegentur.
- Thema clarum/obscurum, 8 linguae (RO, EN, FR, IT, ES, PT, DE, HU).
- **Diarium integritatis (2.0.0):** omnis nota Archivi in servando digitum SHA-256 accipit, in diario locali catena hashium coniuncto inscriptum. Chartae "signatum" aut "post signaturam mutatum" ostendunt; dialogus "Diarium integritatis" catenam verificat et caput eius ostendit. Exportatio Markdown frontmatter et lineam integritatis pro singulis notis habet; exemplar tutelare JSON diarium includit. Limitatio: quisquis aditum ad navigatrum habet catenam rescribere potest — caput catenae alibi serva ad probationem firmiorem.
- **Linea temporis per auctorem (2.1.0):** bulla "Linea temporis per auctorem" notas Archivi per auctorem congregat (sine discrimine signorum diacriticorum et litterarum maiorum minorumve) et notas cuiusque auctoris ordine chronologico enumerat (dies nuntii, aut dies additionis cum dies nuntii deest). Quaestionem et notam activam sequitur, et auctor uno ictu ut filtrum applicari potest.
- **Quaestio (2.1.0):** plures termini per AND coniunguntur et in auctore, titulo, textu, nota, nexu et notis quaeruntur (quaestio plenotextualis in omnibus quae servasti).
- **Administrator notarum (2.2.0):** bulla "Administra notas" (visibilis cum notae exstant) notam in omnibus inscriptionibus tabulae currentis renominat, cum exstanti coniungit si nomen novum iam adhibetur, aut ex omnibus inscriptionibus delet (duo ictus ad confirmandum; textus manet). In Archivo omnis inscriptio mutata recordationem `edit` in diario integritatis accipit, ita catena valida manet et sigilla recentia. Nomina: ad summum 60 signa, sine commatibus. Notae adhuc textus liber sunt et inter litteras maiores minoresque distinguunt (`IT` et `it` diversae sunt donec coniungas). Filtrum notae activum renominationem sequitur. Textus interfaciei in 8 linguis (FR/IT/ES/PT/DE/HU machina translati). Notae, bullae filtri cum numeris et quaestio per notas iam inde a v1.x exstabant.

## Ductus usus

1. In **Archivo** preme "+", insere textum nuntii (necessarium), si vis nexum, auctorem, titulum, diem et notas, deinde "Serva".
2. In **Pinacotheca** preme "+" et insere nexum nuntii publici aut codicem ex "Embed this post" (in LinkedIn: bulla "…" → "Embed this post").
3. Quaestione, notis et ordinatione utere ad inscriptiones inveniendas.
4. "Depone exemplar tutelare" omnia in fasciculo JSON servat; "Onera exemplar tutelare" in alio navigatro restituit.

## Secretum et rete

- Repositio: `localStorage` (claves `lka_archive_v1`, `lka_gallery_v1`, `lka_theme_v1`, `lka_lang_v1`). Data in navigatro tuo manent; nullus est noster ipsorum servitor nullaeque statisticae. Si repositio impeditur (modus privatus), applicatio in servando nuntium ostendit.
- Hospes externus: `www.linkedin.com`, **solum** in tabula Pinacotheca, una petitio pro quoque nuntio exposito. "Sine ratione" non significat "sine investigatione": LinkedIn inscriptionem IP tuam et inscriptionem nuntii expositi accipit, crustula sua in illo quadro ponere potest et, si in eodem navigatro in LinkedIn ingressus es, te agnoscere potest. Si hoc non vis, solam tabulam Archivi utere.
- Nexus "Aperi originale" solum ictu aperiuntur, cum `noopener`; nexus tantum `http(s)` accipiuntur.
- Permissiones navigatri: nullas petit.

## Limites et monita

- Nuntii in Archivo textus et data personalia aliorum continere possunt et iure auctoris tuentur; ad usum privatum serva et Condiciones LinkedIn legesque de datis personalibus observa antequam eos iterum edas.
- Pinacotheca solum ea ostendit quae LinkedIn inseri sinit; nuntii deleti aut privati non ostenduntur.
- Praevisio inserti cum rete vero in hoc repositorio probari non potuit; probationes vicario locali quadri LinkedIn usae sunt.
- Sandbox quadri (`allow-scripts allow-same-origin allow-popups…`) cautio est; si insertum recte non ostenditur, hoc primum inspiciendum est.
- **Ius auctoris (2.1.0):** applicatio nunc notam de iure auctoris ostendit (pes paginae, formula inscriptionis, linea temporis): nuntii archivati auctoribus suis pertinent; ad usum privatum serva et Condiciones LinkedIn, consensum auctoris et ius de datis personalibus inspice antequam textum iterum edas aut communices. Haec nota informatio est, non consilium iuridicum.

## Usus localis / sine rete

Depone `index.html` et in navigatro aperi. Tabula Archivi plene sine rete operatur; Pinacotheca interrete eget.

## Historia / Index mutationum

### 2.2.0 — 2026-10-27
- Administrator notarum: renominare / coniungere / delere notam in inscriptionibus tabulae currentis, cum recordationibus diarii in Archivo. Nova probatio: `tests/tags.test.mjs` (27 verificationes).

### 2.1.0 — 2026-10-27
- Linea temporis per auctorem, quaestio plenotextualis cum pluribus terminis, nota de iure auctoris in applicatione, `CHANGELOG.md`. Antea: v2.0.0.

### 1.2.3 — 2026-10-22
- fff-kit 1.1.4: scopi tactus et magnitudo textus minima

### 1.2.2 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 cum 600 000 iterationibus, tutela contra clickjacking

### 1.2.1 — 2026-10-22
- Inserta Pinacothecae nunc ictu onerantur: aperire applicationem aut tabulam Pinacothecae LinkedIn iam non contingit; quisque nuntius solum cum "Onera nuntium" premis oneratur (cum nota LinkedIn tunc IP tuam videre).
- In telephono mobili: nullus textus infra 12 px et scopi tactus saltem 24 px (WCAG 2.5.8).

### 1.1.0 — 2026-10-14
- Exemplar tutelare datorum et titulatio (fff-kit).

### 12 Octobris 2026 (v1.0.0)
- 1.0.0 — 2026-10-12: versio et dies ultimae renovationis in applicatione ostenduntur

### 11 Octobris 2026 (inscriptio tertia)
- Importatio CSV in Archivum, cum separatoris et columnarum ex capite detectione, duplicatorum praetermissione et nuntiis in 7 linguis; nuntius erroris importationis nunc etiam formam CSV commemorat.

### 11 Octobris 2026 (inscriptio secunda)
- Norma CSP: `script-src` cum hashio pro `'unsafe-inline'` (applicatio attributa `on*` in linea non habebat).
- Facultates novae: exportatio Markdown, exscriptio inscriptionis, numerator et numeri per notam, ordinatio per auctorem, monitio de nexu duplicato, compendia claviaturae, stilus impressionis; textus novi in omnes 7 linguas translati sunt.
- Imago scaenae renovata (bulla "Export Markdown", numerator et actio "Exscribe").

### 11 Octobris 2026
- Accessibilitas: contentum principale in <main> involutum est (axe: 0 violationes).
- Servare inscriptionem vacuam nunc nuntium erroris ut monitum a lectoribus scaenae enuntiatum ostendit et focum ad campum "Contentum" transfert.

## Licentia

MIT — vide fasciculum [LICENSE](LICENSE).

## Auctor

Alexio — Alexandru-Ionuț Chiuță, contactus: alexio@trom.tf

## Summarium Anglicum

Codicillus non officialis in uno fasciculo pro nuntiis LinkedIn: tabula Archivi pro textu quem manu inseris, et tabula Pinacothecae quae nuntios publicos per iframe inserti officialis LinkedIn ostendit. LinkedIn non extrahit nec API eius utitur. Data in localStorage servantur; Pinacotheca www.linkedin.com contingit (quod IP tuam et inscriptionem nuntii videt). 8 linguae interfaciei, exemplar tutelare JSON, exportatio Markdown, exscriptio inscriptionis, monitio de nexu duplicato, compendia claviaturae (/ et n), stilus impressionis. Licentia: MIT (vide LICENSE).
