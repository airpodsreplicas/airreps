---
title: 'AirReps Studio: Bezpłatna aplikacja przeglądarkowa dla replik AirPods'
description: 'Używaj AirReps Studio v1.5.0 w Chrome lub Edge jako bezpłatnej alternatywy dla FlyCC, StarFun i BullSuper na PC i Mac — wgraj ULTRA v1.5.0, aby uzyskać prawdziwe połączenie Apple iCloud na Pro 3 V7 TB i Pro 2 V5.3 TB, 10-pasmowy korektor EQ i ANC.'
category: Korzystanie z replik
order: 1
---
# AirReps Studio: bezpłatna przeglądarkowa aplikacja towarzysząca dla replik AirPods

![AirReps Studio — Twoje AirReps w pełni odblokowane](/images/airreps-studio/banner.png)

::: tip Uruchom AirReps Studio v1.5.0 — prawdziwe Apple iCloud Connect dla TigerBuilder, bezpłatnie i bez instalacji
Pomiń instalowanie APK z nieoficjalnych źródeł i przełączanie się między osobnymi aplikacjami na telefonie. **[AirReps Studio](https://studio.airpodsreplicas.com)** (`v1.5.0`) łączy się bezpośrednio z replikami AirPods **TigerBuilder (Airoha)**, **Huilian** i **HR** w przeglądarkach **Chrome lub Edge** na komputerze — zapewniając **prawdziwe Apple iCloud Connect (`MagicPairing CID 0x0030`)** dla modeli **AirPods Pro 3 V7 TB** (`V310.1.865.10.ULTRA.v1.5.0`) i **AirPods Pro 2 V5.3 TB** (`V310.1.705.59.ULTRA.v1.5.0`). Wszystko działa lokalnie w przeglądarce, a kod jest dostępny jako open source na **[GitHubie](https://github.com/airpodsreplicas/airreps-studio)**.
:::

<p><a class="app-download" href="https://studio.airpodsreplicas.com" target="_blank" rel="noreferrer">Otwórz AirReps Studio →</a></p>

> **Krótka odpowiedź:** **AirReps Studio `v1.5.0`** ([studio.airpodsreplicas.com](https://studio.airpodsreplicas.com)) to bezpłatna aplikacja internetowa typu open source dla **Mac, Windows i Linux** (Chrome lub Edge), która zapewnia **pełną zgodność funkcji** z aplikacjami **FlyCC** (TigerBuilder), **StarFun** (Huilian) i **BullSuper** (HR) — bez instalacji. Wersja **`v1.5.0`** wprowadza **prawdziwe Apple iCloud Connect (`MagicPairing CID 0x0030` z AES-SIV, synchronizacją AWS lewej i prawej słuchawki oraz rotacją BLE RPA)** dla modeli **AirPods Pro 3 V7 TB** (`V310.1.865.10.ULTRA.v1.5.0`) i **AirPods Pro 2 V5.3 TB** (`V310.1.705.59.ULTRA.v1.5.0`), **weryfikację SHA-256 `0x0431` bezpośrednio na słuchawkach**, **o 15% łagodniejsze, wypełnione ciszą do poziomu zero, 48-kHz dźwięki AirPods Pro**, jawne oznaczenia rewizji **`.v1.5.0`** oraz awaryjną obsługę **BLE GATT (Beta)** dla macOS AB1562AE — a także zapisywany **korektor na żywo z 10 pasmami**, **laboratorium Acoustic Sound Check**, sceny ANC i suwaki poziomu, funkcję Hearing Assistance 3×3, sterowanie AirPods Max, zmianę przypisania funkcji trzonków, gesty głową, wskaźniki ładowania na żywo oraz przywracanie wyskakującego okienka i numeru seryjnego iOS jednym kliknięciem.

Przez lata dostrajanie replik AirPods oznaczało konieczność korzystania z zamkniętych aplikacji mobilnych — FlyCC dla TigerBuilder, StarFun dla Huilian i BullSuper dla HR — a do niektórych zmian oprogramowania układowego lub napraw wyskakujących okienek potrzebne było urządzenie z Androidem. **AirReps Studio** łączy wszystkie trzy ekosystemy chipsetów w jednym szybkim i przejrzystym studiu internetowym na komputer, które komunikuje się bezpośrednio ze sparowanymi słuchawkami przez Web Serial Bluetooth RFCOMM (a w przypadku macOS AB1562AE oferuje też awaryjną obsługę **BLE GATT (Beta)**). Żadne dane nie są wysyłane na serwer; każda ramka protokołu, weryfikacja oprogramowania układowego SHA-256 `0x0431` bezpośrednio na słuchawkach i test audio odbywają się lokalnie w przeglądarce.

<CommunityCta variant="apps" />

## Co nowego w AirReps Studio v1.5.0

- **Prawdziwe Apple iCloud Connect (`MagicPairing CID 0x0030`):** Modele **AirPods Pro 3 V7 TB** (`V310.1.865.10.ULTRA.v1.5.0`) i **AirPods Pro 2 V5.3 TB** (`V310.1.705.59.ULTRA.v1.5.0`) obsługują teraz autentyczny Apple MagicPairing z **szyfrowaniem AES-SIV**, **synchronizacją kluczy AWS lewej i prawej słuchawki** oraz **rotacją BLE RPA** — umożliwiając płynne przełączanie połączenia iCloud między iPhone’em, iPadem i komputerem Mac, przy jednoczesnym zachowaniu łączności Bluetooth multipoint z 3 urządzeniami.
- **Weryfikacja SHA-256 `0x0431` bezpośrednio na słuchawkach:** Przed zatwierdzeniem ponownego uruchomienia weryfikuje zapisaną partycję oprogramowania układowego bezpośrednio na krzemie słuchawek za pomocą SHA-256 RACE `0x0431`.
- **O 15% łagodniejsze, wypełnione ciszą do poziomu zero, 48-kHz dźwięki AirPods Pro:** Dołączone oprogramowanie układowe `ULTRA v1.5.0` wykorzystuje o 15% cichsze, wypełnione ciszą do poziomu zero dźwięki 48 kHz, które nie ulegają obcięciu ani nagłemu przerwaniu.
- **Jawne oznaczenia rewizji `.v1.5.0`:** Dołączone kompilacje ULTRA mają wyraźny sufiks wersji `.v1.5.0` (`V310.1.865.10.ULTRA.v1.5.0` i `V310.1.705.59.ULTRA.v1.5.0`), dzięki czemu od razu sprawdzisz, która rewizja jest wgrana do słuchawek.
- **Awaryjna obsługa BLE GATT (Beta) dla macOS AB1562AE:** Łączy się z modelami Airoha AB1562AE (takimi jak AirPods Pro 2 V5.2 TB lub AirPods Max V3 TB) przez Web Bluetooth BLE GATT, gdy w macOS interfejs szeregowy RFCOMM nie jest dostępny.

## Obsługiwane chipsety i zastępowane aplikacje towarzyszące

AirReps Studio automatycznie wykrywa, z jakim protokołem chipsetu komunikują się słuchawki, dzięki czemu jest prawdziwym, kompleksowym **zamiennikiem FlyCC na PC i Mac**, **internetowym zamiennikiem StarFun** i **zamiennikiem BullSuper dla HR**:

| Rodzina chipsetów | Zastępowana aplikacja mobilna | Przykładowe modele replik | Protokół | Najważniejsze funkcje AirReps Studio v1.5.0 |
| :--- | :--- | :--- | :--- | :--- |
| **TigerBuilder / Airoha** (`AB157x`, `AB1562`) | [FlyCC](/pl/articles/flycc-app-guide) | Pro 3 V7 TB, Pro 3 V6 TB, Pro 2 V5.3 TB / V5.2 TB, AirPods 4 V3 TB / V2 TB, AirPods Max V3 TB | Airoha RACE + YFY przez SPP (+ awaryjna obsługa BLE GATT Beta w macOS AB1562AE) | Automatyczne zatwierdzanie FOTA dla obu słuchawek z weryfikacją SHA-256 `0x0431` bezpośrednio na słuchawkach, oprogramowanie układowe **`ULTRA v1.5.0`** (**prawdziwe Apple iCloud Connect `MagicPairing CID 0x0030`** dla Pro 3 V7 TB i Pro 2 V5.3 TB, Live Translation, przywracanie wyskakującego okienka i o 15% łagodniejsze, wypełnione ciszą dźwięki 48 kHz), przywracanie wyskakującego okienka i numeru seryjnego iOS jednym kliknięciem, korektor PEQ na żywo z 10 pasmami (4 sloty pamięci flash), ANC i sceny FlyCC ANC (`Traffic / Indoor / Meditation`), czułość na wiatr, kalibracja/synchronizacja żyroskopu dźwięku przestrzennego, Call Control (End Call), suwaki czułości wykrywania w uchu L/R (z resetem do 40%), czułość i czas naciśnięcia, sterowanie AirPods Max (Digital Crown, cykl przycisku ANC, Headset Style), Find My Buds, NVKEY Lab |
| **Huilian** (`377H3`, `247`, `277`) | [StarFun](/pl/articles/starfun-app-guide) | Pro 3 V7 Huilian, Pro 3 V6 Huilian, Pro 2 V5.4 / V5.3 Huilian, AirPods 4 V2 Huilian, AirPods 5.1 Huilian | StarFun `0xC0` LFSR + `55 AA` OTA | Uzgadnianie LFSR, ANC / Adaptive / Wind, Conversation Awareness, Personalized Volume, Loud Sound Reduction, Spatial Audio, Hearing Assistance 3×3 + oddzielne suwaki L/R, wbudowany korektor i korektor na żywo z 10 pasmami + **SLEQ v2 Flash Save/Read** (ustawienia są zachowywane po ponownym uruchomieniu), uwzględniająca kontekst zmiana przypisania funkcji trzonków, wskaźniki ładowania na żywo i aktualizacje stanu, eksperymentalne wgrywanie OTA `.up` *(zalecana ostrożność)* |
| **HR** (kompilacje BullSuper Airoha) | BullSuper / G&Link | Pro 2 V5.3 HR, Pro 2 V5.2 HR, starsze modele HR | BullSuper AT przez SPP `0x1101` | Pełna obsługa AT przez SPP: ANC / Off / Transparency / Adaptive, suwaki poziomu ANC i Transparency, wbudowane presety korektora, zmiana przypisania funkcji trzonków + 4-trybowy cykl ANC, czułość naciśnięć dla każdej słuchawki, Game Mode, Voice Wake, iOS Popup, In-Ear, Conversation Awareness, Head Gestures (akceptowanie skinieniem/potrząśnięciem głowy), zapis numerów seryjnych etui i lewej/prawej słuchawki, wskaźniki ładowania na żywo, eksport metadanych sprzętu/etui i karty QC |

Jeśli słuchawki nie reagują na protokoły TigerBuilder, Huilian ani HR, prawdopodobnie mają budżetowy chipset Jieli lub Bluetrum, który nie obsługuje protokołu aplikacji towarzyszącej.

![Interfejs AirReps Studio na komputerze dla słuchawek TigerBuilder, Huilian i HR](/images/airreps-studio/studio-hero.png)

## Najważniejsze funkcje AirReps Studio

### 1. Wgrywanie niestandardowego oprogramowania układowego, prawdziwe iCloud Connect i przywracanie wyskakującego okienka iOS

AirReps Studio umożliwia **aktualizowanie oprogramowania układowego replik AirPods bezpośrednio w przeglądarce** bez instalowania APK z nieoficjalnych źródeł ani uruchamiania poleceń terminala:

- **Automatyczne zatwierdzanie FOTA TigerBuilder / Airoha dla obu słuchawek z weryfikacją:** Każda dołączona oficjalna i społecznościowa kompilacja jest weryfikowana lokalnie za pomocą sumy kontrolnej SHA-256, sprawdzana pod kątem zgodności z docelowym chipsetem, a po wgraniu potwierdzana przez **weryfikację SHA-256 `0x0431` bezpośrednio na słuchawkach** przed zatwierdzeniem — dzięki czemu lewa i prawa słuchawka pozostają zsynchronizowane podczas ponownego uruchamiania.
- **Dołączone oprogramowanie układowe `ULTRA v1.5.0` z prawdziwym Apple iCloud Connect:**
  - **AirPods Pro 3 V7 TB (`V310.1.865.10.ULTRA.v1.5.0`):** Dodaje **prawdziwe Apple iCloud Connect (`MagicPairing CID 0x0030` z AES-SIV, synchronizacją AWS lewej i prawej słuchawki oraz rotacją BLE RPA)**, **Live Translation** (z iPhone’em zgodnym z Apple Intelligence), **o 15% łagodniejsze, wypełnione ciszą do poziomu zero, 48-kHz dźwięki AirPods Pro**, **brak szumu podczas bezczynności** oraz **przywrócone natywne wyskakujące okienko parowania iOS** — z jawnym oznaczeniem rewizji `.v1.5.0`.
  - **AirPods Pro 2 V5.3 TB (`V310.1.705.59.ULTRA.v1.5.0`):** Dodaje te same **prawdziwe Apple iCloud Connect (`MagicPairing CID 0x0030`)**, **o 15% łagodniejsze, wypełnione ciszą do poziomu zero, 48-kHz dźwięki AirPods Pro** oraz jawne oznaczenie rewizji `.v1.5.0` w flagowej kompilacji TigerBuilder dla Pro 2.
- **Przełączanie wyskakującego okienka iOS i zarządzanie numerem seryjnym jednym kliknięciem:** Chcesz przywrócić lub wyłączyć animowane okienko połączenia iOS w Pro 3 V7 TB, ale nie masz telefonu z Androidem? Przełącz flagę wyskakującego okienka i przywróć numer seryjny jednym kliknięciem bezpośrednio w Studio (zobacz też nasz dedykowany [poradnik dotyczący wyskakującego okienka iOS](/pl/articles/airpods-popup-toggle)).
- **Eksperymentalne wgrywanie OTA Huilian `.up` (zalecana ostrożność):** Właściciele słuchawek Huilian mogą dodać pakiet oprogramowania układowego StarFun `.up` bezpośrednio na karcie Firmware. AirReps Studio lokalnie weryfikuje nagłówek `CONFIG`, tabelę partycji `FIRM`/`OTAP`, CRC-16/CCITT i SHA-256, a następnie przeprowadza rygorystyczne kontrole przed rozpoczęciem (obie słuchawki muszą być wyjęte z etui i połączone, poziom baterii **≥ 40% i brak ładowania**, potwierdzona obsługa OTA `C013`) oraz wymaga jawnego potwierdzenia **Discretion Advised** przed wgraniem.

![Eksperymentalne narzędzie AirReps Studio do wgrywania oprogramowania układowego OTA StarFun .up dla Huilian z kontrolami bezpieczeństwa przed rozpoczęciem](/images/airreps-studio/huilian-ota.png)

::: warning Wgrywanie OTA Huilian wiąże się z większym ryzykiem niż FOTA TigerBuilder
W przeciwieństwie do aktualizacji TigerBuilder synchronizujących obie słuchawki, StarFun wgrywa oprogramowanie do słuchawek Huilian **kolejno, po jednej słuchawce naraz**: po zakończeniu aktualizacji i ponownym uruchomieniu pierwszej słuchawki należy połączyć się ponownie i wgrać ten sam obraz `.up` do drugiej (chyba że oprogramowanie układowe obsługuje synchronizację obu słuchawek). Zawsze wyłącz multipoint na innych telefonach, trzymaj obie słuchawki poza etui i nigdy nie wgrywaj niezweryfikowanego pliku `.up`. Przed aktualizacją dowolnego chipsetu przeczytaj [Jak bezpiecznie aktualizować oprogramowanie układowe podrobionych AirPods](/pl/articles/how-to-update-fake-airpods-firmware).
:::

### 2. Korektor parametryczny na żywo z 10 pasmami i laboratorium Acoustic Sound Check

Wiele replik już po wyjęciu z pudełka ma podbite basy lub lekko uwypukloną górną średnicę. AirReps Studio zapewnia **korektor parametryczny z 10 pasmami** działający w czasie rzeczywistym. Zmiany są zapisywane bezpośrednio w sprzętowym procesorze DSP słuchawek, dzięki czemu ustawienia brzmienia pozostają z nimi po połączeniu z iPhonem, iPadem, urządzeniem z Androidem i komputerem Mac:

- **Krzywa w czasie rzeczywistym i starannie dobrane presety:** Zacznij od ustawienia **Flat**, **Pro 3 Balanced**, **Deep Bass**, **Vocal Clarity**, **Energetic V** lub **Warm & Smooth**, a następnie zmieniaj na żywo dowolne z 10 pasm podczas odtwarzania muzyki.
- **Trwałe ustawienia korektora sprzętowego dla wszystkich 3 chipsetów:** Zapisz do **4 własnych ustawień PEQ w pamięci flash** słuchawek TigerBuilder, korzystaj z wbudowanego korektora i korektora na żywo z 10 pasmami oraz funkcji **SLEQ v2 Flash Save/Read** (ustawienia są zachowywane po ponownym uruchomieniu) w Huilian lub przełączaj wbudowane presety korektora w HR.
- **Jednolinijkowe kody udostępniania na Discordzie:** Wyeksportuj dowolną krzywą korektora jako pojedynczy ciąg `AIRREPS-EQ1:...` i udostępnij go na Discordzie AirReps albo wklej kod innej osoby, aby natychmiast wczytać dokładnie te same 10 pasm.

Bezpośrednio pod korektorem znajduje się **laboratorium Acoustic Sound Check & Audition**, niewymagające żadnych dodatkowych zależności — studio Web Audio do testowania ustawień korektora i kontroli jakości sprzętu:

- **Test stereo i balansu (`L`, `L+R`, `R`, `L → C → R`):** Studyjne dźwięki kierowane do konkretnych kanałów pozwalają sprawdzić orientację lewej i prawej słuchawki, środek sceny oraz to, czy oba przetworniki mają taką samą głośność.
- **Generator szumu do testowania ANC i izolacji:** Generuj **Cabin Rumble** (szum brązowy z filtrem dolnoprzepustowym i dudnieniem kabiny 95 Hz do testowania ANC), **Cafe & Street** (ciepły szum różowy, ukształtowany pod kątem mowy w tle, do testowania trybu Transparency) oraz **White Noise** (do sprawdzania szczelności końcówek i szumu).
- **Przemiatanie przetwornika 20 Hz–20 kHz i częstotliwości kontrolne:** Przeskanuj pełny słyszalny zakres albo wybierz szybkie tony (**40 Hz** — subbas, **100 Hz** — uderzenie, **1 kHz** — wokal, **4 kHz** — prezencja, **10 kHz** — góra), by wykryć brzęczenie lub nierównowagę przetworników.
- **Pętla odsłuchu korektora na żywo:** Odsłuchuj na żywo **Bass**, **Mids** i **Air**; opcjonalny podgląd korektora w przeglądarce wyłącza się automatycznie po podłączeniu sprzętu, aby nie nakładać korekcji dwukrotnie.

![Presety korektora parametrycznego AirReps Studio z 10 pasmami i laboratorium Acoustic Sound Check Audition](/images/airreps-studio/sound-check-lab.png)

### 3. Pełna obsługa ANC, audio, funkcji słuchowych, gestów i AirPods Max

AirReps Studio `v1.5.0` udostępnia wszystkie niskopoziomowe ustawienia z trzech ekosystemów aplikacji towarzyszących — w tym opcje, które iOS ukrywa lub których nie synchronizuje w replikach:

- **Kontrola hałasu, sceny i suwaki poziomu:** Przełączaj między ANC, Transparency, Adaptive i Off na wszystkich trzech chipsetach; wybieraj **sceny ANC FlyCC (`Traffic / Indoor / Meditation`)** i ustawiaj czułość na wiatr w TigerBuilder; dostosowuj **ANC / Adaptive / Wind** w Huilian; a w HR ustawiaj **poziom ANC i Transparency** oraz **4-trybowy cykl ANC**.
- **Hearing Assistance i inteligentne audio Huilian:** Odblokuj **Hearing Assistance 3×3 + oddzielne suwaki L/R**, **Conversation Awareness**, **Personalized Volume** i **Loud Sound Reduction** przez natywne uzgadnianie StarFun LFSR.
- **Dźwięk przestrzenny, czujniki i sterowanie AirPods Max:** Kalibruj/synchronizuj żyroskop dźwięku przestrzennego, dostosowuj **suwaki czułości wykrywania w uchu L/R** (z resetem do 40%), uruchamiaj **Find My Buds** i konfiguruj **sterowanie AirPods Max** (kierunek Digital Crown, cykl przycisku ANC i Headset Style) w TigerBuilder.
- **Zmiana przypisania funkcji trzonków, sterowanie połączeniami i dodatkowe opcje HR:** Dostosuj czułość i czas naciśnięcia oraz **Call Control (End Call)** w TigerBuilder; zmieniaj przypisanie funkcji trzonków za pomocą **funkcji uwzględniającej kontekst** w Huilian; w HR przełączaj **czułość naciśnięć dla każdej słuchawki**, **Game Mode**, **Voice Wake**, **iOS Popup**, **In-Ear**, **Conversation Awareness** i **Head Gestures (akceptowanie skinieniem/potrząśnięciem głowy)**.

### 4. Naprawa identyfikacji, wskaźniki ładowania na żywo, udostępniane karty QC i Advanced Lab

Każda połączona para udostępnia pełny odczyt sprzętu i zestaw narzędzi konserwacyjnych:

- **Weryfikacja chipsetu, oprogramowania układowego i metadanych etui:** Natychmiast sprawdź dokładny model krzemu, wersję oprogramowania układowego (w tym jawne oznaczenia rewizji ULTRA `.v1.5.0`) oraz metadane sprzętu i etui HR — przydatne od razu po dostawie, by sprawdzić, czy otrzymany model jest zgodny z zamówieniem.
- **Naprawa nazw Bluetooth i numery seryjne słuchawek:** Napraw niezgodne nazwy Bluetooth lewej i prawej słuchawki we wszystkich zapisanych rejestrach na obu słuchawkach oraz sprawdzaj lub zapisuj numery seryjne etui i lewej/prawej słuchawki w kompilacjach TigerBuilder i HR.
- **Wskaźniki ładowania na żywo i aktualizacje stanu:** Obserwuj w czasie rzeczywistym wskaźniki naładowania lewej słuchawki, prawej słuchawki i etui oraz pasywne aktualizacje stanu, nie przerywając odtwarzania audio.
- **Udostępniane karty QC:** Eksportuj czytelną kartę weryfikacji sprzętu z podsumowaniem chipsetu, oprogramowania układowego i stanu, aby udostępnić ją na Reddicie lub Discordzie, prosząc o sprawdzenie QC.
- **Advanced Lab:** Zaawansowani użytkownicy i deweloperzy mogą korzystać z **inspektora NVKEY**, **narzędzia do zrzutu oprogramowania układowego** i **konsoli pakietów na żywo** do szczegółowej diagnostyki.

## Jak połączyć słuchawki (instrukcja krok po kroku)

AirReps Studio nie wymaga **instalowania żadnego oprogramowania** w systemach macOS, Windows ani Linux:

1. **Sparuj słuchawki z komputerem** w Ustawieniach systemowych macOS, ustawieniach Bluetooth systemu Windows lub menedżerze Bluetooth w systemie Linux.
2. **Wyjmij obie słuchawki z etui ładującego**, aby lewa i prawa pozostały połączone i aktywne.
3. **Zamknij wszystkie mobilne aplikacje towarzyszące** (`FlyCC`, `StarFun` lub `BullSuper`) w telefonie — kanały sterujące Bluetooth RFCOMM pozwalają na połączenie tylko jednej aplikacji naraz.
4. Otwórz **[studio.airpodsreplicas.com](https://studio.airpodsreplicas.com)** w przeglądarce **Google Chrome** lub **Microsoft Edge** (przeglądarkach komputerowych obsługujących Web Serial Bluetooth RFCOMM i Web Bluetooth).
5. Kliknij **Połącz słuchawki**, wybierz sparowaną replikę AirPods w oknie wyboru portu Bluetooth przeglądarki i poczekaj kilka sekund, aż Studio rozpozna chipset i wczyta bieżące ustawienia. *(W systemie macOS, jeśli para Huilian lub **AB1562AE** nie jest widoczna przez RFCOMM, wybierz **Połącz przez macOS Bridge** lub **Połącz przez BLE (Beta)**.)*

### Korzystanie z AirReps Studio na Androidzie lub iPhonie (bez komputera)

- **Android (Chrome, Edge lub Brave):** Otwórz **[studio.airpodsreplicas.com](https://studio.airpodsreplicas.com)** bezpośrednio na telefonie z Androidem, wyjmij obie słuchawki z etui (najpierw zamknij FlyCC / StarFun) i wybierz **Połącz przez BLE (Beta)**. Słuchawki TigerBuilder obsługują sterowanie na żywo, ANC, korektor z 10 pasmami, wyskakujące okienko, Pro Live Tuning i aktualizacje oprogramowania układowego przez BLE *(około 15–20 min przez BLE w porównaniu z około 8 min na komputerze)*; Huilian obsługuje sterowanie i ustawienia przez BLE.
- **iPhone / iPad (przez Bluefy — funkcja eksperymentalna):** Apple blokuje Web Bluetooth w Safari i wszystkich standardowych przeglądarkach iOS. Jeśli nie masz komputera, zainstaluj bezpłatną aplikację **[Bluefy – przeglądarka Web BLE](https://apps.apple.com/app/bluefy-web-ble-browser/id1492822055)** z App Store, otwórz `studio.airpodsreplicas.com` w Bluefy i wybierz **Połącz przez BLE (Beta)**. Podczas wgrywania nie pozwól, by ekran zgasł; jeśli to możliwe, komputerowe Chrome/Edge nadal zapewniają najszybsze i najbardziej niezawodne działanie.

::: tip Nie masz jeszcze słuchawek pod ręką? Wypróbuj narzędzia offline i symulatory
**Korektor z 10 pasmami**, **laboratorium Acoustic Sound Check** i **katalog oprogramowania układowego** działają w każdej nowoczesnej przeglądarce bez podłączania sprzętu. Możesz też od razu poznać cały interfejs za pomocą wbudowanych symulatorów sprzętu: [demo TigerBuilder](https://studio.airpodsreplicas.com/?demo=tb), [demo Huilian](https://studio.airpodsreplicas.com/?demo=huilian) lub [demo HR](https://studio.airpodsreplicas.com/?demo=hr).
:::

## Powiązane poradniki

- Zobacz wszystkie mobilne i komputerowe aplikacje towarzyszące w sekcji [Przydatne aplikacje](/pl/useful-apps).
- Potrzebujesz aplikacji mobilnej dla modeli Airoha? Przeczytaj [poradnik aplikacji FlyCC](/pl/articles/flycc-app-guide).
- Używasz słuchawek Huilian z Androidem lub iPhone’em? Przeczytaj [poradnik aplikacji StarFun](/pl/articles/starfun-app-guide).
- Przeczytaj najważniejsze zasady zapobiegania uszkodzeniu urządzenia w poradniku [Jak bezpiecznie aktualizować oprogramowanie układowe podrobionych AirPods](/pl/articles/how-to-update-fake-airpods-firmware).
- Chcesz tylko włączyć lub wyłączyć kartę połączenia iOS albo zmienić numer seryjny? Zobacz [Włączanie i wyłączanie wyskakującego okienka AirPods w iOS](/pl/articles/airpods-popup-toggle).

## FAQ

::: details Czy AirReps Studio jest bezpłatne i ma otwarty kod źródłowy?
Tak. AirReps Studio to w 100% bezpłatne oprogramowanie open source na licencji MIT, utrzymywane przez społeczność AirReps na [GitHubie](https://github.com/airpodsreplicas/airreps-studio). Wszystko działa lokalnie w przeglądarce — bez kont, śledzenia i przesyłania plików oprogramowania układowego na serwer.
:::

::: details Czy AirReps Studio działa na Macu, Windowsie, Linuksie, Androidzie i iPhonie?
Tak. W systemach **macOS, Windows i Linux** AirReps Studio działa w komputerowych przeglądarkach **Google Chrome**, **Microsoft Edge** lub **Brave** (Web Serial Bluetooth RFCOMM + opcjonalny macOS Bridge dla Huilian / AB1562AE). Na **Androidzie** działa bezpośrednio w przeglądarkach **Chrome, Edge lub Brave** przez **Web Bluetooth (BLE)** dla TigerBuilder i Huilian (w tym umożliwia wgrywanie oprogramowania układowego przez BLE w TigerBuilder). Na **iPhonie / iPadzie** Apple blokuje Web Bluetooth w Safari, ale jeśli nie masz komputera, możesz eksperymentalnie otworzyć `studio.airpodsreplicas.com` w bezpłatnej aplikacji **[Bluefy – przeglądarka Web BLE](https://apps.apple.com/app/bluefy-web-ble-browser/id1492822055)** z App Store. Narzędzia offline (projektant korektora, laboratorium Sound Check i katalog oprogramowania układowego) działają w każdej nowoczesnej przeglądarce.
:::

::: details Czy AirReps Studio zastępuje FlyCC, StarFun i BullSuper?
Na komputerach — tak. AirReps Studio `v1.5.0` zapewnia pełną zgodność z aplikacjami **FlyCC** (TigerBuilder / Airoha), **StarFun** (Huilian) i **BullSuper** (HR) w jednym ujednoliconym interfejsie przeglądarkowym, bez instalowania APK z nieoficjalnych źródeł. Wszystkie zapisane ustawienia — w tym krzywe korektora (4 sloty pamięci flash TB i zapis SLEQ v2 w pamięci flash Huilian), zmiany przypisania funkcji trzonków, sceny/suwaki ANC, oprogramowanie układowe i stan wyskakującego okienka — są przechowywane bezpośrednio w pamięci wewnętrznej słuchawek i pozostają dostępne po połączeniu z iPhonem, iPadem, urządzeniem z Androidem i komputerem Mac.
:::

::: details Czy AirReps Studio v1.5.0 dodaje prawdziwe Apple iCloud Connect do modeli TigerBuilder?
Tak. Wgranie za pomocą AirReps Studio `v1.5.0` dołączonego oprogramowania układowego **`V310.1.865.10.ULTRA.v1.5.0`** (AirPods Pro 3 V7 TB) lub **`V310.1.705.59.ULTRA.v1.5.0`** (AirPods Pro 2 V5.3 TB) włącza **prawdziwe Apple iCloud Connect (`MagicPairing CID 0x0030`)** z szyfrowaniem AES-SIV, synchronizacją AWS lewej i prawej słuchawki oraz rotacją BLE RPA — a także weryfikację SHA-256 `0x0431` bezpośrednio na słuchawkach i o 15% łagodniejsze, wypełnione ciszą do poziomu zero, 48-kHz dźwięki AirPods Pro. W przypadku Pro 3 V7 TB `ULTRA v1.5.0` zawiera również Live Translation (z iPhone’em zgodnym z Apple Intelligence) i przywrócone wyskakujące okienko parowania iOS.
:::

::: details Czy AirReps Studio może przywrócić wyskakujące okienko iOS w AirPods Pro 3 V7 TB?
Tak. W przypadku **AirPods Pro 3 V7 TB** (TigerBuilder) AirReps Studio umożliwia ponowne włączenie wyskakującego okienka parowania iOS i przywrócenie numeru seryjnego jednym kliknięciem albo wgranie społecznościowego oprogramowania układowego **`V310.1.865.10.ULTRA.v1.5.0`** z **prawdziwym Apple iCloud Connect**, **Live Translation** (na iPhonie zgodnym z Apple Intelligence), o 15% łagodniejszymi, wypełnionymi ciszą dźwiękami AirPods Pro 48 kHz, brakiem szumu podczas bezczynności i przywróconym wyskakującym okienkiem iOS — bezpośrednio z Chrome lub Edge, bez telefonu z Androidem.
:::

::: details Czy wgrywanie oprogramowania układowego Huilian przez AirReps Studio jest bezpieczne?
Wgrywanie OTA Huilian `.up` jest oznaczone jako **funkcja eksperymentalna (zalecana ostrożność)**, ponieważ protokół StarFun aktualizuje słuchawki Huilian kolejno, po jednej słuchawce naraz, co wiąże się z większym ryzykiem uszkodzenia niż FOTA TigerBuilder dla obu słuchawek. AirReps Studio ogranicza ryzyko, lokalnie weryfikując `CONFIG`, tabele partycji, CRC-16 i SHA-256 oraz sprawdzając przed odblokowaniem przycisku wgrywania, czy obie słuchawki są wyjęte z etui i mają co najmniej 40% baterii — mimo to należy wgrywać tylko zweryfikowane kompilacje `.up` przeznaczone dokładnie dla danego modelu i odłączyć urządzenia korzystające z multipoint.
:::

::: details Dlaczego AirReps Studio nie wykrywa moich replik AirPods?
Najpierw sprawdź, czy używasz komputerowej przeglądarki **Chrome lub Edge**, słuchawki są **już sparowane** w ustawieniach Bluetooth komputera i **obie są wyjęte z etui**, a aplikacje **FlyCC, StarFun i BullSuper są zamknięte** w telefonie (kanał sterujący Bluetooth może być zajęty tylko przez jedną aplikację naraz). W systemie macOS, jeśli masz parę **AB1562AE**, wypróbuj awaryjną opcję **BLE GATT (Beta)**. Jeśli Studio nadal nie może komunikować się ze słuchawkami, prawdopodobnie mają budżetowy chipset Jieli lub Bluetrum, a nie układ TigerBuilder, Huilian ani HR.
:::
