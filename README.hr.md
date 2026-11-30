# LinkedIn Archive & Gallery — spremljeni trenuci, bez računa

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · **Hrvatski** · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verzija:** 2.4.3 · **Posljednje ažuriranje:** 22. studenoga 2026.

**Status:** stabilna · **Izvan mreže:** potpuno za Arhivu; Galerija treba internet (učitava službeni ugrađeni prikaz LinkedIna tek nakon što pritisnete „Učitaj objavu”).

Jezici sučelja: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Jedna HTML datoteka u kojoj čuvate lokalne bilješke o objavama s LinkedIna (ručno kopirane) i galeriju javnih objava prikazanih putem službenog ugrađenog prikaza LinkedIna.

**Aplikacija uživo:** https://chiuta.github.io/Arhiva-LinkedIn/

![Snimka zaslona](screenshot.en.png)

*(Snimka zaslona sadrži primjere unosa dodane radi demonstracije.)*

## Što je to

Dvije kartice: **Arhiva** (tekst, autor, poveznica, oznake, koje ste sami zalijepili iz objava koje ste već vidjeli) i **Galerija** (poveznica javne objave na LinkedInu ili kôd „Embed this post”, prikazan u službenom iframeu LinkedIna). Aplikacija se ne povezuje s LinkedInom, ne prikuplja sadržaj i ne koristi API LinkedIna: sve što se pojavljuje u Arhivi jest ono što ste zalijepili, a Galerija samo učitava ugrađeni prikaz koji LinkedIn javno nudi. Neslužbena, nije povezana s LinkedInom.

## Značajke

Provjereno u kodu:
- Dodavanje / uređivanje / brisanje (uz potvrdu) unosa u obje kartice; oznake, filtriranje po oznaci, pretraživanje (neovisno o dijakritičkim znakovima i velikim/malim slovima), sortiranje po datumu.
- Galerija: prihvaća iframe kôd „Embed this post”, URN `urn:li:activity|share:…` ili poveznicu objave koja sadrži `-activity-<number>-`; gradi adresu `https://www.linkedin.com/embed/feed/update/...`; adrese s drugih domena se odbacuju.
- Brojač „N od M unosa”, broj unosa po oznaci, sortiranje i po autoru (A–Ž).
- Izvoz filtriranog popisa u Markdown u aktivnoj kartici; gumb „Kopiraj” na unosima Arhive (tekst, naslov, poveznica).
- Upozorenje pri spremanju poveznice koja već postoji (može se ipak spremiti drugim pritiskom).
- Tipkovnički prečaci: `/` za pretraživanje, `n` za novi unos (kada fokus nije u tekstualnom polju).
- Stil za ispis: ispisuju se samo kartice Arhive, bez alatne trake.
- Uvoz CSV-a u Arhivu (gumb „Učitaj sigurnosnu kopiju / CSV”): stupac s tekstom je obavezan (`content`, `text`, `commentary` ili `ShareCommentary`); neobavezno `url`/`link`/`ShareLink`, `author`, `title`, `date`, `tags`; razdjelnik `,` ili `;`, polja pod navodnicima; duplikati (ista poveznica i tekst) i retci bez teksta se preskaču, a poveznice koje nisu http(s) se zanemaruju. Korisno za skupni uvoz bilješki iz vlastite proračunske tablice ili iz CSV izvoza.
- Sigurnosna kopija JSON (preuzimanje/učitavanje); pri uvozu se unosi provjeravaju, a oni s već postojećim `id` zanemaruju se.
- Svijetla/tamna tema, 8 jezika (RO, EN, FR, IT, ES, PT, DE, HU).
- **Dnevnik cjelovitosti (2.0.0):** svaka bilješka u Arhivi pri spremanju dobiva otisak SHA-256, zabilježen u lokalnom dnevniku s ulančanim hashevima. Kartice prikazuju „zapečaćeno” ili „izmijenjeno nakon pečaćenja”; dijalog „Dnevnik cjelovitosti” provjerava lanac i prikazuje njegovu glavu. Markdown izvoz ima frontmatter i redak cjelovitosti za svaku bilješku; sigurnosna kopija JSON uključuje dnevnik. Ograničenje: svatko s pristupom pregledniku može prepisati lanac — za jači dokaz čuvajte glavu lanca na drugom mjestu.
- **Vremenska crta po autoru (2.1.0):** gumb „Vremenska crta po autoru” grupira bilješke Arhive po autoru (neovisno o dijakritičkim znakovima i velikim/malim slovima) i navodi bilješke svakog autora kronološkim redom (datum objave ili datum dodavanja kada datum objave nedostaje). Prati aktivno pretraživanje i oznaku, a autor se jednim klikom može primijeniti kao filtar.
- **Pretraživanje (2.1.0):** više pojmova kombinira se operatorom AND i traži se u autoru, naslovu, tekstu, bilješci, poveznici i oznakama (cjelovito pretraživanje svega što ste spremili).
- **Upravitelj oznaka (2.2.0):** gumb „Upravljaj oznakama” (vidljiv kada postoje oznake) preimenuje oznaku u svim unosima trenutne kartice, spaja je s postojećom ako se novo ime već koristi ili je briše iz svih unosa (dva klika za potvrdu; tekst ostaje). U Arhivi svaki izmijenjeni unos dobiva zapis `edit` u dnevniku cjelovitosti, pa lanac ostaje valjan, a pečati ažurni. Imena: najviše 60 znakova, bez zareza. Oznake su i dalje slobodan tekst i razlikuju velika i mala slova (`IT` i `it` su različiti dok ih ne spojite). Aktivni filtar oznake prati preimenovanje. Tekstovi sučelja na 8 jezika (FR/IT/ES/PT/DE/HU strojno prevedeni). Oznake, filtarski čipovi s brojačima i pretraživanje po oznakama postoje još od v1.x.

