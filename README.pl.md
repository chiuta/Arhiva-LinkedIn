# LinkedIn Archive & Gallery — zapisane chwile, bez konta

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · **Polski** · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Wersja:** 2.4.3 · **Ostatnia aktualizacja:** 22 listopada 2026

**Status:** stabilna · **Offline:** w pełni dla Archiwum; Galeria wymaga internetu (ładuje oficjalne osadzenie LinkedIn dopiero po naciśnięciu „Załaduj post”).

Języki interfejsu: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Jeden plik HTML, w którym przechowujesz lokalne notatki o postach z LinkedIn (skopiowanych ręcznie) oraz galerię publicznych postów wyświetlanych za pomocą oficjalnego osadzenia LinkedIn.

**Aplikacja na żywo:** https://chiuta.github.io/Arhiva-LinkedIn/

![Zrzut ekranu](screenshot.en.png)

*(Zrzut ekranu zawiera przykładowe wpisy dodane w celach demonstracyjnych.)*

## Czym jest

Dwie karty: **Archiwum** (tekst, autor, link, tagi, wklejone przez Ciebie z postów, które już widziałeś) i **Galeria** (link do publicznego posta na LinkedIn lub kod „Embed this post”, wyświetlany w oficjalnym iframe LinkedIn). Aplikacja nie łączy się z LinkedIn, nie pobiera treści i nie korzysta z API LinkedIn: wszystko, co pojawia się w Archiwum, to to, co wkleiłeś, a Galeria ładuje jedynie osadzenie, które LinkedIn oferuje publicznie. Nieoficjalna, niepowiązana z LinkedIn.

## Funkcje

Zweryfikowane w kodzie:
- Dodawanie / edycja / usuwanie (z potwierdzeniem) wpisów w obu kartach; tagi, filtrowanie po tagu, wyszukiwanie (niezależne od znaków diakrytycznych i wielkości liter), sortowanie według daty.
- Galeria: akceptuje kod iframe „Embed this post”, URN `urn:li:activity|share:…` lub link do posta zawierający `-activity-<number>-`; buduje adres `https://www.linkedin.com/embed/feed/update/...`; adresy z innych domen są odrzucane.
- Licznik „N z M wpisów”, liczba wpisów według tagu, sortowanie także według autora (A–Z).
- Eksport przefiltrowanej listy w aktywnej karcie do Markdown; przycisk „Kopiuj” przy wpisach Archiwum (tekst, tytuł, link).
- Ostrzeżenie przy zapisywaniu linku, który już istnieje (przy drugim naciśnięciu można go mimo to zapisać).
- Skróty klawiszowe: `/` do wyszukiwania, `n` do nowego wpisu (gdy fokus nie jest w polu tekstowym).
- Styl wydruku: drukowane są tylko karty Archiwum, bez paska narzędzi.
- Import CSV do Archiwum (przycisk „Wczytaj kopię zapasową / CSV”): kolumna z tekstem jest obowiązkowa (`content`, `text`, `commentary` lub `ShareCommentary`); opcjonalnie `url`/`link`/`ShareLink`, `author`, `title`, `date`, `tags`; separator `,` lub `;`, pola w cudzysłowach; duplikaty (ten sam link i tekst) oraz wiersze bez tekstu są pomijane, a linki inne niż http(s) są ignorowane. Przydatne do masowego importu notatek z własnego arkusza lub z eksportu CSV.
- Kopia zapasowa JSON (pobieranie/wczytywanie); przy imporcie wpisy są walidowane, a te z już istniejącym `id` są ignorowane.
- Motyw jasny/ciemny, 8 języków (RO, EN, FR, IT, ES, PT, DE, HU).
- **Dziennik integralności (2.0.0):** każda notatka Archiwum otrzymuje przy zapisie odcisk SHA-256, zapisany w lokalnym dzienniku z łańcuchem skrótów. Karty pokazują „zapieczętowana” lub „zmodyfikowana po zapieczętowaniu”; okno „Dziennik integralności” weryfikuje łańcuch i pokazuje jego głowę. Eksport Markdown zawiera frontmatter i wiersz integralności dla każdej notatki; kopia zapasowa JSON obejmuje dziennik. Ograniczenie: każdy, kto ma dostęp do przeglądarki, może przepisać łańcuch — dla mocniejszego dowodu przechowuj głowę łańcucha gdzie indziej.
- **Oś czasu według autora (2.1.0):** przycisk „Oś czasu według autora” grupuje notatki Archiwum według autora (niezależnie od znaków diakrytycznych i wielkości liter) i wylicza notatki każdego autora chronologicznie (data posta lub data dodania, gdy brakuje daty posta). Podąża za aktywnym wyszukiwaniem i tagiem, a autora można zastosować jako filtr jednym kliknięciem.
- **Wyszukiwanie (2.1.0):** kilka wyrazów łączy się operatorem AND i jest dopasowywanych w autorze, tytule, tekście, notatce, linku i tagach (pełnotekstowo w wszystkim, co zapisałeś).
- **Menedżer tagów (2.2.0):** przycisk „Zarządzaj tagami” (widoczny, gdy istnieją tagi) zmienia nazwę tagu we wszystkich wpisach bieżącej karty, scala go z istniejącym, jeśli nowa nazwa jest już używana, lub usuwa go ze wszystkich wpisów (dwa kliknięcia do potwierdzenia; tekst pozostaje). W Archiwum każdy zmodyfikowany wpis otrzymuje rekord `edit` w dzienniku integralności, dzięki czemu łańcuch pozostaje poprawny, a pieczęcie aktualne. Nazwy: najwyżej 60 znaków, bez przecinków. Tagi nadal są dowolnym tekstem i rozróżniają wielkość liter (`IT` i `it` są różne, dopóki ich nie scalisz). Aktywny filtr tagu podąża za zmianą nazwy. Teksty interfejsu w 8 językach (FR/IT/ES/PT/DE/HU przetłumaczone maszynowo). Tagi, chipy filtrów z licznikami i wyszukiwanie po tagach istniały już od v1.x.

