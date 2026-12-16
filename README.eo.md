# Arkivo kaj Galerio de LinkedIn — konservitaj momentoj, sen konto

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · **Esperanto** · [Latina](README.la.md)

**Versio:** 2.4.3 · **Laste ĝisdatigita:** 2026-11-22

**Stato:** stabila · **Senrete:** plene por la Arkivo; la Galerio bezonas interreton (ĝi ŝargas la oficialan enkonstruon de LinkedIn, nur post kiam vi premas "Ŝargi afiŝon").

Interfacaj lingvoj: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Unu sola HTML-dosiero, en kiu vi konservas lokajn notojn pri LinkedIn-afiŝoj (permane kopiitaj) kaj galerion de publikaj afiŝoj montrataj per la oficiala enkonstruo de LinkedIn.

**Vivanta aplikaĵo:** https://chiuta.github.io/Arhiva-LinkedIn/

![Screenshot](screenshot.en.png)

*(La ekrankopio enhavas ekzemplajn enskribojn aldonitajn por pruvo.)*

## Kio ĝi estas

Du langetoj: **Arkivo** (teksto, aŭtoro, ligilo, etikedoj, algluitaj de vi el afiŝoj, kiujn vi jam vidis) kaj **Galerio** (la ligilo de publika LinkedIn-afiŝo aŭ la kodo "Embed this post", montrata en oficiala iframe de LinkedIn). La aplikaĵo ne konektiĝas al LinkedIn, ne ĉerpas enhavon aŭtomate kaj ne uzas la API de LinkedIn: ĉio, kio aperas en la Arkivo, estas tio, kion vi algluis, kaj la Galerio ŝargas nur la enkonstruon, kiun LinkedIn publike proponas. Neoficiala, senrilata al LinkedIn.

## Funkcioj

Kontrolitaj en la kodo:
- Aldoni / redakti / forigi (kun konfirmo) enskribojn, en ambaŭ langetoj; etikedoj, filtrado laŭ etikedo, serĉo (senatenta al supersignoj kaj majuskloj), ordigo laŭ dato.
- Galerio: akceptas la iframe-kodon "Embed this post", URN `urn:li:activity|share:…` aŭ afiŝan ligilon enhavantan `-activity-<numero>-`; konstruas la adreson `https://www.linkedin.com/embed/feed/update/...`; adresoj el aliaj domajnoj estas rifuzataj.
- Kalkulilo "N el M enskriboj", nombro de enskriboj por etikedo, ordigo ankaŭ laŭ aŭtoro (A–Z).
- Eksporto al Markdown de la filtrita listo en la aktiva langeto; butono "Kopii" ĉe la enskriboj de la Arkivo (teksto, titolo, ligilo).
- Averto dum konservado de jam ekzistanta ligilo (eblas tamen konservi ĝin per dua premo).
- Klavaraj ŝparvojoj: `/` por serĉo, `n` por nova enskribo (kiam la fokuso ne estas en tekstokampo).
- Presa stilo: nur la kartoj de la Arkivo estas presataj, sen la ilobreto.
- Enporto de CSV en la Arkivon (butono "Ŝargi savkopion / CSV"): la tekstokolumno estas deviga (`content`, `text`, `commentary` aŭ `ShareCommentary`); nedevigaj `url`/`link`/`ShareLink`, `author`, `title`, `date`, `tags`; apartigilo `,` aŭ `;`, citilaj kampoj; duoblaĵoj (sama ligilo kaj teksto) kaj linioj sen teksto estas preterlasataj, kaj ligiloj ne-http(s) estas ignorataj. Utila por amasa enporto de notoj el via propra kalkultabelo aŭ el CSV-eksporto.
- JSON-savkopio (elŝuto/alŝuto); dum enporto la enskriboj estas validigataj kaj tiuj kun jam ekzistanta `id` estas ignorataj.
- Hela/malhela etoso, 8 lingvoj (RO, EN, FR, IT, ES, PT, DE, HU).
- **Integreca ĵurnalo (2.0.0):** ĉiu Arkiva noto ricevas dum konservado SHA-256-fingrospuron, registritan en loka ĵurnalo ĉenita per haketoj. La kartoj montras "sigelita" aŭ "modifita post sigelo"; la dialogo "Integreca ĵurnalo" kontrolas la ĉenon kaj montras ĝian kapon. La Markdown-eksporto havas frontmatter kaj integrecan linion por ĉiu noto; la JSON-savkopio inkluzivas la ĵurnalon. Limigo: ĉiu, kiu havas aliron al la retumilo, povas reskribi la ĉenon — konservu la ĉenkapon aliloke por pli forta pruvo.
- **Templinio laŭ aŭtoro (2.1.0):** la butono "Templinio laŭ aŭtoro" grupigas la Arkivajn notojn laŭ aŭtoro (senatente al supersignoj kaj majuskloj) kaj listigas la notojn de ĉiu aŭtoro kronologie (dato de afiŝo, aŭ dato de aldono kiam la dato de afiŝo mankas). Ĝi sekvas la aktivan serĉon kaj etikedon, kaj aŭtoro povas esti aplikita kiel filtrilo per unu klako.
- **Serĉo (2.1.0):** pluraj terminoj estas kombinataj per AND kaj serĉataj en aŭtoro, titolo, teksto, noto, ligilo kaj etikedoj (plenteksta serĉo sur ĉio, kion vi konservis).
- **Etikeda administrilo (2.2.0):** la butono "Administri etikedojn" (videbla kiam etikedoj ekzistas) renomas etikedon en ĉiuj enskriboj de la nuna langeto, kunfandas ĝin kun ekzistanta se la nova nomo jam estas uzata, aŭ forigas ĝin el ĉiuj enskriboj (du klakoj por konfirmi; la teksto restas). En la Arkivo, ĉiu modifita enskribo ricevas `edit`-registron en la integreca ĵurnalo, tiel la ĉeno restas valida kaj la sigeloj aktualaj. Nomoj: maksimume 60 signoj, sen komoj. Etikedoj restas libera teksto kaj distingas majusklojn (`IT` kaj `it` estas malsamaj ĝis vi kunfandas ilin). La aktiva etikeda filtrilo sekvas renomadon. Interfacaj tekstoj en 8 lingvoj (FR/IT/ES/PT/DE/HU maŝine tradukitaj). Etikedoj, filtrilaj ĉipoj kun kalkuloj kaj etikeda serĉo jam ekzistis ekde v1.x.