## Korisnički vodič

1. U **Arhivi** pritisnite „+”, zalijepite tekst objave (obavezno), po želji poveznicu, autora, naslov, datum i oznake, zatim „Spremi”.
2. U **Galeriji** pritisnite „+” i zalijepite poveznicu javne objave ili kôd iz „Embed this post” (na LinkedInu: gumb „…” → „Embed this post”).
3. Za pronalaženje unosa koristite pretraživanje, oznake i sortiranje.
4. „Preuzmi sigurnosnu kopiju” sprema sve u JSON datoteku; „Učitaj sigurnosnu kopiju” vraća je u drugom pregledniku.

## Privatnost i mreža

- Pohrana: `localStorage` (ključevi `lka_archive_v1`, `lka_gallery_v1`, `lka_theme_v1`, `lka_lang_v1`). Podaci ostaju u vašem pregledniku; nema vlastitog poslužitelja ni statistike. Ako je pohrana blokirana (privatni način), aplikacija pri spremanju prikazuje poruku.
- Vanjski poslužitelj: `www.linkedin.com`, **samo** u kartici Galerija, jedan zahtjev za svaku prikazanu objavu. „Bez računa” ne znači „bez praćenja”: LinkedIn prima vašu IP adresu i adresu prikazane objave, može postaviti vlastite kolačiće unutar tog okvira i, ako ste u istom pregledniku prijavljeni na LinkedIn, može vas prepoznati. Ako to ne želite, koristite samo karticu Arhiva.
- Poveznice „Otvori original” otvaraju se samo klikom, s `noopener`; prihvaćaju se samo poveznice `http(s)`.
- Dozvole preglednika: ne traži nijednu.

## Ograničenja i upozorenja

- Objave u Arhivi mogu sadržavati osobne tekstove i podatke drugih osoba i zaštićene su autorskim pravom; čuvajte ih za osobnu upotrebu i poštujte Uvjete LinkedIna i propise o osobnim podacima prije ponovnog objavljivanja.
- Galerija prikazuje samo ono što LinkedIn dopušta ugraditi; izbrisane ili privatne objave se ne prikazuju.
- Pregled ugrađenog prikaza nije se mogao testirati sa stvarnom mrežom u ovom repozitoriju; testovi su koristili lokalnu zamjenu za okvir LinkedIna.
- Sandbox okvira (`allow-scripts allow-same-origin allow-popups…`) je mjera opreza; ako se ugrađeni prikaz ne prikazuje ispravno, to je prvo što treba provjeriti.
- **Autorsko pravo (2.1.0):** aplikacija sada prikazuje napomenu o autorskom pravu (podnožje, obrazac unosa, vremenska crta): arhivirane objave pripadaju njihovim autorima; čuvajte ih za osobnu upotrebu i provjerite Uvjete LinkedIna, pristanak autora i propise o osobnim podacima prije ponovnog objavljivanja ili dijeljenja teksta. Ova napomena je informacija, a ne pravni savjet.

