# LinkedIn Archive & Gallery — uložené okamihy, bez účtu

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · **Slovenčina** · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verzia:** 2.4.3 · **Posledná aktualizácia:** 22. novembra 2026

**Stav:** stabilná · **Offline:** úplne pre Archív; Galéria potrebuje internet (načíta oficiálne vloženie od LinkedInu, až keď stlačíte „Načítať príspevok“).

Jazyky rozhrania: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Jeden súbor HTML, v ktorom si uchovávate lokálne poznámky o príspevkoch z LinkedInu (skopírovaných ručne) a galériu verejných príspevkov zobrazených prostredníctvom oficiálneho vloženia LinkedInu.

**Živá aplikácia:** https://chiuta.github.io/Arhiva-LinkedIn/

![Snímka obrazovky](screenshot.en.png)

*(Snímka obrazovky obsahuje ukážkové záznamy pridané na demonštračné účely.)*

## Čo to je

Dve karty: **Archív** (text, autor, odkaz, štítky, ktoré ste vložili z príspevkov, ktoré ste už videli) a **Galéria** (odkaz na verejný príspevok z LinkedInu alebo kód „Embed this post“, zobrazený v oficiálnom iframe LinkedInu). Aplikácia sa nepripája k LinkedInu, nezbiera obsah a nepoužíva API LinkedInu: všetko, čo sa objaví v Archíve, je to, čo ste vložili vy, a Galéria len načíta vloženie, ktoré LinkedIn ponúka verejne. Neoficiálna, nie je prepojená s LinkedInom.

## Funkcie

Overené v kóde:
- Pridávanie / úprava / mazanie (s potvrdením) záznamov v oboch kartách; štítky, filtrovanie podľa štítku, vyhľadávanie (bez ohľadu na diakritiku a veľkosť písmen), zoradenie podľa dátumu.
- Galéria: prijíma kód iframe „Embed this post“, URN `urn:li:activity|share:…` alebo odkaz na príspevok obsahujúci `-activity-<number>-`; vytvorí adresu `https://www.linkedin.com/embed/feed/update/...`; adresy z iných domén sa odmietnu.
- Počítadlo „N z M záznamov“, počet záznamov podľa štítku, zoradenie aj podľa autora (A–Z).
- Export filtrovaného zoznamu v aktívnej karte do Markdownu; tlačidlo „Kopírovať“ pri záznamoch Archívu (text, názov, odkaz).
- Upozornenie pri ukladaní odkazu, ktorý už existuje (pri druhom stlačení sa dá aj tak uložiť).
- Klávesové skratky: `/` pre vyhľadávanie, `n` pre nový záznam (keď fokus nie je v textovom poli).
- Štýl tlače: tlačia sa iba karty Archívu, bez panela nástrojov.
- Import CSV do Archívu (tlačidlo „Načítať zálohu / CSV“): stĺpec s textom je povinný (`content`, `text`, `commentary` alebo `ShareCommentary`); voliteľné `url`/`link`/`ShareLink`, `author`, `title`, `date`, `tags`; oddeľovač `,` alebo `;`, polia v úvodzovkách; duplikáty (rovnaký odkaz a text) a riadky bez textu sa preskočia a odkazy, ktoré nie sú http(s), sa ignorujú. Užitočné na hromadný import poznámok z vlastnej tabuľky alebo z exportu CSV.
- Záloha JSON (stiahnutie/nahratie); pri importe sa záznamy overujú a tie, ktoré majú už existujúce `id`, sa ignorujú.
- Svetlý/tmavý motív, 8 jazykov (RO, EN, FR, IT, ES, PT, DE, HU).
- **Žurnál integrity (2.0.0):** každá poznámka v Archíve dostane pri uložení odtlačok SHA-256, zaznamenaný v lokálnom žurnáli s reťazením hashov. Karty zobrazujú „zapečatená“ alebo „zmenená po zapečatení“; dialóg „Žurnál integrity“ overuje reťaz a zobrazuje jej hlavu. Export do Markdownu obsahuje frontmatter a riadok integrity pre každú poznámku; záloha JSON zahŕňa žurnál. Obmedzenie: ktokoľvek s prístupom k prehliadaču môže reťaz prepísať — pre silnejší dôkaz uchovajte hlavu reťaze inde.
- **Časová os podľa autora (2.1.0):** tlačidlo „Časová os podľa autora“ zoskupí poznámky Archívu podľa autora (bez ohľadu na diakritiku a veľkosť písmen) a zoradí poznámky každého autora chronologicky (dátum príspevku alebo dátum pridania, ak dátum príspevku chýba). Riadi sa aktívnym vyhľadávaním a štítkom a autora možno jedným kliknutím použiť ako filter.
- **Vyhľadávanie (2.1.0):** viac výrazov sa spája operátorom AND a hľadá sa v autorovi, názve, texte, poznámke, odkaze a štítkoch (fulltext nad všetkým, čo ste uložili).
- **Správca štítkov (2.2.0):** tlačidlo „Spravovať štítky“ (viditeľné, ak existujú štítky) premenuje štítok vo všetkých záznamoch aktuálnej karty, zlúči ho s existujúcim, ak sa nový názov už používa, alebo ho odstráni zo všetkých záznamov (potvrdenie dvoma kliknutiami; text zostane). V Archíve dostane každý upravený záznam v žurnáli integrity záznam `edit`, takže reťaz zostane platná a pečate aktuálne. Názvy: najviac 60 znakov, bez čiarok. Štítky sú naďalej voľný text a rozlišujú veľkosť písmen (`IT` a `it` sú rôzne, kým ich nezlúčite). Aktívny filter štítku sleduje premenovanie. Texty rozhrania v 8 jazykoch (FR/IT/ES/PT/DE/HU strojovo preložené). Štítky, filtrovacie čipy s počtami a vyhľadávanie podľa štítkov existovali už od v1.x.