## Gvidilo por uzado

1. En **Arkivo**, premu "+", algluu la afiŝan tekston (deviga), laŭvole la ligilon, aŭtoron, titolon, daton kaj etikedojn, poste "Konservi".
2. En **Galerio**, premu "+" kaj algluu la ligilon de la publika afiŝo aŭ la kodon el "Embed this post" (en LinkedIn: la butono "…" → "Embed this post").
3. Uzu serĉon, etikedojn kaj ordigon por trovi enskribojn.
4. "Elŝuti savkopion" konservas ĉion en JSON-dosiero; "Ŝargi savkopion" restarigas ĝin en alia retumilo.

## Privateco kaj reto

- Konservado: `localStorage` (ŝlosiloj `lka_archive_v1`, `lka_gallery_v1`, `lka_theme_v1`, `lka_lang_v1`). La datumoj restas en via retumilo; ne ekzistas propra servilo kaj ne ekzistas statistiko. Se la konservado estas blokita (privata reĝimo), la aplikaĵo montras mesaĝon dum konservado.
- Ekstera gastiganto: `www.linkedin.com`, **nur** en la langeto Galerio, unu peto por ĉiu montrata afiŝo. "Sen konto" ne signifas "sen spurado": LinkedIn ricevas vian IP-adreson kaj la adreson de la montrata afiŝo, povas meti proprajn kuketojn en tiu kadro kaj, se vi estas ensalutinta en LinkedIn en la sama retumilo, povas rekoni vin. Se vi ne volas tion, uzu nur la langeton Arkivo.
- La ligiloj "Malfermi originalon" malfermiĝas nur per klako, kun `noopener`; nur `http(s)`-ligiloj estas akceptataj.
- Retumilaj permesoj: ĝi petas neniujn.

## Limoj kaj avertoj

- Afiŝoj en la Arkivo povas enhavi personajn tekstojn kaj datumojn de aliaj homoj kaj estas protektitaj de aŭtorrajto; konservu ilin por persona uzo kaj respektu la Kondiĉojn de LinkedIn kaj la leĝaron pri personaj datumoj antaŭ ol ilin represi.
- La Galerio montras nur tion, kion LinkedIn permesas enkonstrui; forigitaj aŭ privataj afiŝoj ne montriĝas.
- La antaŭvido de la enkonstruo ne povis esti testita per reala reto en ĉi tiu deponejo; la testoj uzis lokan anstataŭaĵon de la LinkedIn-kadro.
- La sablokesto de la kadro (`allow-scripts allow-same-origin allow-popups…`) estas antaŭzorgo; se enkonstruo ne montriĝas ĝuste, tio estas la unua kontrolenda afero.
- **Aŭtorrajto (2.1.0):** la aplikaĵo nun montras aŭtorrajtan noton (piedlinio, enskriba formularo, templinio): arkivitaj afiŝoj apartenas al siaj aŭtoroj; konservu ilin por persona uzo kaj kontrolu la Kondiĉojn de LinkedIn, la konsenton de la aŭtoro kaj la leĝon pri personaj datumoj antaŭ ol represi aŭ dividi tekston. Ĉi tiu noto estas informo, ne jura konsilo.