## Przewodnik użytkownika

1. W **Archiwum** naciśnij „+”, wklej tekst posta (obowiązkowy), opcjonalnie link, autora, tytuł, datę i tagi, a następnie „Zapisz”.
2. W **Galerii** naciśnij „+” i wklej link do publicznego posta lub kod z „Embed this post” (na LinkedIn: przycisk „…” → „Embed this post”).
3. Używaj wyszukiwania, tagów i sortowania, aby znajdować wpisy.
4. „Pobierz kopię zapasową” zapisuje wszystko w pliku JSON; „Wczytaj kopię zapasową” przywraca ją w innej przeglądarce.

## Prywatność i sieć

- Przechowywanie: `localStorage` (klucze `lka_archive_v1`, `lka_gallery_v1`, `lka_theme_v1`, `lka_lang_v1`). Dane pozostają w Twojej przeglądarce; nie ma własnego serwera ani statystyk. Jeśli przechowywanie jest zablokowane (tryb prywatny), aplikacja wyświetla komunikat przy zapisie.
- Host zewnętrzny: `www.linkedin.com`, **tylko** w karcie Galeria, jedno żądanie dla każdego wyświetlanego posta. „Bez konta” nie oznacza „bez śledzenia”: LinkedIn otrzymuje Twój adres IP i adres wyświetlanego posta, może ustawić własne pliki cookie w tej ramce i, jeśli jesteś zalogowany do LinkedIn w tej samej przeglądarce, może Cię rozpoznać. Jeśli tego nie chcesz, używaj wyłącznie karty Archiwum.
- Linki „Otwórz oryginał” otwierają się tylko po kliknięciu, z `noopener`; akceptowane są tylko linki `http(s)`.
- Uprawnienia przeglądarki: nie żąda żadnych.

## Ograniczenia i ostrzeżenia

- Posty w Archiwum mogą zawierać osobiste teksty i dane innych osób i są chronione prawem autorskim; przechowuj je do użytku osobistego i przed ich ponowną publikacją przestrzegaj Warunków LinkedIn oraz przepisów o ochronie danych osobowych.
- Galeria pokazuje tylko to, co LinkedIn pozwala osadzić; usunięte lub prywatne posty nie są wyświetlane.
- Podglądu osadzenia nie można było przetestować w prawdziwej sieci w tym repozytorium; testy używały lokalnego zamiennika ramki LinkedIn.
- Sandbox ramki (`allow-scripts allow-same-origin allow-popups…`) jest środkiem ostrożności; jeśli osadzenie nie wyświetla się poprawnie, to pierwsza rzecz do sprawdzenia.
- **Prawa autorskie (2.1.0):** aplikacja wyświetla teraz uwagę o prawach autorskich (stopka, formularz wpisu, oś czasu): zarchiwizowane posty należą do ich autorów; przechowuj je do użytku osobistego i przed ponowną publikacją lub udostępnieniem tekstu sprawdź Warunki LinkedIn, zgodę autora i przepisy o ochronie danych osobowych. Ta uwaga jest informacją, a nie poradą prawną.