## Lokalna upotreba / izvan mreže

Preuzmite `index.html` i otvorite ga u pregledniku. Kartica Arhiva radi potpuno izvan mreže; Galerija treba internet.

## Povijest / Popis promjena

### 2.2.0 — 2026-10-27
- Upravitelj oznaka: preimenovanje / spajanje / brisanje oznake u unosima trenutne kartice, sa zapisima u dnevniku u Arhivi. Novi test: `tests/tags.test.mjs` (27 provjera).

### 2.1.0 — 2026-10-27
- Vremenska crta po autoru, cjelovito pretraživanje s više pojmova, napomena o autorskom pravu u aplikaciji, `CHANGELOG.md`. Prije toga: v2.0.0.

### 1.2.3 — 2026-10-22
- fff-kit 1.1.4: dodirne površine i minimalna veličina teksta

### 1.2.2 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 sa 600 000 iteracija, zaštita od clickjackinga

### 1.2.1 — 2026-10-22
- Ugrađeni prikazi u Galeriji sada se učitavaju klikom: otvaranje aplikacije ili kartice Galerija više ne kontaktira LinkedIn; svaka se objava učitava tek kada pritisnete „Učitaj objavu” (uz napomenu da LinkedIn tada vidi vaš IP).
- Mobilni uređaji: nema teksta ispod 12 px i dodirne površine od najmanje 24 px (WCAG 2.5.8).

### 1.1.0 — 2026-10-14
- Sigurnosna kopija podataka i označavanje (fff-kit).

### 12. listopada 2026. (v1.0.0)
- 1.0.0 — 2026-10-12: verzija i datum posljednjeg ažuriranja prikazuju se u aplikaciji

### 11. listopada 2026. (treći unos)
- Uvoz CSV-a u Arhivu, s prepoznavanjem razdjelnika i stupaca iz zaglavlja, preskakanjem duplikata i porukama na 7 jezika; poruka o pogrešci uvoza sada spominje i CSV format.

### 11. listopada 2026. (drugi unos)
- CSP politika: `script-src` s hashom umjesto `'unsafe-inline'` (aplikacija nije imala inline atribute `on*`).
- Nove značajke: Markdown izvoz, kopiranje unosa, brojač i brojevi po oznaci, sortiranje po autoru, upozorenje na duple poveznice, tipkovnički prečaci, stil za ispis; novi tekstovi prevedeni su na svih 7 jezika.
- Snimka zaslona ažurirana (gumb „Export Markdown”, brojač i radnja „Kopiraj”).

### 11. listopada 2026.
- Pristupačnost: glavni sadržaj je omotan u <main> (axe: 0 povreda).
- Spremanje praznog unosa sada prikazuje poruku o pogrešci kao upozorenje koje čitači zaslona najavljuju i premješta fokus na polje „Sadržaj”.

## Licencija

MIT — pogledajte datoteku [LICENSE](LICENSE).

## Autor

Alexio — Alexandru-Ionuț Chiuță, kontakt: alexio@trom.tf

## Sažetak na engleskom

Neslužbena bilježnica u jednoj datoteci za objave s LinkedIna: kartica Arhiva za tekst koji ručno zalijepite i kartica Galerija koja prikazuje javne objave putem službenog iframea za ugradnju LinkedIna. Ne prikuplja sadržaj s LinkedIna niti koristi njegov API. Podaci se čuvaju u localStorageu; Galerija kontaktira www.linkedin.com (koji vidi vaš IP i adresu objave). 8 jezika sučelja, sigurnosna kopija JSON, Markdown izvoz, kopiranje unosa, upozorenje na dupliciranu poveznicu, tipkovnički prečaci (/ i n), stil za ispis. Licencija: MIT (pogledajte LICENSE).
