---
title: "AirReps Studio: Darmowa aplikacja w przeglądarce dla replik AirPods"
description: "AirReps Studio v1.5.0 w Chrome lub Edge to darmowa alternatywa dla FlyCC, StarFun i BullSuper na PC i Mac: wgraj ULTRA v1.5.0 dla prawdziwego Apple iCloud Connect w Pro 3 V7 TB i Pro 2 V5.3 TB, 10-pasmowy EQ i ANC."
category: "Korzystanie z replik"
order: 1
---

# AirReps Studio: Darmowa aplikacja w przeglądarce dla replik AirPods

![AirReps Studio — Twoje AirReps w pełni odblokowane](/images/airreps-studio/banner.png)

::: tip Otwórz AirReps Studio v1.5.0 — Prawdziwe Apple iCloud Connect dla TigerBuilder, za darmo i bez instalacji
Zapomnij o ręcznym instalowaniu plików APK i przełączaniu się między kilkoma aplikacjami na telefonie. **[AirReps Studio](https://studio.airpodsreplicas.com)** (`v1.5.0`) łączy się bezpośrednio z replikami AirPods **TigerBuilder (Airoha)**, **Huilian** i **HR** w przeglądarce **Chrome lub Edge** na komputerze — wprowadzając **prawdziwe Apple iCloud Connect (`MagicPairing CID 0x0030`)** na **AirPods Pro 3 V7 TB** (`V310.1.865.10.ULTRA.v1.5.0`) i **AirPods Pro 2 V5.3 TB** (`V310.1.705.59.ULTRA.v1.5.0`), w 100 % lokalnie, z otwartym kodem źródłowym na **[GitHub](https://github.com/airpodsreplicas/airreps-studio)**.
:::

<p><a class="app-download" href="https://studio.airpodsreplicas.com" target="_blank" rel="noreferrer">Otwórz AirReps Studio →</a></p>

> **Krótka odpowiedź:** **AirReps Studio `v1.5.0`** ([studio.airpodsreplicas.com](https://studio.airpodsreplicas.com)) to darmowa aplikacja webowa open-source dla systemów **Mac, Windows i Linux** (Chrome lub Edge), zapewniająca **pełną zgodność funkcji** z **FlyCC** (TigerBuilder), **StarFun** (Huilian) i **BullSuper** (HR) — bez instalacji. W wersji **`v1.5.0`** wprowadza **prawdziwe Apple iCloud Connect (`MagicPairing CID 0x0030` z szyfrowaniem AES-SIV, synchronizacją AWS między L/P słuchawką i rotacją BLE RPA)** dla **AirPods Pro 3 V7 TB** (`V310.1.865.10.ULTRA.v1.5.0`) i **AirPods Pro 2 V5.3 TB** (`V310.1.705.59.ULTRA.v1.5.0`), **weryfikację SHA-256 `0x0431` na słuchawkach**, **o 15% łagodniejsze dźwięki AirPods Pro 48 kHz z wygładzonym końcem (bez ucinania)**, jawne **znaczniki rewizji `.v1.5.0`** oraz **tryb awaryjny BLE GATT (Beta)** dla macOS AB1562AE — obok trwałego **10-pasmowego EQ na żywo**, **Acoustic Sound Check Lab**, scen ANC i suwaków siły, wspomagania słuchu 3×3, sterowania AirPods Max, mapowania trzonków, gestów głową, pierścieni ładowania na żywo i przywracania popupu/numeru seryjnego iOS jednym kliknięciem.

Przez lata konfiguracja replik AirPods wymagała korzystania z oddzielnych, zamkniętych aplikacji mobilnych — FlyCC dla TigerBuilder, StarFun dla Huilian, BullSuper dla HR — a część poprawek firmware lub popupu iOS wymagała telefonu z Androidem. **AirReps Studio** łączy wszystkie trzy ekosystemy chipsetów w jednym szybkim narzędziu przeglądarkowym komunikującym się ze sparowanymi słuchawkami przez Web Serial Bluetooth RFCOMM (plus **tryb awaryjny BLE GATT (Beta)** dla macOS AB1562AE). Nic nie jest wysyłane na serwer — każda ramka protokołu, weryfikacja SHA-256 `0x0431` na słuchawkach i test dźwięku działają lokalnie w przeglądarce.

<CommunityCta variant="apps" />

## Co nowego w AirReps Studio v1.5.0

- **Prawdziwe Apple iCloud Connect (`MagicPairing CID 0x0030`):** Zarówno **AirPods Pro 3 V7 TB** (`V310.1.865.10.ULTRA.v1.5.0`), jak i **AirPods Pro 2 V5.3 TB** (`V310.1.705.59.ULTRA.v1.5.0`) obsługują teraz autentyczne Apple MagicPairing z **szyfrowaniem AES-SIV**, **synchronizacją kluczy AWS między lewą i prawą słuchawką** oraz **rotacją BLE RPA** — umożliwiając płynne przełączanie iCloud Connect między iPhonem, iPadem i Makiem przy jednoczesnym zachowaniu multipointu Bluetooth dla 3 urządzeń.
- **Weryfikacja SHA-256 `0x0431` bezpośrednio na słuchawkach:** Przed zatwierdzeniem restartu weryfikuje zapisaną partycję firmware bezpośrednio w układzie słuchawek za pomocą polecenia RACE `0x0431` SHA-256.
- **O 15% łagodniejsze dźwięki AirPods Pro 48 kHz z wygładzonym końcem (bez ucinania):** Wbudowany firmware `ULTRA v1.5.0` wykorzystuje o 15% cichsze, odpowiednio wygaszane dźwięki 48 kHz, dzięki czemu sygnały nigdy nie przesterowują ani nie urywają się gwałtownie.
- **Jawne znaczniki rewizji `.v1.5.0`:** Wbudowane kompilacje ULTRA mają czytelny przyrostek wersji `.v1.5.0` (`V310.1.865.10.ULTRA.v1.5.0` i `V310.1.705.59.ULTRA.v1.5.0`), dzięki czemu na pierwszy rzut oka potwierdzisz, którą rewizję masz wgraną na słuchawkach.
- **Tryb awaryjny BLE GATT (Beta) dla macOS AB1562AE:** Łączy się z modelami Airoha AB1562AE (takimi jak AirPods Pro 2 V5.2 TB czy AirPods Max V3 TB) przez Web Bluetooth BLE GATT, gdy system macOS nie udostępnia portu szeregowego RFCOMM.

## Obsługiwane chipsety i zastępowane aplikacje

AirReps Studio automatycznie rozpoznaje protokół Twoich słuchawek, działając jako kompletna **alternatywa dla FlyCC na PC i Mac**, **webowa alternatywa dla StarFun** oraz **zamiennik HR BullSuper**:

| Rodzina chipsetów | Zastępowana aplikacja | Przykładowe modele | Protokół | Główne funkcje w AirReps Studio v1.5.0 |
| :--- | :--- | :--- | :--- | :--- |
| **TigerBuilder / Airoha** (`AB157x`, `AB1562`) | [FlyCC](/pl/articles/flycc-app-guide) | Pro 3 V7 TB, Pro 3 V6 TB, Pro 2 V5.3 TB / V5.2 TB, AirPods 4 V3 TB / V2 TB, AirPods Max V3 TB | Airoha RACE + YFY przez SPP (+ tryb awaryjny BLE GATT Beta na macOS AB1562AE) | Dwusłuchawkowe flashowanie FOTA z automatycznym zatwierdzaniem i weryfikacją SHA-256 `0x0431` na słuchawkach, firmware **`ULTRA v1.5.0`** (**prawdziwe Apple iCloud Connect `MagicPairing CID 0x0030`** na Pro 3 V7 TB i Pro 2 V5.3 TB, tłumaczenie na żywo, przywracanie popupu i o 15% łagodniejsze dźwięki 48 kHz bez ucinania), przywracanie popupu iOS i numeru seryjnego jednym kliknięciem, 10-pasmowy live PEQ (4 sloty flash), ANC i sceny ANC z FlyCC (`Traffic / Indoor / Meditation`), czułość na wiatr, kalibracja/synchronizacja żyroskopu przestrzennego, sterowanie połączeniami (Zakończ połączenie), suwaki czułości czujnika w uchu L/P (z resetem do 40%), czułość i czas nacisku, sterowanie AirPods Max (Digital Crown, cykl przycisku ANC, styl słuchawek Headset Style), Find My Buds, NVKEY Lab |
| **Huilian** (`377H3`, `247`, `277`) | [StarFun](/pl/articles/starfun-app-guide) | Pro 3 V7 Huilian, Pro 3 V6 Huilian, Pro 2 V5.4 / V5.3 Huilian, AirPods 4 V2 Huilian, AirPods 5.1 Huilian | StarFun `0xC0` LFSR + `55 AA` OTA | Uzgadnianie LFSR, ANC / Adaptacyjny / Wiatr, Wykrywanie rozmowy, Spersonalizowana głośność, Redukcja głośnych dźwięków, Dźwięk przestrzenny, Wspomaganie słuchu 3×3 + oddzielne suwaki L/P, wbudowany i 10-pasmowy EQ na żywo + **zapis/odczyt SLEQ v2 w pamięci flash** (trwały po restarcie), kontekstowe mapowanie trzonków, pierścienie ładowania na żywo i powiadomienia o stanie, eksperymentalne flashowanie OTA `.up` *(Na własne ryzyko)* |
| **HR** (wersje BullSuper Airoha) | BullSuper / G&Link | Pro 2 V5.3 HR, Pro 2 V5.2 HR, starsze modele HR | BullSuper AT przez SPP `0x1101` | Pełna zgodność AT-over-SPP: ANC / Wył. / Transparentność / Adaptacyjny, suwaki siły ANC i Transparentności, wbudowane presety EQ, mapowanie trzonków + 4-trybowa maska przełączania ANC, indywidualna czułość nacisku dla każdej słuchawki, Tryb gry, Wybudzanie głosem, Popup iOS, Wykrywanie w uchu, Wykrywanie rozmowy, Gesty głową (kiwanie/potrząsanie do odbioru), zapis numerów seryjnych Etui / Lewej / Prawej słuchawki, pierścienie ładowania na żywo, metadane sprzętu/etui i eksport karty QC |

Jeśli słuchawki nie odpowiadają na żaden z tych trzech protokołów, prawdopodobnie mają budżetowy układ Jieli lub Bluetrum bez protokołu aplikacji towarzyszącej.

![Interfejs desktopowy AirReps Studio dla słuchawek TigerBuilder, Huilian i HR](/images/airreps-studio/studio-hero.png)

## Kluczowe funkcje AirReps Studio

### 1. Wgrywanie niestandardowego firmware, prawdziwe iCloud Connect i przywracanie popupu iOS

AirReps Studio umożliwia **aktualizację firmware replik AirPods bezpośrednio w przeglądarce**, bez instalowania podejrzanych plików APK ani używania terminala:

- **Weryfikowane dwusłuchawkowe FOTA z automatycznym zatwierdzaniem (TigerBuilder / Airoha):** Każda dołączona oficjalna i społecznościowa wersja firmware jest lokalnie sprawdzana pod kątem sumy kontrolnej SHA-256 i zgodności z docelowym chipsetem, a po wgraniu potwierdzana **weryfikacją SHA-256 `0x0431` bezpośrednio na słuchawkach** przed zatwierdzeniem — utrzymując pełną synchronizację obu słuchawek po restarcie.
- **Wbudowany firmware `ULTRA v1.5.0` z prawdziwym Apple iCloud Connect:**
  - **AirPods Pro 3 V7 TB (`V310.1.865.10.ULTRA.v1.5.0`):** Dodaje **prawdziwe Apple iCloud Connect (`MagicPairing CID 0x0030` z AES-SIV, synchronizacją AWS między L/P słuchawką i rotacją BLE RPA)**, **tłumaczenie na żywo** (z iPhonem zgodnym z Apple Intelligence), **o 15% łagodniejsze dźwięki AirPods Pro 48 kHz z wygładzonym końcem (bez ucinania)**, **brak szumu w spoczynku** oraz **przywrócony natywny popup iOS** — z jawnym znacznikiem rewizji `.v1.5.0`.
  - **AirPods Pro 2 V5.3 TB (`V310.1.705.59.ULTRA.v1.5.0`):** Przenosi to samo **prawdziwe Apple iCloud Connect (`MagicPairing CID 0x0030`)**, **o 15% łagodniejsze dźwięki AirPods Pro 48 kHz z wygładzonym końcem (bez ucinania)** oraz jawny znacznik rewizji `.v1.5.0` na flagowy model Pro 2 TigerBuilder.
- **Przełącznik popupu iOS i numer seryjny jednym kliknięciem:** Chcesz przywrócić lub ukryć animowaną kartę połączenia iOS w Pro 3 V7 TB bez telefonu z Androidem? Zmień flagę popupu i przywróć numer seryjny jednym kliknięciem bezpośrednio w Studio (zobacz też nasz poradnik [Włącz lub wyłącz wyskakujące okienko AirPods na iOS](/pl/articles/airpods-popup-toggle)).
- **Eksperymentalne flashowanie OTA `.up` dla Huilian (Discretion Advised):** Posiadacze Huilian mogą przeciągnąć plik `.up` ze StarFun do zakładki Firmware. AirReps Studio lokalnie weryfikuje nagłówek `CONFIG`, tabelę partycji `FIRM`/`OTAP`, CRC-16/CCITT oraz SHA-256, a następnie wymaga spełnienia ścisłych warunków bezpieczeństwa (obie słuchawki poza etui i połączone, bateria **≥ 40 % i bez ładowania**, potwierdzona obsługa OTA `C013`) oraz świadomego potwierdzenia **Discretion Advised**.

![Eksperymentalny flasher OTA .up Huilian StarFun w AirReps Studio z kontrolami bezpieczeństwa](/images/airreps-studio/huilian-ota.png)

::: warning Flashowanie OTA Huilian wiąże się z wyższym ryzykiem niż FOTA TigerBuilder
W przeciwieństwie do jednoczesnej synchronizacji w TigerBuilder, StarFun wgrywa firmware na słuchawki Huilian **po jednej słuchawce naraz**: po zakończeniu i restarcie pierwszej musisz połączyć się ponownie i wgrać dokładnie ten sam plik `.up` na drugą słuchawkę (o ile firmware nie wspiera dual-sync). Zawsze wyłącz multipoint na innych telefonach, trzymaj obie słuchawki poza etui i przeczytaj [Jak bezpiecznie zaktualizować firmware podróbek AirPods](/pl/articles/how-to-update-fake-airpods-firmware).
:::

### 2. 10-pasmowy parametryczny korektor EQ na żywo i Acoustic Sound Check Lab

Prosto z pudełka wiele partii replik ma przesadzony bas lub zbyt ostrą wyższą średnicę. AirReps Studio oferuje **10-pasmowy parametryczny EQ w czasie rzeczywistym**, zapisywany bezpośrednio w sprzętowym DSP słuchawek — dzięki czemu brzmienie zostaje z nimi na iPhonie, iPadzie, Androidzie i Macu:

- **Krzywa na żywo i gotowe presety:** Zacznij od **Flat**, **Pro 3 Balanced**, **Deep Bass**, **Vocal Clarity**, **Energetic V** lub **Warm & Smooth**, a potem dopasuj dowolne z 10 pasm podczas odtwarzania muzyki.
- **Trwały sprzętowy EQ na wszystkich 3 chipsetach:** Zapisz do **4 własnych slotów PEQ w pamięci flash** na słuchawkach TigerBuilder, korzystaj z wbudowanego i 10-pasmowego EQ na żywo z **zapisem/odczytem SLEQ v2 w pamięci flash** (trwały po restarcie) na Huilian albo przełączaj wbudowane presety EQ na HR.
- **Jednoliniowe kody udostępniania na Discord:** Wyeksportuj swój profil jako pojedynczy kod `AIRREPS-EQ1:...` do udostępnienia na Discordzie AirReps albo wklej cudzy kod, by natychmiast załadować identyczne 10 pasm.

Tuż pod korektorem znajdziesz wbudowane studio Web Audio **Acoustic Sound Check & Audition Lab** do odsłuchu EQ i kontroli jakości (QC):

- **Test stereo i balansu (`L`, `L+R`, `R`, `L → C → R`):** Panoramowane sygnały studyjne sprawdzają orientację lewa/prawa, centrum sceny i równą głośność obu przetworników.
- **Generator szumu ANC i szczelności:** Odtwarzaj **Cabin Rumble** (brązowy szum dolnoprzepustowy z buczeniem kabiny 95 Hz do testu ANC), **Cafe & Street** (ciepły różowy szum w paśmie mowy dla trybu transparentności) i **White Noise** (do oceny szczelności gumek i szumu własnego).
- **Przemiatanie 20 Hz–20 kHz i tony odniesienia:** Przeskanuj całe pasmo słyszalne lub uruchom szybkie częstotliwości (**40 Hz** sub-bas, **100 Hz** uderzenie, **1 kHz** wokal, **4 kHz** prezencja, **10 kHz** powietrze), aby wykryć rezonans lub nierówność przetworników.
- **Pętla referencyjna EQ na żywo:** Odsłuchuj **Bass**, **Mids** i **Air** w pętli; podgląd EQ w przeglądarce wyłącza się automatycznie po podłączeniu słuchawek, aby nie nakładać korekcji podwójnie.

![Presety 10-pasmowego EQ parametrycznego i Acoustic Sound Check Audition Lab w AirReps Studio](/images/airreps-studio/sound-check-lab.png)

### 3. Pełna zgodność ANC, dźwięku, wspomagania słuchu, gestów i AirPods Max

AirReps Studio `v1.5.0` udostępnia wszystkie niskopoziomowe ustawienia w każdym z trzech ekosystemów towarzyszących — w tym opcje, których iOS nie pokazuje lub nie synchronizuje na replikach:

- **Kontrola hałasu, sceny i suwaki siły:** Przełączaj ANC, Transparentność, Tryb adaptacyjny i Wyłączony na wszystkich trzech chipsetach; wybieraj **sceny ANC z FlyCC (`Traffic / Indoor / Meditation`)** i czułość na wiatr w TigerBuilder; reguluj **ANC / Adaptacyjny / Wiatr** w Huilian; oraz ustawiaj **suwaki siły ANC i Transparentności** wraz z **4-trybową maską przełączania ANC** w HR.
- **Wspomaganie słuchu i inteligentny dźwięk Huilian:** Odblokuj **Wspomaganie słuchu 3×3 + oddzielne suwaki L/P**, **Wykrywanie rozmowy**, **Spersonalizowaną głośność** oraz **Redukcję głośnych dźwięków** przez natywne uzgadnianie StarFun LFSR.
- **Dźwięk przestrzenny, czujniki i sterowanie AirPods Max:** Kalibruj/synchronizuj żyroskop dźwięku przestrzennego, reguluj **suwaki czułości czujnika w uchu L/P** (z resetem do 40%), uruchamiaj **Find My Buds** i konfiguruj **sterowanie AirPods Max** (kierunek Digital Crown, cykl przycisku ANC i styl słuchawek Headset Style) w TigerBuilder.
- **Mapowanie trzonków, sterowanie połączeniami i dodatki HR:** Dostosuj czułość i czas nacisku oraz **Sterowanie połączeniami (Zakończ połączenie)** w TigerBuilder; przemapuj trzonki za pomocą **kontekstowego mapowania trzonków** w Huilian; oraz przełączaj **indywidualną czułość nacisku dla każdej słuchawki**, **Tryb gry**, **Wybudzanie głosem**, **Popup iOS**, **Wykrywanie w uchu**, **Wykrywanie rozmowy** i **Gesty głową (kiwanie/potrząsanie do odbioru)** w HR.

### 4. Naprawa identyfikacji, pierścienie ładowania na żywo, karty QC i Advanced Lab

Każda podłączona para zyskuje pełną diagnostykę i narzędzia serwisowe:

- **Weryfikacja chipsetu, firmware i metadanych etui:** Natychmiast sprawdź dokładny układ, wersję oprogramowania (w tym jawne znaczniki rewizji `.v1.5.0` ULTRA) oraz metadane sprzętu/etui HR — idealne zaraz po otrzymaniu paczki, aby upewnić się, że otrzymałeś właściwy model.
- **Naprawa nazwy Bluetooth i numerów seryjnych:** Napraw rozbieżne nazwy Bluetooth lewej i prawej słuchawki we wszystkich zapisanych rekordach oraz odczytaj lub zapisz numery seryjne etui, lewej i prawej słuchawki w modelach TigerBuilder i HR.
- **Pierścienie ładowania na żywo i powiadomienia o stanie:** Śledź w czasie rzeczywistym pierścienie ładowania lewej słuchawki, prawej słuchawki i etui oraz pasywne aktualizacje stanu bez przerywania dźwięku.
- **Karty QC do udostępniania:** Wygeneruj czytelną kartę weryfikacji sprzętu do publikacji na Reddicie lub Discordzie.
- **Advanced Lab:** Zaawansowani użytkownicy otrzymują **inspektor NVKEY**, **zrzut firmware** i **konsolę pakietów na żywo**.

## Jak podłączyć słuchawki (krok po kroku)

AirReps Studio nie wymaga **żadnej instalacji** na macOS, Windows ani Linux:

1. **Sparuj słuchawki z komputerem** w ustawieniach Bluetooth systemu macOS, Windows lub Linux.
2. **Wyjmij obie słuchawki z etui ładującego**, aby lewa i prawa pozostały ze sobą połączone.
3. **Zamknij mobilne aplikacje towarzyszące** (`FlyCC`, `StarFun` lub `BullSuper`) na telefonie — kanał sterowania Bluetooth RFCOMM dopuszcza tylko jedno połączenie naraz.
4. Otwórz **[studio.airpodsreplicas.com](https://studio.airpodsreplicas.com)** w **Google Chrome** lub **Microsoft Edge** (desktopowe przeglądarki obsługujące Web Serial Bluetooth RFCOMM i Web Bluetooth).
5. Kliknij **Connect earbuds**, wybierz sparowane repliki AirPods z okna wyboru portu Bluetooth przeglądarki i odczekaj kilka sekund, aż Studio rozpozna chipset i wczyta ustawienia. *(Na macOS z parą **AB1562AE**, dla której port RFCOMM nie jest widoczny, użyj wbudowanej opcji awaryjnej **BLE GATT (Beta)**.)*

::: tip Nie masz teraz słuchawek pod ręką? Wypróbuj narzędzia offline i symulatory
**10-pasmowy korektor**, **Acoustic Sound Check Lab** i **katalog firmware** działają w każdej nowoczesnej przeglądarce bez podłączonego sprzętu. Możesz też od razu przetestować cały interfejs w trybie demo: [demo TigerBuilder](https://studio.airpodsreplicas.com/?demo=tb), [demo Huilian](https://studio.airpodsreplicas.com/?demo=huilian) lub [demo HR](https://studio.airpodsreplicas.com/?demo=hr).
:::

## Powiązane poradniki

- Przejrzyj wszystkie aplikacje mobilne i desktopowe w [Przydatne aplikacje](/pl/useful-apps).
- Potrzebujesz aplikacji mobilnej dla Airoha? Przeczytaj [Przewodnik po aplikacji FlyCC](/pl/articles/flycc-app-guide).
- Używasz modelu Huilian na Androidzie lub iPhonie? Zobacz [Przewodnik po aplikacji StarFun](/pl/articles/starfun-app-guide).
- Poznaj zasady unikania uceglenia w [Jak bezpiecznie zaktualizować firmware podróbek AirPods](/pl/articles/how-to-update-fake-airpods-firmware).
- Chcesz zmienić tylko popup iOS lub numer seryjny? Zobacz [Włącz lub wyłącz wyskakujące okienko AirPods na iOS](/pl/articles/airpods-popup-toggle).

## FAQ

::: details Czy AirReps Studio jest darmowe i open-source?
Tak. AirReps Studio jest w 100 % darmowym oprogramowaniem open-source na licencji MIT, rozwijanym przez społeczność AirReps na [GitHub](https://github.com/airpodsreplicas/airreps-studio). Wszystko działa lokalnie w przeglądarce — bez konta, bez śledzenia i bez wysyłania plików firmware na serwer.
:::

::: details Czy AirReps Studio działa na Mac, Windows i Linux?
Tak. AirReps Studio działa na **macOS, Windows i Linux** w desktopowym **Google Chrome** lub **Microsoft Edge** (z obsługą Web Serial przez Bluetooth RFCOMM oraz **trybem awaryjnym BLE GATT (Beta)** dla modeli macOS AB1562AE). Safari, Firefox i przeglądarki mobilne nie obsługują jeszcze połączenia Bluetooth RFCOMM, ale narzędzia offline (EQ, Sound Check Lab, katalog firmware) działają w każdej nowoczesnej przeglądarce.
:::

::: details Czy AirReps Studio zastępuje FlyCC, StarFun i BullSuper?
Na komputerze tak — AirReps Studio `v1.5.0` osiąga pełną zgodność z **FlyCC** (TigerBuilder / Airoha), **StarFun** (Huilian) i **BullSuper** (HR) w jednym interfejsie przeglądarkowym bez instalowania APK. Wszystkie zapisane ustawienia — krzywe EQ (4 sloty flash na TB i zapis SLEQ v2 w pamięci flash na Huilian), mapowania trzonków, sceny/suwaki ANC, firmware i stan popupu — zapisują się w pamięci wewnętrznej słuchawek i działają później na iPhonie, iPadzie, Androidzie i Macu.
:::

::: details Czy AirReps Studio v1.5.0 dodaje prawdziwe Apple iCloud Connect do modeli TigerBuilder?
Tak. Wgranie dołączonego oprogramowania **`V310.1.865.10.ULTRA.v1.5.0`** (AirPods Pro 3 V7 TB) lub **`V310.1.705.59.ULTRA.v1.5.0`** (AirPods Pro 2 V5.3 TB) w AirReps Studio `v1.5.0` włącza **prawdziwe Apple iCloud Connect (`MagicPairing CID 0x0030`)** z szyfrowaniem AES-SIV, synchronizacją AWS między lewą i prawą słuchawką oraz rotacją BLE RPA — wraz z weryfikacją SHA-256 `0x0431` na słuchawkach i o 15% łagodniejszymi dźwiękami AirPods Pro 48 kHz bez ucinania. Na Pro 3 V7 TB wersja `ULTRA v1.5.0` zawiera ponadto tłumaczenie na żywo (z iPhonem zgodnym z Apple Intelligence) oraz przywrócony popup parowania iOS.
:::

::: details Czy AirReps Studio potrafi przywrócić popup iOS w AirPods Pro 3 V7 TB?
Tak. W **AirPods Pro 3 V7 TB** (TigerBuilder) AirReps Studio pozwala włączyć z powrotem popup parowania iOS i przywrócić numer seryjny jednym kliknięciem albo wgrać społecznościowy firmware **`V310.1.865.10.ULTRA.v1.5.0`** z **prawdziwym Apple iCloud Connect**, **tłumaczeniem na żywo** (na iPhonie zgodnym z Apple Intelligence), o 15% łagodniejszymi dźwiękami AirPods Pro 48 kHz bez ucinania, brakiem szumu w spoczynku i przywróconym popupem iOS — prosto z Chrome lub Edge, bez telefonu z Androidem.
:::

::: details Czy wgrywanie firmware Huilian w AirReps Studio jest bezpieczne?
Flashowanie OTA `.up` dla Huilian ma oznaczenie **Eksperymentalne (Na własne ryzyko)**, ponieważ protokół StarFun aktualizuje słuchawki Huilian pojedynczo i wiąże się z większym ryzykiem uceglenia niż dwusłuchawkowe FOTA TigerBuilder. AirReps Studio ogranicza ryzyko, sprawdzając lokalnie `CONFIG`, tablice partycji, CRC-16 i SHA-256 oraz wymagając wyjęcia obu słuchawek z etui i min. 40 % baterii — ale wgrywaj wyłącznie zweryfikowane pliki `.up` dla swojego dokładnego modelu i wyłącz multipoint.
:::

::: details Dlaczego AirReps Studio nie wykrywa moich replik AirPods?
Upewnij się najpierw, że używasz desktopowego **Chrome lub Edge**, słuchawki są **już sparowane** w ustawieniach Bluetooth komputera, **obie słuchawki są wyjęte z etui**, a na telefonie **zamknięte są FlyCC, StarFun i BullSuper** (tylko jedna aplikacja może korzystać z kanału sterowania Bluetooth). Na macOS z parą **AB1562AE** wypróbuj opcję awaryjną **BLE GATT (Beta)**. Jeśli Studio nadal nie wykrywa słuchawek, prawdopodobnie mają one budżetowy chip Jieli lub Bluetrum zamiast TigerBuilder, Huilian lub HR.
:::
