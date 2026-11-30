# LinkedIn Archive & Gallery — uložené okamžiky, bez účtu

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · **Čeština** · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verze:** 2.4.3 · **Poslední aktualizace:** 22. listopadu 2026

**Stav:** stabilní · **Offline:** plně pro Archiv; Galerie potřebuje internet (načte oficiální vložení LinkedInu, až když stisknete „Načíst příspěvek“).

Jazyky rozhraní: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Jediný soubor HTML, ve kterém uchováváte lokální poznámky o příspěvcích z LinkedInu (zkopírovaných ručně) a galerii veřejných příspěvků zobrazených prostřednictvím oficiálního vložení LinkedInu.

**Živá aplikace:** https://chiuta.github.io/Arhiva-LinkedIn/

![Snímek obrazovky](screenshot.en.png)

*(Snímek obrazovky obsahuje ukázkové záznamy přidané pro demonstraci.)*

## Co to je

Dvě karty: **Archiv** (text, autor, odkaz, štítky, které jste vložili z příspěvků, jež jste již viděli) a **Galerie** (odkaz na veřejný příspěvek z LinkedInu nebo kód „Embed this post“, zobrazený v oficiálním iframe LinkedInu). Aplikace se nepřipojuje k LinkedInu, nestahuje obsah a nepoužívá API LinkedInu: vše, co se objeví v Archivu, jste vložili vy, a Galerie pouze načítá vložení, které LinkedIn nabízí veřejně. Neoficiální, není spojena s LinkedInem.

## Funkce

Ověřeno v kódu:
- Přidávání / úprava / mazání (s potvrzením) záznamů v obou kartách; štítky, filtrování podle štítku, vyhledávání (bez ohledu na diakritiku a velikost písmen), řazení podle data.
- Galerie: přijímá kód iframe „Embed this post“, URN `urn:li:activity|share:…` nebo odkaz na příspěvek obsahující `-activity-<number>-`; sestaví adresu `https://www.linkedin.com/embed/feed/update/...`; adresy z jiných domén jsou odmítnuty.
- Počítadlo „N z M záznamů“, počet záznamů podle štítku, řazení také podle autora (A–Z).
- Export filtrovaného seznamu v aktivní kartě do Markdownu; tlačítko „Kopírovat“ u záznamů Archivu (text, název, odkaz).
- Upozornění při ukládání odkazu, který již existuje (druhým stisknutím jej lze přesto uložit).
- Klávesové zkratky: `/` pro vyhledávání, `n` pro nový záznam (když fokus není v textovém poli).
- Styl tisku: tisknou se pouze karty Archivu, bez panelu nástrojů.
- Import CSV do Archivu (tlačítko „Načíst zálohu / CSV“): sloupec s textem je povinný (`content`, `text`, `commentary` nebo `ShareCommentary`); volitelně `url`/`link`/`ShareLink`, `author`, `title`, `date`, `tags`; oddělovač `,` nebo `;`, pole v uvozovkách; duplicity (stejný odkaz a text) a řádky bez textu se přeskočí a odkazy, které nejsou http(s), se ignorují. Užitečné pro hromadný import poznámek z vlastní tabulky nebo z exportu CSV.
- Záloha JSON (stažení/nahrání); při importu se záznamy ověřují a ty, které mají již existující `id`, se ignorují.
- Světlé/tmavé téma, 8 jazyků (RO, EN, FR, IT, ES, PT, DE, HU).
- **Deník integrity (2.0.0):** každá poznámka v Archivu dostane při uložení otisk SHA-256, zaznamenaný v lokálním deníku s řetězením hashů. Karty zobrazují „zapečetěno“ nebo „změněno po zapečetění“; dialog „Deník integrity“ ověřuje řetěz a zobrazuje jeho hlavu. Export do Markdownu obsahuje frontmatter a řádek integrity u každé poznámky; záloha JSON zahrnuje deník. Omezení: kdokoli s přístupem k prohlížeči může řetěz přepsat — pro silnější důkaz uchovejte hlavu řetězu jinde.
- **Časová osa podle autora (2.1.0):** tlačítko „Časová osa podle autora“ seskupí poznámky Archivu podle autora (bez ohledu na diakritiku a velikost písmen) a vypíše poznámky každého autora chronologicky (datum příspěvku, nebo datum přidání, pokud datum příspěvku chybí). Řídí se aktivním vyhledáváním a štítkem a autora lze jedním kliknutím použít jako filtr.
- **Vyhledávání (2.1.0):** více výrazů se spojuje operátorem AND a hledá se v autorovi, názvu, textu, poznámce, odkazu a štítcích (fulltext nad vším, co jste uložili).
- **Správce štítků (2.2.0):** tlačítko „Spravovat štítky“ (viditelné, pokud existují štítky) přejmenuje štítek ve všech záznamech aktuální karty, sloučí ho s existujícím, pokud se nový název již používá, nebo ho odstraní ze všech záznamů (potvrzení dvěma kliknutími; text zůstane). V Archivu dostane každý upravený záznam v deníku integrity záznam `edit`, takže řetěz zůstane platný a pečetě aktuální. Názvy: nejvýše 60 znaků, bez čárek. Štítky jsou i nadále volný text a rozlišují velikost písmen (`IT` a `it` jsou různé, dokud je nesloučíte). Aktivní filtr štítku sleduje přejmenování. Texty rozhraní v 8 jazycích (FR/IT/ES/PT/DE/HU strojově přeloženo). Štítky, filtrační čipy s počty a vyhledávání podle štítků existovaly již od v1.x.