## Loka / senreta uzo

Elŝutu `index.html` kaj malfermu ĝin en retumilo. La langeto Arkivo funkcias plene senrete; la Galerio bezonas interreton.

## Historio / Ŝanĝprotokolo

### 2.2.0 — 2026-10-27
- Etikeda administrilo: renomi / kunfandi / forigi etikedon en la enskriboj de la nuna langeto, kun ĵurnalaj registroj en la Arkivo. Nova testo: `tests/tags.test.mjs` (27 kontroloj).

### 2.1.0 — 2026-10-27
- Templinio laŭ aŭtoro, plenteksta serĉo kun pluraj terminoj, aŭtorrajta noto en la aplikaĵo, `CHANGELOG.md`. Antaŭe: v2.0.0.

### 1.2.3 — 2026-10-22
- fff-kit 1.1.4: tuŝcelaj areoj kaj minimuma teksta grandeco

### 1.2.2 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 kun 600 000 iteracioj, protekto kontraŭ clickjacking

### 1.2.1 — 2026-10-22
- La enkonstruoj de la Galerio nun ŝargiĝas per klako: malfermo de la aplikaĵo aŭ de la langeto Galerio ne plu kontaktas LinkedIn; ĉiu afiŝo ŝargiĝas nur kiam vi premas "Ŝargi afiŝon" (kun noto, ke LinkedIn tiam vidas vian IP).
- Poŝtelefone: neniu teksto sub 12 px kaj tuŝcelaj areoj de almenaŭ 24 px (WCAG 2.5.8).

### 1.1.0 — 2026-10-14
- Savkopio de datumoj kaj etikedado (fff-kit).

### 12-a de oktobro 2026 (v1.0.0)
- 1.0.0 — 2026-10-12: la versio kaj la dato de la lasta ĝisdatigo estas montrataj en la aplikaĵo

### 11-a de oktobro 2026 (tria enskribo)
- Enporto de CSV en la Arkivon, kun detekto de apartigilo kaj kolumnoj el la kapo, preterlaso de duoblaĵoj kaj mesaĝoj en la 7 lingvoj; la mesaĝo pri enporta eraro nun mencias ankaŭ la CSV-formaton.

### 11-a de oktobro 2026 (dua enskribo)
- CSP-politiko: `script-src` per haketo anstataŭ `'unsafe-inline'` (la aplikaĵo ne havis enliniajn atributojn `on*`).
- Novaj funkcioj: Markdown-eksporto, kopio de enskribo, kalkulilo kaj nombroj por etikedo, ordigo laŭ aŭtoro, averto pri duobla ligilo, klavaraj ŝparvojoj, presa stilo; la novaj tekstoj estas tradukitaj en ĉiujn 7 lingvojn.
- Ekrankopio ĝisdatigita (la butono "Export Markdown", la kalkulilo kaj la ago "Kopii").

### 11-a de oktobro 2026
- Alirebleco: la ĉefa enhavo estas envolvita en <main> (axe: 0 malobservoj).
- Konservado de malplena enskribo nun montras la erarmesaĝon kiel alarmon anoncatan de ekranlegiloj kaj movas la fokuson al la kampo "Enhavo".

## Licenco

MIT — vidu la dosieron [LICENSE](LICENSE).

## Aŭtoro

Alexio — Alexandru-Ionuț Chiuță, kontakto: alexio@trom.tf

## Resumo en la angla

Unudosiera, neoficiala kajero por LinkedIn-afiŝoj: langeto Arkivo por teksto, kiun vi algluas permane, kaj langeto Galerio, kiu montras publikajn afiŝojn per la oficiala enkonstrua iframe de LinkedIn. Ĝi ne ĉerpas el LinkedIn kaj ne uzas ĝian API. La datumoj estas konservataj en localStorage; la Galerio kontaktas www.linkedin.com (kiu vidas vian IP kaj la afiŝan adreson). 8 interfacaj lingvoj, JSON-savkopio, Markdown-eksporto, kopio de enskribo, averto pri duobla ligilo, klavaraj ŝparvojoj (/ kaj n), presa stilfolio. Licenco: MIT (vidu LICENSE).