## Użycie lokalne / offline

Pobierz `index.html` i otwórz go w przeglądarce. Karta Archiwum działa w pełni offline; Galeria wymaga internetu.

## Historia / Dziennik zmian

### 2.2.0 — 2026-10-27
- Menedżer tagów: zmiana nazwy / scalanie / usuwanie tagu we wpisach bieżącej karty, z rekordami w dzienniku w Archiwum. Nowy test: `tests/tags.test.mjs` (27 kontroli).

### 2.1.0 — 2026-10-27
- Oś czasu według autora, wyszukiwanie pełnotekstowe z wieloma wyrazami, uwaga o prawach autorskich w aplikacji, `CHANGELOG.md`. Wcześniej: v2.0.0.

### 1.2.3 — 2026-10-22
- fff-kit 1.1.4: obszary dotykowe i minimalny rozmiar tekstu

### 1.2.2 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 z 600 000 iteracji, ochrona przed clickjackingiem

### 1.2.1 — 2026-10-22
- Osadzenia w Galerii ładują się teraz po kliknięciu: otwarcie aplikacji lub karty Galeria nie kontaktuje już LinkedIn; każdy post ładuje się dopiero po naciśnięciu „Załaduj post” (z informacją, że LinkedIn widzi wtedy Twój adres IP).
- Urządzenia mobilne: brak tekstu poniżej 12 px i obszary dotykowe co najmniej 24 px (WCAG 2.5.8).

### 1.1.0 — 2026-10-14
- Kopia zapasowa danych i etykietowanie (fff-kit).

### 12 października 2026 (v1.0.0)
- 1.0.0 — 2026-10-12: w aplikacji wyświetlana jest wersja i data ostatniej aktualizacji

### 11 października 2026 (trzeci wpis)
- Import CSV do Archiwum, z wykrywaniem separatora i kolumn z nagłówka, pomijaniem duplikatów i komunikatami w 7 językach; komunikat o błędzie importu wspomina teraz także o formacie CSV.

### 11 października 2026 (drugi wpis)
- Polityka CSP: `script-src` z hashem zamiast `'unsafe-inline'` (aplikacja nie miała atrybutów inline `on*`).
- Nowe funkcje: eksport Markdown, kopiowanie wpisu, licznik i liczby według tagu, sortowanie według autora, ostrzeżenie o zduplikowanych linkach, skróty klawiszowe, styl wydruku; nowe teksty przetłumaczono na wszystkie 7 języków.
- Zrzut ekranu zaktualizowany (przycisk „Export Markdown”, licznik i akcja „Kopiuj”).

### 11 października 2026
- Dostępność: główna treść jest owinięta w <main> (axe: 0 naruszeń).
- Zapisanie pustego wpisu pokazuje teraz komunikat o błędzie jako alert odczytywany przez czytniki ekranu i przenosi fokus do pola „Treść”.

## Licencja

MIT — zob. plik [LICENSE](LICENSE).

## Autor

Alexio — Alexandru-Ionuț Chiuță, kontakt: alexio@trom.tf

## Podsumowanie po angielsku

Nieoficjalny notatnik w jednym pliku na posty z LinkedIn: karta Archiwum na tekst wklejany ręcznie oraz karta Galeria, która pokazuje publiczne posty za pomocą oficjalnego iframe osadzenia LinkedIn. Nie pobiera treści z LinkedIn ani nie korzysta z jego API. Dane są przechowywane w localStorage; Galeria kontaktuje się z www.linkedin.com (który widzi Twój adres IP i adres posta). 8 języków interfejsu, kopia zapasowa JSON, eksport Markdown, kopiowanie wpisu, ostrzeżenie o zduplikowanym linku, skróty klawiszowe (/ i n), styl wydruku. Licencja: MIT (zob. LICENSE).
