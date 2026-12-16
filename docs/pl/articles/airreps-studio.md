---
title: 'AirReps Studio: Darmowa aplikacja przeglądarkowa do replik AirPods'
description: 'Używaj AirReps Studio v1.5.0 w Chrome lub Edge (Bluefy na iPhonie) jako darmowej alternatywy dla FlyCC, StarFun i BullSuper na PC, Macu, Androidzie i iPhonie — wgraj ULTRA v1.5.0 (z komputera lub Androida), aby uzyskać prawdziwe Apple iCloud Connect w Pro 3 V7 TB i Pro 2 V5.3 TB, 10-pasmowy EQ i ANC.'
category: Korzystanie z replik
order: 1
---
# AirReps Studio: bezpłatna przeglądarkowa aplikacja towarzysząca do replik AirPods

![AirReps Studio — Twoje AirReps bez ograniczeń](/images/airreps-studio/banner.png)

::: tip Uruchom AirReps Studio v1.5.0 — prawdziwe Apple iCloud Connect dla TigerBuilder, bezpłatnie i bez instalacji
Nie musisz już instalować plików APK ani przełączać się między oddzielnymi aplikacjami na telefonie. **[AirReps Studio](https://studio.airpodsreplicas.com)** (`v1.5.0`) łączy się bezpośrednio z replikami AirPods opartymi na **TigerBuilder (Airoha)**, **Huilian** i **HR** w przeglądarkach **Chrome lub Edge** na Windowsie i Macu. Na telefonach działa w przeglądarce **Chrome** na Androidzie oraz w bezpłatnej przeglądarce **Bluefy** na iPhonie i iPadzie dla TigerBuilder (obsługa Huilian na telefonach nie została przetestowana; słuchawki HR wymagają komputera) — zapewniając **prawdziwe Apple iCloud Connect (`MagicPairing CID 0x0030`)** dla **AirPods Pro 3 V7 TB** (`V310.1.865.10.ULTRA.v1.5.0`) i **AirPods Pro 2 V5.3 TB** (`V310.1.705.59.ULTRA.v1.5.0`), w całości lokalnie w przeglądarce, z otwartym kodem źródłowym na **[GitHubie](https://github.com/airpodsreplicas/airreps-studio)**.
:::

<p><a class="app-download" href="https://studio.airpodsreplicas.com" target="_blank" rel="noreferrer">Otwórz AirReps Studio →</a></p>

> **Krótka odpowiedź:** **AirReps Studio `v1.5.0`** ([studio.airpodsreplicas.com](https://studio.airpodsreplicas.com)) to bezpłatna przeglądarkowa aplikacja towarzysząca o otwartym kodzie źródłowym dla **Windowsa, Maca, Linuksa, Androida oraz iPhone’a/iPada** (Chrome lub Edge; Bluefy na iPhonie), która na komputerze zapewnia **pełną zgodność funkcji** z **FlyCC** (TigerBuilder), **StarFun** (Huilian) i **BullSuper** (HR) — bez instalacji. Wersja **`v1.5.0`** wprowadza **prawdziwe Apple iCloud Connect (`MagicPairing CID 0x0030` z AES-SIV, synchronizacją AWS lewej i prawej słuchawki oraz rotacją BLE RPA)** dla **AirPods Pro 3 V7 TB** (`V310.1.865.10.ULTRA.v1.5.0`) i **AirPods Pro 2 V5.3 TB** (`V310.1.705.59.ULTRA.v1.5.0`), **weryfikację SHA-256 `0x0431` bezpośrednio na słuchawkach**, **łagodniejsze o 15%, wypełnione do zera i bez obcięć dźwięki AirPods Pro 48 kHz**, jawne oznaczenia wersji **`.v1.5.0`** oraz awaryjną obsługę **BLE GATT (Beta)** dla macOS AB1562AE — a także trwały **10-pasmowy korektor EQ na żywo**, **laboratorium Acoustic Sound Check**, sceny ANC i suwaki siły, 3×3 Hearing Assistance, sterowanie AirPods Max, mapowanie gestów na trzonkach, gesty głową, pierścienie ładowania na żywo oraz przywracanie wyskakujących okienek i numerów seryjnych iOS jednym kliknięciem.

Przez lata dostrajanie replik AirPods oznaczało żonglowanie zamkniętymi aplikacjami mobilnymi — FlyCC dla TigerBuilder, StarFun dla Huilian i BullSuper dla HR — oraz konieczność korzystania z urządzenia z Androidem przy niektórych zmianach oprogramowania układowego lub naprawach wyskakujących okienek. **AirReps Studio** łączy wszystkie trzy ekosystemy chipsetów w jednym szybkim i przejrzystym studiu internetowym, które komunikuje się bezpośrednio ze sparowanymi słuchawkami przez Web Serial Bluetooth RFCOMM (oraz awaryjnie przez **BLE GATT (Beta)** na macOS AB1562AE). Żadne dane nie są wysyłane na serwer; każda ramka protokołu, kontrola SHA-256 oprogramowania układowego `0x0431` bezpośrednio na słuchawkach i test audio działa lokalnie w przeglądarce.

<CommunityCta variant="apps" />

## Działa na każdej platformie {#works-on-every-platform}

AirReps Studio działa w przeglądarce, więc nie trzeba niczego instalować. Wybierz wiersz odpowiadający Twojemu urządzeniu:

| Platforma | Przeglądarka | Dostępne funkcje | Uwagi |
| :--- | :--- | :--- | :--- |
| **Windows** | Chrome lub Edge | Wszystko: ustawienia, EQ, wgrywanie oprogramowania układowego | Najbardziej niezawodny wybór do wgrywania oprogramowania układowego. Linux działa tak samo. |
| **Mac** | Chrome lub Edge | Wszystko: ustawienia, EQ, wgrywanie oprogramowania układowego | Łączy się przez przeglądarkę za pomocą Web Serial lub Bluetooth. Zobacz [łączenie na komputerze](#on-a-computer-windows-mac-linux). |
| **Android** | Chrome | Ustawienia, EQ i wgrywanie oprogramowania układowego (TigerBuilder) | Łączy się przez Bluetooth LE. Wgrywanie trwa dłużej niż na komputerze. Obsługa Huilian przez BLE nie została przetestowana. Słuchawki HR (BullSuper): użyj komputera. |
| **iPhone / iPad** | [Bluefy](https://apps.apple.com/app/id1492822055) (bezpłatnie) | Połączenie, EQ, ANC i sterowanie | Przetestowano na AirPods Pro 3 V7 TB. Safari, Chrome i Firefox na iOS nie mogą się połączyć. Zobacz [instrukcję dla iPhone’a](#on-iphone-or-ipad). |

::: tip Chcesz wgrać oprogramowanie układowe? Użyj komputera
Wgrywanie oprogramowania układowego jest najbardziej niezawodne w Chrome lub Edge na Windowsie albo Macu. Na iPhonie używaj Studio do ustawień, EQ i ANC, a oprogramowanie wgrywaj z komputera.
:::

::: info Natywna aplikacja na iPhone’a
Społeczność rozważa przeniesienie aplikacji na natywny iOS — prace nad nim są mile widziane. Nie musisz na nie czekać: Studio działa już teraz na iPhonie za pośrednictwem Bluefy.
:::

## Co nowego w AirReps Studio v1.5.0

- **Prawdziwe Apple iCloud Connect (`MagicPairing CID 0x0030`):** Zarówno **AirPods Pro 3 V7 TB** (`V310.1.865.10.ULTRA.v1.5.0`), jak i **AirPods Pro 2 V5.3 TB** (`V310.1.705.59.ULTRA.v1.5.0`) obsługują teraz autentyczne Apple MagicPairing z **szyfrowaniem AES-SIV**, **synchronizacją kluczy AWS lewej i prawej słuchawki** oraz **rotacją BLE RPA** — co umożliwia płynne przełączanie iCloud Connect między iPhonem, iPadem i Makiem przy zachowaniu wielopunktowego połączenia Bluetooth z 3 urządzeniami.
- **Weryfikacja SHA-256 `0x0431` bezpośrednio na słuchawkach:** Przed zatwierdzeniem ponownego uruchomienia weryfikuje zapisaną partycję oprogramowania układowego bezpośrednio w układach słuchawek, używając SHA-256 RACE `0x0431`.
- **Łagodniejsze o 15%, wypełnione do zera i bez obcięć dźwięki AirPods Pro 48 kHz:** Dołączone oprogramowanie układowe `ULTRA v1.5.0` używa o 15% cichszych, wypełnionych do zera i bez obcięć dźwięków 48 kHz, dzięki czemu tony nigdy nie są obcinane ani nagle urywane.
- **Jawne oznaczenia wersji `.v1.5.0`:** Dołączone kompilacje ULTRA mają czytelne przyrostki wersji `.v1.5.0` (`V310.1.865.10.ULTRA.v1.5.0` i `V310.1.705.59.ULTRA.v1.5.0`), dzięki czemu od razu można sprawdzić, którą wersję wgrano do słuchawek.
- **Awaryjna obsługa BLE GATT (Beta) dla macOS AB1562AE:** Łączy się z modelami Airoha AB1562AE (takimi jak AirPods Pro 2 V5.2 TB lub AirPods Max V3 TB) przez Web Bluetooth BLE GATT, gdy macOS nie udostępnia portu szeregowego RFCOMM.

## Obsługiwane chipsety i zastępowane aplikacje towarzyszące

AirReps Studio automatycznie wykrywa protokół używany przez Twoje słuchawki, będąc prawdziwą, uniwersalną **alternatywą dla FlyCC na PC i Macu**, **przeglądarkową alternatywą dla StarFun** oraz **zamiennikiem HR BullSuper**:

| Rodzina chipsetów | Zastępowana aplikacja mobilna | Przykładowe modele replik | Protokół | Najważniejsze funkcje AirReps Studio v1.5.0 |
| :--- | :--- | :--- | :--- | :--- |
| **TigerBuilder / Airoha** (`AB157x`, `AB1562`) | [FlyCC](/pl/articles/flycc-app-guide) | Pro 3 V7 TB, Pro 3 V6 TB, Pro 2 V5.3 TB / V5.2 TB, AirPods 4 V3 TB / V2 TB, AirPods Max V3 TB | Airoha RACE + YFY przez SPP (+ awaryjnie BLE GATT Beta na macOS AB1562AE) | Automatyczne zatwierdzanie dual-bud FOTA z weryfikacją SHA-256 `0x0431` bezpośrednio na słuchawkach, oprogramowanie układowe **`ULTRA v1.5.0`** (**prawdziwe Apple iCloud Connect `MagicPairing CID 0x0030`** w Pro 3 V7 TB i Pro 2 V5.3 TB, Live Translation, przywracanie wyskakującego okienka i łagodniejsze o 15% dźwięki 48 kHz), przywracanie wyskakującego okienka i numeru seryjnego iOS jednym kliknięciem, 10-pasmowy EQ PEQ na żywo (4 gniazda zapisu), ANC i sceny ANC FlyCC (`Traffic / Indoor / Meditation`), czułość na wiatr, kalibracja/synchronizacja żyroskopu przestrzennego, sterowanie połączeniami (zakończ połączenie), suwaki czułości wykrywania w uchu L/R (z resetem do 40%), czułość i czas przytrzymania, sterowanie AirPods Max (Digital Crown, cykl przycisku ANC, Headset Style), Find My Buds, NVKEY Lab |
| **Huilian** (`377H3`, `247`, `277`) | [StarFun](/pl/articles/starfun-app-guide) | Pro 3 V7 Huilian, Pro 3 V6 Huilian, Pro 2 V5.4 / V5.3 Huilian, AirPods 4 V2 Huilian, AirPods 5.1 Huilian | StarFun `0xC0` LFSR + `55 AA` OTA | Handshake LFSR, ANC / Adaptive / Wind, Conversation Awareness, Personalized Volume, Loud Sound Reduction, Spatial Audio, 3×3 Hearing Assistance + osobne suwaki L/R, wbudowany i 10-pasmowy EQ na żywo + **SLEQ v2 Flash Save/Read** (zachowywany po ponownym uruchomieniu), kontekstowe mapowanie gestów na trzonkach, pierścienie ładowania na żywo i aktualizacje statusu, eksperymentalne wgrywanie OTA `.up` *(zalecana ostrożność)* |
| **HR** (kompilacje BullSuper Airoha) | BullSuper / G&Link | Pro 2 V5.3 HR, Pro 2 V5.2 HR, starsze słuchawki HR | BullSuper AT przez SPP `0x1101` | Pełna obsługa AT przez SPP: ANC / Off / Transparency / Adaptive, suwaki siły ANC i Transparency, wbudowane presety EQ, mapowanie gestów na trzonkach + maska 4 trybów cyklu ANC, czułość nacisku na każdej słuchawce, Game Mode, Voice Wake, iOS Popup, In-Ear, Conversation Awareness, Head Gestures (akceptacja skinieniem/potrząśnięciem głowy), zapisy numerów seryjnych etui/lewej/prawej słuchawki, pierścienie ładowania na żywo, metadane sprzętu/etui i eksport karty QC |

Jeśli słuchawki nie reagują na protokoły TigerBuilder, Huilian ani HR, prawdopodobnie mają budżetowy układ Jieli lub Bluetrum, który nie obsługuje protokołu aplikacji towarzyszącej.

![Interfejs AirReps Studio na komputerze dla słuchawek TigerBuilder, Huilian i HR](/images/airreps-studio/studio-hero.png)

## Najważniejsze funkcje AirReps Studio

### 1. Wgrywanie niestandardowego oprogramowania układowego, prawdziwe iCloud Connect i przywracanie wyskakującego okienka iOS

AirReps Studio pozwala **aktualizować oprogramowanie układowe replik AirPods bezpośrednio w przeglądarce** — bez instalowania niezaufanych plików APK i uruchamiania poleceń w terminalu:

- **Automatyczne zatwierdzanie zweryfikowanego dual-bud FOTA TigerBuilder / Airoha:** Każda dołączona oficjalna i społecznościowa kompilacja jest weryfikowana lokalnie za pomocą sumy kontrolnej SHA-256, sprawdzana pod kątem zgodności z docelowym chipsetem, a po wgraniu potwierdzana przez **weryfikację SHA-256 `0x0431` bezpośrednio na słuchawkach** przed zatwierdzeniem — co pozwala utrzymać synchronizację lewej i prawej słuchawki podczas ponownego uruchamiania.
- **Dołączone oprogramowanie układowe `ULTRA v1.5.0` z prawdziwym Apple iCloud Connect:**
  - **AirPods Pro 3 V7 TB (`V310.1.865.10.ULTRA.v1.5.0`):** Dodaje **prawdziwe Apple iCloud Connect (`MagicPairing CID 0x0030` z AES-SIV, synchronizacją AWS lewej i prawej słuchawki oraz rotacją BLE RPA)**, **Live Translation** (z iPhonem zgodnym z Apple Intelligence), **łagodniejsze o 15%, wypełnione do zera i bez obcięć dźwięki AirPods Pro 48 kHz**, **brak szumu przy bezczynności** i **przywrócone natywne wyskakujące okienko parowania iOS** — z jawnym oznaczeniem wersji `.v1.5.0`.
  - **AirPods Pro 2 V5.3 TB (`V310.1.705.59.ULTRA.v1.5.0`):** Dodaje do flagowej kompilacji TigerBuilder dla Pro 2 to samo **prawdziwe Apple iCloud Connect (`MagicPairing CID 0x0030`)**, **łagodniejsze o 15%, wypełnione do zera i bez obcięć dźwięki AirPods Pro 48 kHz** oraz jawne oznaczenie wersji `.v1.5.0`.
- **Przełącznik wyskakującego okienka iOS i zarządzanie numerem seryjnym jednym kliknięciem:** Chcesz przywrócić lub wyłączyć animowaną kartę połączenia iOS w Pro 3 V7 TB, nie mając telefonu z Androidem? Przełącz flagę wyskakującego okienka i przywróć numer seryjny jednym kliknięciem bezpośrednio w Studio (zobacz też nasz osobny [przewodnik po wyskakującym okienku iOS](/pl/articles/airpods-popup-toggle)).
- **Eksperymentalne wgrywanie OTA Huilian `.up` (zalecana ostrożność):** Właściciele Huilian mogą przeciągnąć pakiet oprogramowania układowego StarFun `.up` bezpośrednio do karty Firmware. AirReps Studio lokalnie weryfikuje nagłówek `CONFIG`, tabelę partycji `FIRM`/`OTAP`, CRC-16/CCITT i SHA-256, a następnie przeprowadza rygorystyczne kontrole przed wgrywaniem (obie słuchawki muszą być wyjęte z etui i połączone, bateria **≥ 40% i bez ładowania**, potwierdzona obsługa OTA `C013`) oraz wymaga jawnego potwierdzenia **Discretion Advised** przed rozpoczęciem wgrywania.

![Eksperymentalne narzędzie AirReps Studio do wgrywania oprogramowania układowego Huilian StarFun OTA .up z kontrolami bezpieczeństwa przed wgrywaniem](/images/airreps-studio/huilian-ota.png)

::: warning Wgrywanie OTA Huilian wiąże się z większym ryzykiem niż TigerBuilder FOTA
W przeciwieństwie do aktualizacji TigerBuilder synchronizowanych dla obu słuchawek, StarFun wgrywa oprogramowanie układowe do słuchawek Huilian **kolejno, po jednej słuchawce**: po zakończeniu i ponownym uruchomieniu pierwszej słuchawki trzeba połączyć się ponownie i wgrać dokładnie ten sam obraz `.up` do drugiej słuchawki (chyba że oprogramowanie układowe obsługuje synchronizację obu słuchawek). Zawsze wyłącz multipoint na innych telefonach, trzymaj obie słuchawki poza etui i nigdy nie wgrywaj niezweryfikowanego pliku `.up`. Przed aktualizacją dowolnego chipsetu przeczytaj [Jak bezpiecznie aktualizować oprogramowanie układowe podróbek AirPods](/pl/articles/how-to-update-fake-airpods-firmware).
:::

### 2. 10-pasmowy parametryczny EQ na żywo i laboratorium Acoustic Sound Check

Wiele partii replik już po wyjęciu z pudełka ma podbity bas lub nieco wyostrzone wyższe średnie. AirReps Studio udostępnia **10-pasmowy parametryczny EQ** działający w czasie rzeczywistym i zapisujący ustawienia bezpośrednio w sprzętowym DSP słuchawek, dzięki czemu dostrojenie pozostaje w nich także po połączeniu z iPhonem, iPadem, Androidem lub Makiem:

- **Krzywa na żywo i wybrane presety:** Zacznij od **Flat**, **Pro 3 Balanced**, **Deep Bass**, **Vocal Clarity**, **Energetic V** lub **Warm & Smooth**, a potem reguluj na żywo dowolne z 10 pasm podczas odtwarzania muzyki.
- **Trwały sprzętowy EQ na wszystkich 3 chipsetach:** Zapisz do **4 niestandardowych ustawień pamięci PEQ** na słuchawkach TigerBuilder, użyj wbudowanego i 10-pasmowego EQ na żywo z funkcją **SLEQ v2 Flash Save/Read** (ustawienia zachowują się po ponownym uruchomieniu) na Huilian albo przełączaj wbudowane presety EQ na HR.
- **Jednoliniowe kody do udostępniania na Discordzie:** Eksportuj dowolną krzywą EQ jako pojedynczy ciąg `AIRREPS-EQ1:...` do udostępnienia na Discordzie AirReps albo wklej kod innej osoby, aby natychmiast załadować dokładnie jej 10 pasm.

Bezpośrednio pod korektorem znajduje się niewymagające dodatkowych zależności **laboratorium Acoustic Sound Check & Audition** — studio Web Audio do testowania zarówno EQ, jak i jakości sprzętu:

- **Test stereo i balansu (`L`, `L+R`, `R`, `L → C → R`):** Dźwięki studyjne kierowane do konkretnego kanału sprawdzają orientację lewego i prawego kanału, ostrość obrazu pośrodku oraz zgodność głośności obu przetworników.
- **Generator szumu do testowania ANC i izolacji uszczelnienia:** Generuj **Cabin Rumble** (szum brązowy z filtrem dolnoprzepustowym i buczeniem kabiny 95 Hz do testowania ANC), **Cafe & Street** (ciepły szum różowy ukształtowany tak, by przypominał mowę w otoczeniu — do testowania Transparency) oraz **White Noise** (do sprawdzania uszczelnienia końcówek i szumu).
- **Test przetworników 20 Hz–20 kHz i znaczniki częstotliwości:** Przeskanuj cały słyszalny zakres albo wybierz szybkie tony (**40 Hz** — subbas, **100 Hz** — uderzenie, **1 kHz** — wokale, **4 kHz** — prezencja, **10 kHz** — powietrze), aby wykryć grzechotanie lub nierównowagę przetworników.
- **Pętla referencyjna EQ na żywo:** Odsłuchuj **Bass**, **Mids** i **Air** w pętli na żywo; opcjonalny podgląd EQ w przeglądarce wyłącza się automatycznie po podłączeniu sprzętu, aby EQ nie był stosowany dwukrotnie.

![10-pasmowe presety parametrycznego EQ AirReps Studio i laboratorium Acoustic Sound Check Audition](/images/airreps-studio/sound-check-lab.png)

### 3. Pełna obsługa ANC, dźwięku, funkcji wspomagania słuchu, gestów i AirPods Max

AirReps Studio `v1.5.0` udostępnia wszystkie niskopoziomowe opcje sterowania z trzech ekosystemów aplikacji towarzyszących — w tym ustawienia ukrywane przez iOS lub nieprawidłowo synchronizowane na replikach:

- **Sterowanie hałasem, sceny i suwaki siły:** Przełączaj między ANC, Transparency, Adaptive i Off na wszystkich trzech chipsetach; wybieraj **sceny ANC FlyCC (`Traffic / Indoor / Meditation`)** i czułość na wiatr w TigerBuilder; reguluj **ANC / Adaptive / Wind** w Huilian; a na HR dostosowuj **suwaki siły ANC i Transparency** oraz **maskę 4 trybów cyklu ANC**.
- **Hearing Assistance Huilian i inteligentne audio:** Odblokuj **3×3 Hearing Assistance + osobne suwaki L/R**, **Conversation Awareness**, **Personalized Volume** i **Loud Sound Reduction** za pomocą natywnego handshake’u StarFun LFSR.
- **Dźwięk przestrzenny, czujniki i sterowanie AirPods Max:** Kalibruj/synchronizuj żyroskop dźwięku przestrzennego, dostosowuj **suwaki czułości wykrywania w uchu L/R** (z resetem do 40%), uruchamiaj **Find My Buds** i konfiguruj **sterowanie AirPods Max** (kierunek Digital Crown, cykl przycisku ANC i Headset Style) w TigerBuilder.
- **Mapowanie gestów na trzonkach, sterowanie połączeniami i dodatkowe funkcje HR:** Dostosuj czułość i czas przytrzymania oraz **sterowanie połączeniami (zakończ połączenie)** w TigerBuilder; mapuj gesty na trzonkach za pomocą **kontekstowego mapowania** w Huilian; a w HR przełączaj **czułość nacisku na każdej słuchawce**, **Game Mode**, **Voice Wake**, **iOS Popup**, **In-Ear**, **Conversation Awareness** i **Head Gestures (akceptacja skinieniem/potrząśnięciem głowy)**.

### 4. Naprawa tożsamości, pierścienie ładowania na żywo, udostępniane karty QC i Advanced Lab

Każda podłączona para zapewnia pełny odczyt danych sprzętowych i zestaw narzędzi konserwacyjnych:

- **Weryfikacja chipsetu, oprogramowania układowego i metadanych etui:** Natychmiast sprawdź dokładny układ, wersję oprogramowania układowego (w tym jawne oznaczenia wersji ULTRA `.v1.5.0`) oraz metadane sprzętu/etui HR — przydatne zaraz po dostawie, aby zweryfikować, czy otrzymany model jest zgodny z zamówieniem.
- **Naprawa nazw Bluetooth i numery seryjne każdej słuchawki:** Napraw niezgodne nazwy Bluetooth lewej i prawej słuchawki we wszystkich zapisanych rekordach obu słuchawek, a także sprawdzaj lub zapisuj numery seryjne etui, lewej i prawej słuchawki w kompilacjach TigerBuilder i HR.
- **Pierścienie ładowania na żywo i aktualizacje statusu:** Obserwuj w czasie rzeczywistym poziom naładowania lewej i prawej słuchawki oraz etui, a także pasywne aktualizacje statusu bez przerywania odtwarzania audio.
- **Udostępniane karty QC:** Eksportuj przejrzystą kartę weryfikacji sprzętu z podsumowaniem chipsetu, oprogramowania układowego i stanu, którą możesz udostępnić na Reddicie lub Discordzie, prosząc o kontrolę jakości.
- **Advanced Lab:** Zaawansowani użytkownicy i deweloperzy mają do dyspozycji **inspektor NVKEY**, **zrzut oprogramowania układowego** oraz **konsolę pakietów na żywo** do szczegółowej diagnostyki.

## Jak połączyć słuchawki (krok po kroku)

AirReps Studio **nie wymaga instalacji żadnego oprogramowania**. Wykonaj instrukcje odpowiednie dla swojego urządzenia.

### Na komputerze (Windows, Mac, Linux) {#on-a-computer-windows-mac-linux}

1. **Sparuj słuchawki z komputerem** w Ustawieniach systemowych macOS, Ustawieniach Bluetooth w Windowsie albo menedżerze Bluetooth w Linuksie.
2. **Wyjmij obie słuchawki z etui ładującego**, aby lewa i prawa pozostały połączone i aktywne.
3. **Zamknij wszystkie aplikacje towarzyszące** (`FlyCC`, `StarFun` lub `BullSuper`) na telefonie — kanały sterujące Bluetooth RFCOMM pozwalają na połączenie tylko jednej aplikacji naraz.
4. Otwórz **[studio.airpodsreplicas.com](https://studio.airpodsreplicas.com)** w **Google Chrome** lub **Microsoft Edge** (przeglądarkach komputerowych obsługujących Web Serial Bluetooth RFCOMM i Web Bluetooth).
5. Kliknij **Connect earbuds**, wybierz sparowaną replikę AirPods z okna wyboru portu Bluetooth w przeglądarce i odczekaj kilka sekund, aż Studio rozpozna chipset i wczyta ustawienia na żywo. *(W macOS, jeśli Huilian lub para **AB1562AE** nie jest widoczna na liście RFCOMM, użyj opcji **Connect via macOS Bridge** albo **Connect via BLE (Beta)**.)*

### Na Androidzie

1. Otwórz **[studio.airpodsreplicas.com](https://studio.airpodsreplicas.com)** w przeglądarce **Chrome** na telefonie.
2. Wyjmij obie słuchawki z etui i zamknij FlyCC lub StarFun.
3. Dotknij **Connect via BLE (Beta)** i wybierz słuchawki z listy.

Słuchawki TigerBuilder obsługują sterowanie na żywo, ANC, EQ, przełącznik wyskakującego okienka iOS i aktualizacje oprogramowania układowego przez Bluetooth LE. Aktualizacja przez BLE trwa około 15–20 minut, w porównaniu z około 8 minutami na komputerze. Obsługa Huilian przez BLE nie została przetestowana. W przypadku słuchawek HR (BullSuper) użyj komputera.

### Na iPhonie lub iPadzie {#on-iphone-or-ipad}

Studio działa na iPhonie i iPadzie w bezpłatnej przeglądarce **[Bluefy](https://apps.apple.com/app/id1492822055)** przez Bluetooth LE. Safari, Chrome i Firefox na iOS nie obsługują Web Bluetooth, więc nie mogą się połączyć.

1. Zainstaluj **[Bluefy](https://apps.apple.com/app/id1492822055)** z App Store.
2. Otwórz **[studio.airpodsreplicas.com](https://studio.airpodsreplicas.com)** w Bluefy.
3. Wyjmij słuchawki z etui.
4. W iOS otwórz **Ustawienia → Bluetooth**, stuknij **ⓘ** obok słuchawek i wybierz **Rozłącz**.
5. Zostaw wszystkie oryginalne słuchawki AirPods w etui.
6. W Studio stuknij **Connect via BLE (Beta)** i wybierz słuchawki z listy. Zignoruj głośniki (głośnik Sonos jest wyświetlany jako „S24 … LE”) i inne urządzenia.
7. Jeśli nic się nie wyświetla, włóż słuchawki do etui na 5 sekund, wyjmij je i spróbuj ponownie.

Przetestowano na AirPods Pro 3 V7 TB (TigerBuilder): połączenie, EQ, ANC i sterowanie działają. Obsługa Huilian przez Bluetooth na iPhonie nie została przetestowana. W przypadku słuchawek HR (BullSuper) oraz wgrywania oprogramowania układowego użyj komputera z Chrome lub Edge.

::: tip Nie masz jeszcze słuchawek? Wypróbuj narzędzia offline i symulatory
**10-pasmowy korektor**, **laboratorium Acoustic Sound Check** i **katalog oprogramowania układowego** działają w każdej nowoczesnej przeglądarce bez podłączania sprzętu. Możesz też od razu zapoznać się z pełnym interfejsem za pomocą wbudowanych symulatorów sprzętu: [demo TigerBuilder](https://studio.airpodsreplicas.com/?demo=tb), [demo Huilian](https://studio.airpodsreplicas.com/?demo=huilian) lub [demo HR](https://studio.airpodsreplicas.com/?demo=hr).
:::

## Powiązane poradniki

- Przeglądaj wszystkie mobilne i komputerowe narzędzia towarzyszące w sekcji [Przydatne aplikacje](/pl/useful-apps).
- Potrzebujesz aplikacji mobilnej do modeli Airoha? Przeczytaj nasz [przewodnik po aplikacji FlyCC](/pl/articles/flycc-app-guide).
- Używasz słuchawek Huilian na Androidzie lub iPhonie? Przeczytaj nasz [przewodnik po aplikacji StarFun](/pl/articles/starfun-app-guide).
- Przeczytaj najważniejsze zasady zapobiegania uszkodzeniu urządzenia w poradniku [Jak bezpiecznie aktualizować oprogramowanie układowe podróbek AirPods](/pl/articles/how-to-update-fake-airpods-firmware).
- Chcesz tylko włączyć lub wyłączyć kartę połączenia iOS albo zmienić numer seryjny? Zobacz [Włączanie lub wyłączanie wyskakującego okienka AirPods w iOS](/pl/articles/airpods-popup-toggle).

## FAQ

::: details Czy AirReps Studio jest bezpłatne i ma otwarty kod źródłowy?
Tak. AirReps Studio to w 100% bezpłatne oprogramowanie o otwartym kodzie źródłowym, udostępniane na licencji MIT i rozwijane przez społeczność AirReps na [GitHubie](https://github.com/airpodsreplicas/airreps-studio). Wszystko działa lokalnie w przeglądarce — bez kont, śledzenia i przesyłania plików oprogramowania układowego na jakikolwiek serwer.
:::

::: details Czy AirReps Studio działa na Macu, Windowsie, Linuksie, Androidzie i iPhonie?
Tak. Na **Windowsie, Macu i Linuksie** użyj **Chrome** lub **Edge**: wszystko działa, w tym wgrywanie oprogramowania układowego. Na **Androidzie** użyj **Chrome**: łączy się przez Bluetooth LE, obsługując ustawienia, EQ i wgrywanie. Na **iPhonie i iPadzie** użyj bezpłatnej przeglądarki **[Bluefy](https://apps.apple.com/app/id1492822055)**: działają połączenie, EQ, ANC i sterowanie (przetestowano na AirPods Pro 3 V7 TB). Safari, Chrome i Firefox na iOS nie mogą się połączyć. Słuchawki HR (BullSuper) na każdej platformie wymagają komputera, a na iPhonie oprogramowanie układowe również wgrywa się z komputera. Projektant EQ, laboratorium Sound Check i katalog oprogramowania układowego działają w każdej nowoczesnej przeglądarce. Zobacz [Działa na każdej platformie](#works-on-every-platform).
:::

::: details Czy AirReps Studio zastępuje FlyCC, StarFun i BullSuper?
Na komputerach — tak. AirReps Studio `v1.5.0` zapewnia pełną zgodność funkcji z **FlyCC** (TigerBuilder / Airoha), **StarFun** (Huilian) i **BullSuper** (HR) w jednym ujednoliconym interfejsie przeglądarkowym, bez instalowania plików APK. Wszystkie zapisane ustawienia — w tym krzywe EQ (4 gniazda pamięci TB i zapis w pamięci flash Huilian SLEQ v2), mapowanie gestów na trzonkach, sceny/suwaki ANC, oprogramowanie układowe i stan wyskakującego okienka — są przechowywane bezpośrednio w pamięci wewnętrznej słuchawek i pozostają dostępne po połączeniu z iPhonem, iPadem, Androidem lub Makiem.
:::

::: details Czy AirReps Studio v1.5.0 dodaje prawdziwe Apple iCloud Connect do modeli TigerBuilder?
Tak. Wgranie w AirReps Studio `v1.5.0` dołączonego oprogramowania układowego **`V310.1.865.10.ULTRA.v1.5.0`** (AirPods Pro 3 V7 TB) lub **`V310.1.705.59.ULTRA.v1.5.0`** (AirPods Pro 2 V5.3 TB) umożliwia **prawdziwe Apple iCloud Connect (`MagicPairing CID 0x0030`)** z szyfrowaniem AES-SIV, synchronizacją AWS lewej i prawej słuchawki oraz rotacją BLE RPA — a także weryfikację SHA-256 `0x0431` bezpośrednio na słuchawkach i łagodniejsze o 15%, wypełnione do zera i bez obcięć dźwięki AirPods Pro 48 kHz. W przypadku Pro 3 V7 TB `ULTRA v1.5.0` zawiera też Live Translation (z iPhonem zgodnym z Apple Intelligence) i przywrócone wyskakujące okienko parowania iOS.
:::

::: details Czy AirReps Studio może przywrócić wyskakujące okienko iOS w AirPods Pro 3 V7 TB?
Tak. W przypadku **AirPods Pro 3 V7 TB** (TigerBuilder) AirReps Studio pozwala jednym kliknięciem ponownie włączyć wyskakujące okienko parowania iOS i przywrócić numer seryjny albo wgrać społecznościowe oprogramowanie układowe **`V310.1.865.10.ULTRA.v1.5.0`**, które zapewnia **prawdziwe Apple iCloud Connect**, **Live Translation** (na iPhonie zgodnym z Apple Intelligence), łagodniejsze o 15% dźwięki AirPods Pro 48 kHz, brak szumu przy bezczynności i przywrócone wyskakujące okienko iOS — bezpośrednio z Chrome lub Edge i bez potrzeby posiadania telefonu z Androidem.
:::

::: details Czy wgrywanie oprogramowania układowego Huilian w AirReps Studio jest bezpieczne?
Wgrywanie OTA Huilian `.up` jest oznaczone jako **Experimental (Discretion Advised)**, ponieważ protokół Huilian StarFun wgrywa oprogramowanie kolejno do jednej słuchawki naraz i wiąże się z większym ryzykiem uszkodzenia niż TigerBuilder FOTA dla obu słuchawek. AirReps Studio ogranicza ryzyko, lokalnie weryfikując `CONFIG`, tabele partycji, CRC-16 i SHA-256 oraz sprawdzając przed odblokowaniem przycisku wgrywania, czy obie słuchawki są poza etui i mają co najmniej 40% baterii — należy jednak wgrywać wyłącznie zweryfikowane kompilacje `.up` przeznaczone dla dokładnie tego modelu i odłączyć inne urządzenia multipoint.
:::

::: details Dlaczego AirReps Studio nie wykrywa moich replik AirPods?
Na iPhonie użyj Bluefy i wykonaj [instrukcję dla iPhone’a](#on-iphone-or-ipad). Na komputerze najpierw upewnij się, że używasz **Chrome lub Edge**, słuchawki są **już sparowane** w ustawieniach Bluetooth komputera i **obie są wyjęte z etui**, a aplikacje **FlyCC, StarFun lub BullSuper są zamknięte** na telefonie (kanał sterujący Bluetooth może być zajęty tylko przez jedną aplikację). W macOS z parą **AB1562AE** wypróbuj awaryjną opcję **BLE GATT (Beta)**. Jeśli Studio nadal nie może komunikować się ze słuchawkami, prawdopodobnie mają budżetowy układ Jieli lub Bluetrum zamiast chipsetu TigerBuilder, Huilian albo HR.
:::