## Uživatelská příručka

1. V **Archivu** stiskněte „+“, vložte text příspěvku (povinný), volitelně odkaz, autora, název, datum a štítky, poté „Uložit“.
2. V **Galerii** stiskněte „+“ a vložte odkaz na veřejný příspěvek nebo kód z „Embed this post“ (na LinkedInu: tlačítko „…“ → „Embed this post“).
3. K nalezení záznamů použijte vyhledávání, štítky a řazení.
4. „Stáhnout zálohu“ uloží vše do souboru JSON; „Načíst zálohu“ ji obnoví v jiném prohlížeči.

## Soukromí a síť

- Úložiště: `localStorage` (klíče `lka_archive_v1`, `lka_gallery_v1`, `lka_theme_v1`, `lka_lang_v1`). Data zůstávají ve vašem prohlížeči; nemáme vlastní server ani statistiky. Pokud je úložiště zablokováno (soukromý režim), aplikace při ukládání zobrazí zprávu.
- Externí hostitel: `www.linkedin.com`, **pouze** v kartě Galerie, jeden požadavek pro každý zobrazený příspěvek. „Bez účtu“ neznamená „bez sledování“: LinkedIn získá vaši IP adresu a adresu zobrazeného příspěvku, může v tomto rámu nastavit vlastní cookies a pokud jste ve stejném prohlížeči přihlášeni k LinkedInu, může vás rozpoznat. Pokud to nechcete, používejte pouze kartu Archiv.
- Odkazy „Otevřít originál“ se otevřou pouze po kliknutí, s `noopener`; přijímají se pouze odkazy `http(s)`.
- Oprávnění prohlížeče: nevyžaduje žádná.

## Omezení a upozornění

- Příspěvky v Archivu mohou obsahovat osobní texty a údaje jiných lidí a jsou chráněny autorským právem; uchovávejte je pro osobní použití a před jejich opětovným zveřejněním dodržujte Podmínky LinkedInu a právní předpisy o ochraně osobních údajů.
- Galerie zobrazuje pouze to, co LinkedIn dovoluje vložit; smazané nebo soukromé příspěvky se nezobrazí.
- Náhled vložení se v tomto repozitáři nepodařilo otestovat se skutečnou sítí; testy používaly lokální náhradu rámu LinkedInu.
- Sandbox rámu (`allow-scripts allow-same-origin allow-popups…`) je preventivní opatření; pokud se vložení nezobrazuje správně, je to první věc ke kontrole.
- **Autorská práva (2.1.0):** aplikace nyní zobrazuje upozornění na autorská práva (zápatí, formulář záznamu, časová osa): archivované příspěvky patří jejich autorům; uchovávejte je pro osobní použití a před opětovným zveřejněním nebo sdílením textu zkontrolujte Podmínky LinkedInu, souhlas autora a právo o ochraně osobních údajů. Toto upozornění je informace, nikoli právní poradenství.