## Používateľská príručka

1. V **Archíve** stlačte „+“, vložte text príspevku (povinný), voliteľne odkaz, autora, názov, dátum a štítky, potom „Uložiť“.
2. V **Galérii** stlačte „+“ a vložte odkaz na verejný príspevok alebo kód z „Embed this post“ (na LinkedIne: tlačidlo „…“ → „Embed this post“).
3. Na vyhľadanie záznamov použite vyhľadávanie, štítky a zoradenie.
4. „Stiahnuť zálohu“ uloží všetko do súboru JSON; „Načítať zálohu“ ho obnoví v inom prehliadači.

## Súkromie a sieť

- Úložisko: `localStorage` (kľúče `lka_archive_v1`, `lka_gallery_v1`, `lka_theme_v1`, `lka_lang_v1`). Údaje zostávajú vo vašom prehliadači; nemáme vlastný server ani štatistiky. Ak je úložisko zablokované (súkromný režim), aplikácia pri ukladaní zobrazí správu.
- Externý hostiteľ: `www.linkedin.com`, **iba** v karte Galéria, jedna požiadavka pre každý zobrazený príspevok. „Bez účtu“ neznamená „bez sledovania“: LinkedIn dostane vašu IP adresu a adresu zobrazeného príspevku, môže v rámci toho rámca nastaviť vlastné cookies a ak ste v tom istom prehliadači prihlásení do LinkedInu, môže vás rozpoznať. Ak to nechcete, používajte iba kartu Archív.
- Odkazy „Otvoriť originál“ sa otvoria iba po kliknutí, s `noopener`; prijímajú sa iba odkazy `http(s)`.
- Povolenia prehliadača: nevyžaduje žiadne.

## Obmedzenia a upozornenia

- Príspevky v Archíve môžu obsahovať osobné texty a údaje iných ľudí a sú chránené autorským právom; uchovávajte ich na osobné použitie a pred ich opätovným zverejnením rešpektujte Podmienky LinkedInu a právne predpisy o ochrane osobných údajov.
- Galéria zobrazuje iba to, čo LinkedIn dovoľuje vložiť; odstránené alebo súkromné príspevky sa nezobrazia.
- Náhľad vloženia sa v tomto repozitári nedal otestovať so skutočnou sieťou; testy používali lokálnu náhradu rámca LinkedInu.
- Sandbox rámca (`allow-scripts allow-same-origin allow-popups…`) je preventívne opatrenie; ak sa vloženie nezobrazuje správne, treba skontrolovať ako prvé toto.
- **Autorské práva (2.1.0):** aplikácia teraz zobrazuje poznámku o autorských právach (pätička, formulár záznamu, časová os): archivované príspevky patria ich autorom; uchovávajte ich na osobné použitie a pred opätovným zverejnením alebo zdieľaním textu skontrolujte Podmienky LinkedInu, súhlas autora a právo o ochrane osobných údajov. Táto poznámka je informácia, nie právne poradenstvo.

