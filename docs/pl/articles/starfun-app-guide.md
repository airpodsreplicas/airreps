---
title: 'Przewodnik po aplikacji StarFun: repliki Huilian AirPods'
description: 'Pobierz StarFun na Androida i iOS: obsługiwane repliki Huilian AirPods (V7, V6, V5.4, V5.3, AirPods 4 V2, AirPods 5.1), własny korektor EQ, bezpieczne aktualizacje oprogramowania układowego i poprawki.'
category: Korzystanie z replik
order: 20
---
# Przewodnik po StarFun APK: korektor i oprogramowanie sprzętowe do replik AirPods z układami Huilian

::: tip Wypróbuj AirReps Studio — bez instalacji w przeglądarce
Konfiguruj repliki **Huilian** bezpośrednio w **Chrome lub Edge** na komputerze dzięki **[AirReps Studio](https://studio.airpodsreplicas.com)** — pełna zgodność ze StarFun przez uzgadnianie LFSR, w tym 10-pasmowy EQ na żywo + **zapis/odczyt SLEQ v2 w pamięci flash** (trwały po restarcie), wspomaganie słuchu 3×3 + oddzielne suwaki L/P, Spersonalizowana głośność, Redukcja głośnych dźwięków, kontekstowe mapowanie trzonków, pierścienie ładowania na żywo, Sound Check Lab i **eksperymentalne wgrywanie OTA `.up` dla Huilian** (oraz pełna zgodność z TigerBuilder i HR) bez instalowania aplikacji. **[Otwórz AirReps Studio →](https://studio.airpodsreplicas.com)**
:::

StarFun to aplikacja towarzysząca do replik AirPods z układami **Huilian** (247, 277, 377 i 377H3). W przypadku modeli Huilian robi to, co [FlyCC](/pl/articles/flycc-app-guide) robi dla modeli Airoha i TigerBuilder: służy do regulacji korektora i aktualizacji oprogramowania sprzętowego. Jeśli masz replikę Huilian, taką jak AirPods Pro 3 V7 Huilian lub Pro 2 V5.4, zainstaluj StarFun.

> **Krótka odpowiedź:** StarFun to aplikacja do replik AirPods z układami Huilian: AirPods Pro 3 V7 Huilian i V6 Huilian, AirPods Pro 2 V5.4 i V5.3 Huilian oraz AirPods 4 V2 Huilian i AirPods 5.1 Huilian. Pobierz ją jako APK na Androida lub z iOS App Store przez [Przydatne aplikacje](/pl/useful-apps#huilian). Używaj jej do regulacji korektora, a oprogramowanie sprzętowe aktualizuj tylko wtedy, gdy coś nie działa. Modele TigerBuilder używają FlyCC. Jeśli żadna aplikacja nie łączy się ze słuchawkami, prawdopodobnie są to repliki niskiej klasy z układem Jieli.

## Które repliki korzystają ze StarFun

Poniżej znajdują się wersje, dla których tabele wersji w przewodniku wskazują StarFun jako aplikację do korektora i ustawień:

| Model | Wersja | Układ | iCloud Connect |
| :--- | :--- | :--- | :--- |
| AirPods Pro 3 | V7 Huilian | Huilian 377H3 | ✅ |
| AirPods Pro 3 | V6 Huilian | Huilian 247 | ✅ |
| AirPods Pro 2 | V5.4 Huilian | Huilian 377 | ✅ |
| AirPods Pro 2 | V5.3 Huilian | Huilian 277 Pro Max | ✅ |
| AirPods 4 | V2 Huilian | Huilian 247 | ✅ |
| AirPods 5 | 5.1 Huilian | Huilian 247 | ✅ |

Tabela AirPods 3 również wskazuje StarFun dla wersji V1.2 (Huilian A10), ale zaufani sprzedawcy nie mają obecnie w ofercie żadnych AirPods 3.

Te sześć modeli to także modele z iCloud Connect od razu po wyjęciu z pudełka, więc jeśli kupujesz słuchawki z myślą o przełączaniu między urządzeniami Apple, StarFun będzie odpowiednią aplikacją. W przypadku TigerBuilder modele Pro 3 V7 TB i Pro 2 V5.3 TB zyskują iCloud Connect dzięki firmware `ULTRA` w [AirReps Studio](https://studio.airpodsreplicas.com). Porównaj wersje na stronach z wersjami [Pro](/pl/version-info/pro) i [AirPods](/pl/version-info/airpods).

## Pobierz StarFun na Androida lub iOS

StarFun jest dostępna w dwóch wersjach, do których linki znajdują się na stronie [Przydatne aplikacje](/pl/useful-apps#huilian):

- **Android:** [StarFun APK](https://airreps.link/starfun)
- **iPhone:** [StarFun w App Store](https://airreps.link/istarfun)

Wersja na Androida jest plikiem APK, a nie aplikacją pobieraną z Google Play. Jeśli Android blokuje instalację, włącz opcję **Instalowanie z nieznanych źródeł** (nazywaną też **Instalowanie nieznanych aplikacji**) dla przeglądarki lub menedżera plików. Zwykle znajdziesz ją w ustawieniach, w sekcji Bezpieczeństwo lub Ułatwienia dostępu. Następnie otwórz pobrany plik `.apk` i naciśnij **Zainstaluj**.

Zanim uruchomisz StarFun, połącz słuchawki z telefonem w standardowych ustawieniach Bluetooth.

## Regulacja korektora

Działanie korektora może zależeć od sprzedawcy, dlatego ten sam model może brzmieć inaczej w zależności od partii. StarFun to zalecana w przewodniku aplikacja do regulacji korektora w urządzeniach Huilian, podobnie jak FlyCC w przypadku TigerBuilder, a BullSuper w przypadku HR. W AirPods 4 V2 Huilian własne profile korektora StarFun synchronizują się bezpośrednio z iOS.

Nie chcesz ustawiać wszystkiego od zera? Członkowie społeczności udostępniają własne ustawienia korektora na Discordzie (szczegóły na końcu tego przewodnika). Informacje o brzmieniu replik po wyjęciu z pudełka znajdziesz w sekcji [Jakość dźwięku](/pl/introduction/sound-quality).

## Aktualizowanie oprogramowania sprzętowego za pomocą StarFun

Zacznij od podstawowej zasady społeczności: **jeśli działa, nie ruszaj.** Aktualizacje oprogramowania sprzętowego są wydawane głównie po to, by naprawić problemy spowodowane dużymi aktualizacjami iOS lub poważne błędy sprzętowe. Jeśli słuchawki łączą się bez problemów i dobrze brzmią, aktualizacja niesie ze sobą jedynie ryzyko ich uszkodzenia.

Jeśli aktualizacja jest konieczna, najpierw przejdź listę kontrolną bezpieczeństwa:

1. Naładuj obie słuchawki i etui do poziomu powyżej 80%.
2. Podczas aktualizacji pozostaw etui podłączone do zasilania.
3. Pozostaw obie słuchawki w etui z otwartą pokrywą.
4. Nie pozwól, by ekran telefonu wygasł, aby transfer nie został przerwany.

Następnie zaktualizuj oprogramowanie w StarFun:

1. Upewnij się, że słuchawki są połączone z telefonem, a pokrywa etui jest otwarta.
2. Otwórz **StarFun** i naciśnij ikonę **Ustawienia / Oprogramowanie sprzętowe**.
3. Porównaj bieżącą wersję oprogramowania sprzętowego z najnowszą wersją dostępną w chmurze.
4. Naciśnij **Aktualizuj**. Aplikacja zapisuje kolejno bloki konfiguracji.
5. Po ponownym uruchomieniu słuchawek usuń je z listy urządzeń w menu Bluetooth telefonu i wykonaj miękki reset.

Używaj StarFun wyłącznie ze słuchawkami Huilian. Wgranie oprogramowania sprzętowego przeznaczonego dla innego układu może uszkodzić słuchawki, a oprogramowanie dla układu Airoha natychmiast uszkodzi płytkę Huilian.

Jeśli aktualizacja zatrzyma się na określonym procencie na dłużej niż 5 minut, nie zamykaj pokrywy ani nie wyjmuj słuchawek. Spróbuj ponownie lub uruchom aplikację ponownie, pozostawiając słuchawki na miejscu. Jeśli słuchawki całkowicie przestaną reagować, wykonaj twardy reset opisany w sekcji [Jak zresetować podróbki AirPods](/pl/articles/how-to-reset-fake-airpods), a następnie ponownie otwórz StarFun. W większości przypadków można ponownie wgrać aktualizację, zaczynając od 0%. [Przewodnik po aktualizacji oprogramowania sprzętowego](/pl/articles/how-to-update-fake-airpods-firmware) opisuje wszystkie układy.

## StarFun nie znajduje słuchawek?

Wykonaj kolejno poniższe czynności:

- **Najpierw sparuj je w ustawieniach Bluetooth.** Słuchawki muszą być już połączone z telefonem, aby StarFun mogła z nich korzystać.
- **Sprawdź układ.** StarFun jest przeznaczona do modeli Huilian. Modele TigerBuilder (Airoha) korzystają z FlyCC, a modele HR — z BullSuper. Standardowa metoda identyfikacji układu polega na wypróbowaniu po kolei aplikacji ze strony [Przydatne aplikacje](/pl/useful-apps) i sprawdzeniu, która się połączy.
- **Nie łączy się żadna aplikacja?** Prawdopodobnie masz replikę bardzo niskiej klasy z układem Jieli, którego nie obsługuje żadna aplikacja społeczności. Oryginalne słuchawki Apple AirPods również nie reagują na te aplikacje.
- **Połączenie ciągle się zrywa?** Wyczyść pamięć parowania, wykonując reset kontrolera opisany w [przewodniku resetowania](/pl/articles/how-to-reset-fake-airpods). Ogólne problemy z parowaniem opisano w sekcji [Podróbki AirPods nie chcą się łączyć](/pl/articles/fake-airpods-wont-connect).

::: tip Chcesz parę, która działa ze StarFun?
Te wersje Huilian korzystają ze StarFun i mają iCloud Connect prosto z pudełka:

<span class="pick-buy">Pro 3 V7 Huilian ($67–68) w sklepach [Earhive](https://airreps.link/eprov7hl) [HiCity](https://airreps.link/hcprov7hl) [Jenny](https://airreps.link/jprov7hl)</span> <span class="pick-buy">AirPods 5.1 Huilian ($42–43) w sklepach [Earhive](https://airreps.link/e51hl) [HiCity](https://airreps.link/hc51hl) [Jenny](https://airreps.link/j51hl)</span>
:::

## Powiązane artykuły

- Masz model TigerBuilder? Przeczytaj [Przewodnik po FlyCC APK](/pl/articles/flycc-app-guide).
- Zastanawiasz się nad wyborem jednej z dwóch wersji V7? Porównaj [AirPods Pro 3 V7 Huilian i V7 TB](/pl/articles/airpods-pro-3-v7-huilian-vs-v7-tb).
- Korzystasz z replik na Macu? Przewodnik poleca modele Huilian. Zobacz [Czy podróbki AirPods działają z Makiem?](/pl/articles/fake-airpods-on-mac)
- Wszystkie aplikacje do pobrania w jednym miejscu: [Przydatne aplikacje](/pl/useful-apps).
- Chcesz kupić replikę Huilian? Rozwiąż [jednominutowy quiz](/pl/quiz) lub sprawdź [linki do sprzedawców AirPods Pro](/pl/links/pro).

## Zapytaj społeczność

Chcesz skorzystać z gotowego ustawienia korektora zamiast zaczynać od zera? Członkowie społeczności udostępniają własne ustawienia korektora na [Discordzie AirReps](https://airreps.link/dghelp), a większość presetów jest przypięta w kanale **#help-and-advice**. Podczas pytania podaj posiadaną wersję Huilian.

## FAQ

::: details Czy StarFun jest dostępna na iPhone’a?
Tak. StarFun jest dostępna w iOS App Store oraz jako APK na Androida. Linki do obu wersji znajdują się na stronie [Przydatne aplikacje](/pl/useful-apps#huilian).
:::

::: details Które repliki AirPods działają ze StarFun?
Repliki z układami Huilian: AirPods Pro 3 V7 Huilian i V6 Huilian, AirPods Pro 2 V5.4 i V5.3 Huilian oraz AirPods 4 V2 Huilian i AirPods 5.1 Huilian. W przewodniku po oprogramowaniu sprzętowym podano układy Huilian 247, 277, 377 i 377H3 jako obsługiwane przez StarFun.
:::

::: details Jakiej aplikacji używają repliki TigerBuilder?
FlyCC. Modele TigerBuilder, w tym AirPods Pro 3 V7 TB, korzystają z FlyCC, a StarFun jest przeznaczona do układów Huilian. Wgranie oprogramowania sprzętowego dla innego układu może uszkodzić słuchawki, dlatego zawsze dobieraj aplikację do układu.
:::

::: details Skąd pobrać StarFun APK?
Z [linku do pobrania StarFun](https://airreps.link/starfun) na stronie [Przydatne aplikacje](/pl/useful-apps#huilian). Jeśli Android blokuje instalację, włącz w ustawieniach opcję „Instalowanie z nieznanych źródeł”.
:::
