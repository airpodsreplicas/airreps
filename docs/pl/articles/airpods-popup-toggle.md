---
title: 'Włącz lub wyłącz wyskakujące okienko AirPods na iOS (lub zmień numer seryjny)'
description: 'Wyskakujące okienko parowania iOS w Pro 3 V7 TB to flaga w oprogramowaniu układowym. Przywróć okienko i numer seryjny jednym kliknięciem w AirReps Studio (lub wgraj firmware ULTRA) albo użyj FlyCC / narzędzia CLI.'
category: Korzystanie z replik
order: 18
---

# Włącz lub wyłącz wyskakujące okienko AirPods na iOS (lub zmień numer seryjny)

::: tip Najprostsza opcja: użyj AirReps Studio w Chrome lub Edge
Bez telefonu z Androidem i komend w terminalu: **[AirReps Studio](https://studio.airpodsreplicas.com)** przywraca zarówno wyskakujące okienko iOS, jak i numer seryjny jednym kliknięciem bezpośrednio w Chrome lub Edge na komputerze — oraz zawiera społecznościowe oprogramowanie **`V310.1.865.10.ULTRA`** (tłumaczenie na żywo, dźwięki AirPods Pro 48 kHz i przywrócone okienko) oraz pełną zgodność `v1.1.0` z FlyCC, StarFun i BullSuper. **[Otwórz AirReps Studio →](https://studio.airpodsreplicas.com)**
:::

Animowane okienko „AirPods połączone” na iPhonie działa w większości replik — ale nie każdemu ono odpowiada. Niektórzy chcą je wyłączyć (zwraca uwagę lub pojawia się na urządzeniu, na którym tego nie chcą). Inni stracili je po aktualizacji oprogramowania układowego w FlyCC, kupili parę bez niego albo utknęli, bo poprzedni właściciel je wyłączył. Dobra wiadomość: **to tylko ustawienie w oprogramowaniu układowym, które można przełączyć**, i działa w obie strony.

::: info Jakich modeli dotyczy ten poradnik
Ta strona dotyczy **AirPods Pro 3 V7 TB** (oprogramowanie TigerBuilder / YFY). Przełącznik okienka jest tam flagą w firmware. Inne modele replik udostępniają tę opcję inaczej lub wcale — nie zakładaj, że ten sam przełącznik lub narzędzie zadziała na nich.
:::

> **Krótka odpowiedź:** Wyskakujące okienko to flaga zapisana w oprogramowaniu układowym słuchawek (ustawienie `id 3`), a nie ustawienie telefonu czy aplikacji. Najszybszym sposobem, aby je przywrócić lub przełączyć — i przywrócić numer seryjny — jest jedno kliknięcie w **[AirReps Studio](https://studio.airpodsreplicas.com)** w Chrome lub Edge (które zawiera również firmware `V310.1.865.10.ULTRA` z tłumaczeniem na żywo, przywróconym okienkiem i dźwiękami AirPods Pro 48 kHz). Jako alternatywę możesz użyć przełącznika **„Popup Off”** w [FlyCC](/pl/useful-apps#tigerbuilder) na Androidzie albo bezpłatnego narzędzia CLI [airreps-popup](#nie-masz-androida-bezplatne-narzedzie-dla-mac-lub-pc) na Macu lub Windows. Zmiana zapisuje się w słuchawkach i obowiązuje na każdym telefonie, w tym na iPhonie.

Ponieważ flaga zapisana jest w samych słuchawkach, zmieniasz ją tylko raz na dowolnym urządzeniu, a potem używasz słuchawek na iOS jak zwykle. Nie musisz tego przełączać na każdym telefonie osobno.

::: warning To ustawienie nie jest trwałe po aktualizacji
Standardowa aktualizacja oprogramowania układowego w FlyCC może zresetować ustawienie okienka (oraz numer seryjny), więc po aktualizacji trzeba je zastosować ponownie. Przywróć oba jednym kliknięciem w **[AirReps Studio](https://studio.airpodsreplicas.com)** (lub wgraj tam `V310.1.865.10.ULTRA`, aby okienko działało od razu), albo włącz ponownie przełącznik **„Popup Off”** w [FlyCC](/pl/useful-apps#tigerbuilder) na Androidzie / bezpłatnym [narzędziu CLI dla Mac/Windows](#nie-masz-androida-bezplatne-narzedzie-dla-mac-lub-pc) poniżej.
:::

## Włącz lub wyłącz je w FlyCC

FlyCC to aplikacja towarzysząca dla układów TigerBuilder/Airoha; na tym chipsecie udostępnia przełącznik okienka bezpośrednio. Pobierz plik APK na Androida ze strony [Przydatne aplikacje](/pl/useful-apps#tigerbuilder), jeśli jeszcze go nie masz; instalację opisuje [przewodnik po aplikacji FlyCC](/pl/articles/flycc-app-guide).

1. Otwórz **FlyCC** i połącz słuchawki (wyjęte z etui, otwarte wieczko).
2. Na stronie urządzenia przewiń na sam dół.
3. Znajdź opcję **„Popup Off”**.
   - Włącz ją (**on**), aby wyłączyć wyskakujące okienko iOS.
   - Wyłącz ją (**off**), aby przywrócić wyskakujące okienko.

To wszystko. Słuchawki zachowają to ustawienie po rozłączeniu.

> **Wskazówka:** Nie pomyl tej opcji z **„Flycc popup”** — tamten przełącznik dotyczy tylko *własnej* karty w aplikacji FlyCC, a nie wyskakującego okienka iOS.

### „Nie widzę przełącznika Popup Off”

Trzy przyczyny, w kolejności:

- **Słuchawki nie są połączone.** Ten wiersz pozostaje ukryty, dopóki urządzenie nie połączy się w FlyCC.
- **Patrzysz na zły przełącznik.** „Flycc popup” to nie ta opcja; przewiń niżej do „Popup Off”.
- **Masz starą wersję FlyCC.** Zaktualizuj aplikację do najnowszej wersji ze strony [Przydatne aplikacje](/pl/useful-apps).

## Nie masz Androida? Bezpłatne narzędzie dla Mac lub PC {#nie-masz-androida-bezplatne-narzedzie-dla-mac-lub-pc}

Przełącznik okienka jest dostępny w FlyCC na Androidzie, a nie każdy ma telefon z Androidem. Społecznościowe narzędzie **airreps-popup** robi dokładnie to samo z komputera **Mac lub Windows PC** przez Bluetooth:

- `off` — usuwa wyskakujące okienko.
- `on` — przywraca je z powrotem.
- `status` — odczytuje bieżący stan bez wprowadzania zmian.

Komunikuje się z tą samą flagą w firmware, więc efekt jest identyczny jak w FlyCC i przenosi się na iPhone’a.

### Uruchamianie

Najpierw sparuj słuchawki z komputerem, **wyjęte z etui**. Następnie wklej polecenie dla swojego systemu do terminala i wybierz opcję z menu:

**macOS (Terminal):**

```sh
curl -fsSL https://raw.githubusercontent.com/airpodsreplicas/airreps-popup/main/install.sh | bash
```

**Windows (PowerShell):**

```powershell
irm https://raw.githubusercontent.com/airpodsreplicas/airreps-popup/main/install.ps1 | iex
```

Narzędzie samo zainstaluje wszystko, czego potrzebuje, w tym Pythona. W menu wybierz **1**, aby usunąć okienko, lub **2**, aby je przywrócić. Wyświetli listę sparowanych słuchawek — wskaż swoje.

Możesz pominąć menu za pomocą parametru:

```sh
curl -fsSL https://raw.githubusercontent.com/airpodsreplicas/airreps-popup/main/install.sh | bash -s -- off
```

W systemie Windows ustaw najpierw zmienną polecenia, a potem wklej polecenie: `$env:AIRREPS_POPUP_CMD='off'`.

Pliki do pobrania i pełne instrukcje znajdziesz w projekcie: **[airreps-popup na GitHub](https://github.com/airpodsreplicas/airreps-popup)**.

## Zmień numer seryjny

Numer seryjny (widoczny w Ustawienia → Ogólne → To urządzenie oraz w ustawieniach Bluetooth) to ten sam rodzaj danych w firmware co flaga okienka — i to samo narzędzie potrafi go zmienić. Tak jak w przypadku okienka, aktualizacja oprogramowania układowego go usuwa i trzeba go wpisać ponownie.

Wyświetl bieżący numer seryjny:

```sh
airreps-popup serial
```

Ustaw nowy (standardowy format AirPods to 10 znaków ASCII, maks. 30):

```sh
airreps-popup serial QXNRHHYXP6
```

Narzędzie zapisuje numer w obu słuchawkach i odczytuje go z powrotem. Nowa wartość pojawi się po ponownym połączeniu lub sparowaniu. Pamiętaj, że indywidualne numery seryjne lewej i prawej słuchawki są zapisane fabrycznie i nie ulegają zmianie.

## Warto wiedzieć

- **Zmiana jest odwracalna.** Jeśli wyłączysz okienko i zmienisz zdanie, uruchom `on` (lub przełącz z powrotem opcję w FlyCC). Nie jest to zmiana na stałe.
- **Zapisuje się w słuchawkach, nie w telefonie.** Po zmianie obowiązuje na iPhonie, Macu i każdym innym telefonie — aż do aktualizacji firmware, po której wystarczy ją ponowić.
- **Jedna aplikacja naraz.** Kanał sterowania jest wyłączny — rozłącz FlyCC przed użyciem narzędzia PC i odwrotnie.
- **Nie każdy model ma tę flagę.** To funkcja modelu **Pro 3 V7 TB** (oprogramowanie YFY). Budżetowe klony Jieli jej nie udostępniają, a inne układy Airoha mają inny układ ustawień — narzędzie PC sprawdza urządzenie i odmawia zapisu, jeśli nie odpowiada na kanale YFY.

## FAQ

::: details Czy wyłączenie okienka sprawi, że słuchawki przestaną działać z iPhonem?
Nie. Usuwa to wyłącznie animację połączenia. Parowanie, dźwięk, ANC, sterowanie i wskaźnik baterii działają dokładnie tak samo.
:::

::: details Czy wyskakujące okienko jest domyślnie włączone?
Zazwyczaj tak. Ten poradnik przydaje się głównie osobom, które chcą je wyłączyć, albo kupiły parę z wyłączonym okienkiem.
:::

::: details Czy po wyłączeniu okienka nadal mogę normalnie parować słuchawki?
Tak. Sparujesz je w ustawieniach Bluetooth jak każde inne słuchawki; po prostu nie będzie się pojawiać animowana karta.
:::

::: details Czy aktualizacja oprogramowania układowego zresetuje to ustawienie?
Wgranie firmware może zresetować ustawienia. Sprawdź stan poleceniem `status` (lub w FlyCC / AirReps Studio) po każdej aktualizacji i ustaw je ponownie w razie potrzeby.
:::