## Lokální použití / offline

Stáhněte `index.html` a otevřete jej v prohlížeči. Karta Archiv funguje plně offline; Galerie potřebuje internet.

## Historie / Seznam změn

### 2.2.0 — 2026-10-27
- Správce štítků: přejmenování / sloučení / odstranění štítku ve všech záznamech aktuální karty se záznamy v deníku v Archivu. Nový test: `tests/tags.test.mjs` (27 kontrol).

### 2.1.0 — 2026-10-27
- Časová osa podle autora, fulltextové vyhledávání s více výrazy, upozornění na autorská práva v aplikaci, `CHANGELOG.md`. Dříve: v2.0.0.

### 1.2.3 — 2026-10-22
- fff-kit 1.1.4: dotykové plochy a minimální velikost textu

### 1.2.2 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 se 600 000 iteracemi, ochrana proti clickjackingu

### 1.2.1 — 2026-10-22
- Vložení v Galerii se nyní načítají kliknutím: otevření aplikace nebo karty Galerie již nekontaktuje LinkedIn; každý příspěvek se načte, až když stisknete „Načíst příspěvek“ (s upozorněním, že LinkedIn pak vidí vaši IP).
- Mobil: žádný text pod 12 px a dotykové plochy alespoň 24 px (WCAG 2.5.8).

### 1.1.0 — 2026-10-14
- Zálohování dat a označování (fff-kit).

### 12. října 2026 (v1.0.0)
- 1.0.0 — 2026-10-12: v aplikaci se zobrazuje verze a datum poslední aktualizace

### 11. října 2026 (třetí záznam)
- Import CSV do Archivu, s rozpoznáním oddělovače a sloupců z hlavičky, přeskakováním duplicit a zprávami v 7 jazycích; chybová zpráva importu nyní zmiňuje také formát CSV.

### 11. října 2026 (druhý záznam)
- Politika CSP: `script-src` s hashem místo `'unsafe-inline'` (aplikace neměla žádné inline atributy `on*`).
- Nové funkce: export do Markdownu, kopírování záznamu, počítadlo a počty podle štítku, řazení podle autora, upozornění na duplicitní odkazy, klávesové zkratky, styl tisku; nové texty jsou přeloženy do všech 7 jazyků.
- Snímek obrazovky aktualizován (tlačítko „Export Markdown“, počítadlo a akce „Kopírovat“).

### 11. října 2026
- Přístupnost: hlavní obsah je obalen v <main> (axe: 0 porušení).
- Uložení prázdného záznamu nyní zobrazí chybovou zprávu jako upozornění oznamované čtečkami obrazovky a přesune fokus do pole „Obsah“.

## Licence

MIT — viz soubor [LICENSE](LICENSE).

## Autor

Alexio — Alexandru-Ionuț Chiuță, kontakt: alexio@trom.tf

## Shrnutí v angličtině

Neoficiální zápisník v jednom souboru pro příspěvky z LinkedInu: karta Archiv pro text, který vložíte ručně, a karta Galerie, která zobrazuje veřejné příspěvky prostřednictvím oficiálního iframe vložení LinkedInu. Nestahuje obsah z LinkedInu ani nepoužívá jeho API. Data se uchovávají v localStorage; Galerie kontaktuje www.linkedin.com (který vidí vaši IP a adresu příspěvku). 8 jazyků rozhraní, záloha JSON, export do Markdownu, kopírování záznamu, upozornění na duplicitní odkaz, klávesové zkratky (/ a n), styl tisku. Licence: MIT (viz LICENSE).