## Lokálne použitie / offline

Stiahnite `index.html` a otvorte ho v prehliadači. Karta Archív funguje úplne offline; Galéria potrebuje internet.

## História / Zoznam zmien

### 2.2.0 — 2026-10-27
- Správca štítkov: premenovanie / zlúčenie / odstránenie štítku vo všetkých záznamoch aktuálnej karty so záznamami v žurnáli v Archíve. Nový test: `tests/tags.test.mjs` (27 kontrol).

### 2.1.0 — 2026-10-27
- Časová os podľa autora, fulltextové vyhľadávanie s viacerými výrazmi, poznámka o autorských právach v aplikácii, `CHANGELOG.md`. Predtým: v2.0.0.

### 1.2.3 — 2026-10-22
- fff-kit 1.1.4: dotykové plochy a minimálna veľkosť textu

### 1.2.2 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 600 000 iterácií, ochrana proti clickjackingu

### 1.2.1 — 2026-10-22
- Vloženia v Galérii sa teraz načítajú kliknutím: otvorenie aplikácie alebo karty Galéria už nekontaktuje LinkedIn; každý príspevok sa načíta, až keď stlačíte „Načítať príspevok“ (s poznámkou, že LinkedIn potom vidí vašu IP).
- Mobil: žiadny text pod 12 px a dotykové plochy aspoň 24 px (WCAG 2.5.8).

### 1.1.0 — 2026-10-14
- Zálohovanie údajov a označovanie (fff-kit).

### 12. októbra 2026 (v1.0.0)
- 1.0.0 — 2026-10-12: v aplikácii sa zobrazuje verzia a dátum poslednej aktualizácie

### 11. októbra 2026 (tretí záznam)
- Import CSV do Archívu s rozpoznaním oddeľovača a stĺpcov z hlavičky, preskakovaním duplikátov a správami v 7 jazykoch; chybová správa pri importe teraz spomína aj formát CSV.

### 11. októbra 2026 (druhý záznam)
- Politika CSP: `script-src` s hashom namiesto `'unsafe-inline'` (aplikácia nemala žiadne inline atribúty `on*`).
- Nové funkcie: export do Markdownu, kopírovanie záznamu, počítadlo a počty podľa štítku, zoradenie podľa autora, upozornenie na duplicitné odkazy, klávesové skratky, štýl tlače; nové texty sú preložené do všetkých 7 jazykov.
- Snímka obrazovky aktualizovaná (tlačidlo „Export Markdown“, počítadlo a akcia „Kopírovať“).

### 11. októbra 2026
- Prístupnosť: hlavný obsah je zabalený v <main> (axe: 0 porušení).
- Uloženie prázdneho záznamu teraz zobrazí chybovú správu ako upozornenie oznamované čítačkami obrazovky a presunie fokus do poľa „Obsah“.

## Licencia

MIT — pozri súbor [LICENSE](LICENSE).

## Autor

Alexio — Alexandru-Ionuț Chiuță, kontakt: alexio@trom.tf

## Zhrnutie v angličtine

Neoficiálny zápisník v jednom súbore pre príspevky z LinkedInu: karta Archív pre text, ktorý vložíte ručne, a karta Galéria, ktorá zobrazuje verejné príspevky prostredníctvom oficiálneho iframe vloženia LinkedInu. Nezbiera obsah z LinkedInu ani nepoužíva jeho API. Údaje sa uchovávajú v localStorage; Galéria kontaktuje www.linkedin.com (ktorý vidí vašu IP a adresu príspevku). 8 jazykov rozhrania, záloha JSON, export do Markdownu, kopírovanie záznamu, upozornenie na duplicitný odkaz, klávesové skratky (/ a n), štýl tlače. Licencia: MIT (pozri LICENSE).
