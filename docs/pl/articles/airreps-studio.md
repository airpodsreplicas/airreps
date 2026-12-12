---
title: "AirReps Studio: Darmowa aplikacja w przeglądarce dla replik AirPods"
description: "AirReps Studio w Chrome lub Edge to darmowa alternatywa dla FlyCC, StarFun i BullSuper na PC i Mac: firmware Ultra, popup iOS, 10-pasmowy EQ i ANC."
category: "Korzystanie z replik"
order: 1
---

# AirReps Studio: Darmowa aplikacja w przeglądarce dla replik AirPods

![AirReps Studio — Twoje AirReps w pełni odblokowane](/images/airreps-studio/banner.png)

::: tip Otwórz AirReps Studio — Za darmo, open-source i bez instalacji
Zapomnij o ręcznym instalowaniu plików APK i przełączaniu się między kilkoma aplikacjami na telefonie. **[AirReps Studio](https://studio.airpodsreplicas.com)** łączy się bezpośrednio z replikami AirPods **TigerBuilder (Airoha)**, **Huilian** i **HR** w przeglądarce **Chrome lub Edge** na komputerze — w 100 % lokalnie, z otwartym kodem źródłowym na **[GitHub](https://github.com/airpodsreplicas/airreps-studio)**.
:::

<p><a class="app-download" href="https://studio.airpodsreplicas.com" target="_blank" rel="noreferrer">Otwórz AirReps Studio →</a></p>

> **Krótka odpowiedź:** **AirReps Studio** ([studio.airpodsreplicas.com](https://studio.airpodsreplicas.com)) to darmowa aplikacja webowa open-source dla systemów **Mac, Windows i Linux** (Chrome lub Edge), która bez instalacji zastępuje **FlyCC**, **StarFun** i **BullSuper**. Pozwala aktualizować firmware replik AirPods w przeglądarce (w tym **`V310.1.865.10.ULTRA`** z dźwiękami AirPods Pro 48 kHz i przywróconym popupem iOS), dostrajać **10-pasmowy parametryczny korektor EQ na żywo**, testować przetworniki w **Acoustic Sound Check Lab** oraz konfigurować ANC, dźwięk przestrzenny, wspomaganie słuchu, gesty i numery seryjne.

Przez lata konfiguracja replik AirPods wymagała korzystania z oddzielnych, zamkniętych aplikacji mobilnych — FlyCC dla TigerBuilder, StarFun dla Huilian, BullSuper dla HR — a część poprawek firmware lub popupu iOS wymagała telefonu z Androidem. **AirReps Studio** łączy wszystkie trzy ekosystemy chipsetów w jednym szybkim narzędziu przeglądarkowym komunikującym się ze sparowanymi słuchawkami przez Web Serial Bluetooth RFCOMM. Nic nie jest wysyłane na serwer — każda ramka protokołu, weryfikacja SHA-256 i test dźwięku działają lokalnie w przeglądarce.

<CommunityCta variant="apps" />

## Obsługiwane chipsety i zastępowane aplikacje

AirReps Studio automatycznie rozpoznaje protokół Twoich słuchawek, działając jako kompletna **alternatywa dla FlyCC na PC i Mac**, **webowa alternatywa dla StarFun** oraz **zamiennik HR BullSuper**:

| Rodzina chipsetów | Zastępowana aplikacja | Przykładowe modele | Protokół | Główne funkcje w AirReps Studio |
| :--- | :--- | :--- | :--- | :--- |
| **TigerBuilder / Airoha** (`AB157x`, `AB1562`) | [FlyCC](/pl/articles/flycc-app-guide) | Pro 3 V7 TB, Pro 3 V6 TB, Pro 2 V5.3 TB / V5.2 TB, AirPods 4 V3 TB / V2 TB, AirPods Max V3 TB | Airoha RACE + YFY przez SPP | Weryfikowane flashowanie FOTA obu słuchawek, firmware **`ULTRA`**, przywracanie popupu iOS, 10-pasmowy live PEQ (4 sloty DSP), filtry ANC i wiatru, kalibracja żyroskopu, gesty, naprawa nazwy, NVKEY Advanced Lab |
| **Huilian** (`377H3`, `247`, `277`) | [StarFun](/pl/articles/starfun-app-guide) | Pro 3 V7 Huilian, Pro 3 V6 Huilian, Pro 2 V5.4 / V5.3 Huilian, AirPods 4 V2 Huilian | StarFun `0xC0` LFSR + `55 AA` OTA | ANC i dźwięk przestrzenny, wspomaganie słuchu i własna transparentność, wbudowany i własny 10-pasmowy EQ, info o urządzeniu, eksperymentalne flashowanie OTA `.up` *(Na własne ryzyko)* |
| **HR** (wersje BullSuper Airoha) | BullSuper / G&Link | Pro 2 V5.3 HR, Pro 2 V5.2 HR, starsze modele HR | BullSuper AT przez SPP `0x1101` | Tryby ANC, czujniki noszenia, bateria na żywo, zapis numeru seryjnego etui / lewej / prawej słuchawki, zweryfikowana karta QC |

Jeśli słuchawki nie odpowiadają na żaden z tych trzech protokołów, prawdopodobnie mają budżetowy układ Jieli lub Bluetrum bez protokołu aplikacji towarzyszącej.

![Interfejs desktopowy AirReps Studio dla słuchawek TigerBuilder, Huilian i HR](/images/airreps-studio/studio-hero.png)

## Kluczowe funkcje AirReps Studio

### 1. Wgrywanie niestandardowego firmware i przywracanie popupu iOS

AirReps Studio umożliwia **aktualizację firmware replik AirPods bezpośrednio w przeglądarce**, bez instalowania podejrzanych plików APK ani używania terminala:

- **Weryfikowane FOTA obu słuchawek (TigerBuilder / Airoha):** Każda dołączona oficjalna i społecznościowa wersja firmware jest lokalnie sprawdzana pod kątem **sumy kontrolnej SHA-256** i identyfikatora układu przed wyczyszczeniem pamięci flash, utrzymując pełną synchronizację obu słuchawek.
- **Wbudowany firmware społecznościowy `V310.1.865.10.ULTRA`:** Dla **AirPods Pro 3 V7 TB** AirReps Studio zawiera wydanie **Ultra** z wyraźnymi **dźwiękami AirPods Pro 48 kHz**, **brakiem szumu w spoczynku** oraz **przywróconym natywnym popupem iOS** — eliminując znany problem po standardowych aktualizacjach w FlyCC.
- **Przełącznik popupu iOS i numer seryjny jednym kliknięciem:** Chcesz przywrócić lub ukryć animowaną kartę połączenia iOS w Pro 3 V7 TB bez telefonu z Androidem? Zmień flagę popupu i wpisz numer seryjny bezpośrednio w Studio (zobacz też nasz angielski poradnik [Turn the iOS AirPods Popup On or Off](/articles/airpods-popup-toggle)).
- **Eksperymentalne flashowanie OTA `.up` dla Huilian (Discretion Advised):** Posiadacze Huilian mogą przeciągnąć plik `.up` ze StarFun do zakładki Firmware. AirReps Studio lokalnie weryfikuje nagłówek `CONFIG`, tabelę partycji `FIRM`/`OTAP`, CRC-16/CCITT oraz SHA-256, a następnie wymaga spełnienia ścisłych warunków bezpieczeństwa (obie słuchawki poza etui i połączone, bateria **≥ 40 % i bez ładowania**, potwierdzona obsługa OTA `C013`) oraz świadomego potwierdzenia **Discretion Advised**.

![Eksperymentalny flasher OTA .up Huilian StarFun w AirReps Studio z kontrolami bezpieczeństwa](/images/airreps-studio/huilian-ota.png)

::: warning Flashowanie OTA Huilian wiąże się z wyższym ryzykiem niż FOTA TigerBuilder
W przeciwieństwie do jednoczesnej synchronizacji w TigerBuilder, StarFun wgrywa firmware na słuchawki Huilian **po jednej słuchawce naraz**: po zakończeniu i restarcie pierwszej musisz połączyć się ponownie i wgrać dokładnie ten sam plik `.up` na drugą słuchawkę (o ile firmware nie wspiera dual-sync). Zawsze wyłącz multipoint na innych telefonach, trzymaj obie słuchawki poza etui i przeczytaj [Jak bezpiecznie zaktualizować firmware podróbek AirPods](/pl/articles/how-to-update-fake-airpods-firmware).
:::

### 2. 10-pasmowy parametryczny korektor EQ na żywo i Acoustic Sound Check Lab

Prosto z pudełka wiele partii replik ma przesadzony bas lub zbyt ostrą wyższą średnicę. AirReps Studio oferuje **10-pasmowy parametryczny EQ w czasie rzeczywistym**, zapisywany bezpośrednio w sprzętowym DSP słuchawek — dzięki czemu brzmienie zostaje z nimi na iPhonie, iPadzie, Androidzie i Macu:

- **Krzywa na żywo i gotowe presety:** Zacznij od **Flat**, **Pro 3 Balanced**, **Deep Bass**, **Vocal Clarity**, **Energetic V** lub **Warm & Smooth**, a potem dopasuj dowolne z 10 pasm podczas odtwarzania muzyki.
- **4 sloty sprzętowe i obsługa EQ Huilian:** Zapisz kilka profili bezpośrednio w pamięci słuchawek TigerBuilder albo zarządzaj wbudowanymi i własnymi profilami 10-pasmowymi w modelach Huilian.
- **Jednoliniowe kody udostępniania na Discord:** Wyeksportuj swój profil jako pojedynczy kod `AIRREPS-EQ1:...` do udostępnienia na Discordzie AirReps albo wklej cudzy kod, by natychmiast załadować identyczne 10 pasm.

Tuż pod korektorem znajdziesz wbudowane studio Web Audio **Acoustic Sound Check & Audition Lab** do odsłuchu EQ i kontroli jakości (QC):

- **Test stereo i balansu (`L`, `L+R`, `R`, `L → C → R`):** Panoramowane sygnały studyjne sprawdzają orientację lewa/prawa, centrum sceny i równą głośność obu przetworników.
- **Generator szumu ANC i szczelności:** Odtwarzaj **Cabin Rumble** (brązowy szum dolnoprzepustowy z buczeniem kabiny 95 Hz do testu ANC), **Cafe & Street** (ciepły różowy szum w paśmie mowy dla trybu transparentności) i **White Noise** (do oceny szczelności gumek i szumu własnego).
- **Przemiatanie 20 Hz–20 kHz i tony odniesienia:** Przeskanuj całe pasmo słyszalne lub uruchom szybkie częstotliwości (**40 Hz** sub-bas, **100 Hz** uderzenie, **1 kHz** wokal, **4 kHz** prezencja, **10 kHz** powietrze), aby wykryć rezonans lub nierówność przetworników.
- **Pętla referencyjna EQ na żywo:** Odsłuchuj **Bass**, **Mids** i **Air** w pętli; podgląd EQ w przeglądarce wyłącza się automatycznie po podłączeniu słuchawek, aby nie nakładać korekcji podwójnie.

![Presety 10-pasmowego EQ parametrycznego i Acoustic Sound Check Audition Lab w AirReps Studio](/images/airreps-studio/sound-check-lab.png)

### 3. ANC, dźwięk przestrzenny, wspomaganie słuchu i gesty

AirReps Studio udostępnia niskopoziomowe ustawienia układu, których iOS nie pokazuje lub nie synchronizuje na replikach:

- **Kontrola hałasu i filtr wiatru:** Przełączaj ANC, Transparentność, Tryb adaptacyjny i Wyłączony, reguluj redukcję szumu wiatru oraz kalibruj filtry mikrofonów ANC.
- **Wspomaganie słuchu i własna transparentność Huilian:** Odblokuj wzmocnienie mowy i precyzyjne strojenie transparentności w obsługiwanych modelach Huilian.
- **Dźwięk przestrzenny ze śledzeniem głowy i kalibracją żyroskopu:** Włącz śledzenie ruchu głowy i skalibruj żyroskop w razie dryfu.
- **Gesty na trzonku i obsługa połączeń:** Dostosuj szybkość ściśnięć, czas przytrzymania, ochronę przed przypadkowym dotykiem (touch-when-worn) oraz gesty głową (**skinienie, by odebrać / potrząśnięcie, by odrzucić** połączenie).

### 4. Naprawa identyfikacji, bateria na żywo, karty QC i Advanced Lab

Każda podłączona para zyskuje pełną diagnostykę i narzędzia serwisowe:

- **Weryfikacja chipsetu i firmware:** Natychmiast sprawdź dokładny układ i wersję oprogramowania w środku — idealne zaraz po otrzymaniu paczki.
- **Naprawa nazwy Bluetooth i numerów seryjnych:** Napraw rozbieżne nazwy Bluetooth lewej i prawej słuchawki we wszystkich zapisanych rekordach oraz odczytaj lub ustaw numery seryjne etui, lewej i prawej słuchawki.
- **Pasywny podgląd baterii na żywo:** Sprawdzaj procent naładowania lewej słuchawki, prawej i etui w czasie rzeczywistym bez przerywania dźwięku.
- **Karty QC do udostępniania:** Wygeneruj czytelną kartę weryfikacji sprzętu do publikacji na Reddicie lub Discordzie.
- **Advanced Lab:** Zaawansowani użytkownicy otrzymują **inspektor NVKEY**, **zrzut firmware** i **konsolę pakietów na żywo**.

## Jak podłączyć słuchawki (krok po kroku)

AirReps Studio nie wymaga **żadnej instalacji** na macOS, Windows ani Linux:

1. **Sparuj słuchawki z komputerem** w ustawieniach Bluetooth systemu macOS, Windows lub Linux.
2. **Wyjmij obie słuchawki z etui ładującego**, aby lewa i prawa pozostały ze sobą połączone.
3. **Zamknij mobilne aplikacje towarzyszące** (`FlyCC`, `StarFun` lub `BullSuper`) na telefonie — kanał sterowania Bluetooth RFCOMM dopuszcza tylko jedno połączenie naraz.
4. Otwórz **[studio.airpodsreplicas.com](https://studio.airpodsreplicas.com)** w **Google Chrome** lub **Microsoft Edge** (desktopowe przeglądarki obsługujące Web Serial Bluetooth RFCOMM).
5. Kliknij **Connect earbuds**, wybierz sparowane repliki AirPods z okna wyboru portu Bluetooth przeglądarki i odczekaj kilka sekund, aż Studio rozpozna chipset i wczyta ustawienia.

::: tip Nie masz teraz słuchawek pod ręką? Wypróbuj narzędzia offline i symulatory
**10-pasmowy korektor**, **Acoustic Sound Check Lab** i **katalog firmware** działają w każdej nowoczesnej przeglądarce bez podłączonego sprzętu. Możesz też od razu przetestować cały interfejs w trybie demo: [demo TigerBuilder](https://studio.airpodsreplicas.com/?demo=tb), [demo Huilian](https://studio.airpodsreplicas.com/?demo=huilian) lub [demo HR](https://studio.airpodsreplicas.com/?demo=hr).
:::

## Powiązane poradniki

- Przejrzyj wszystkie aplikacje mobilne i desktopowe w [Przydatne aplikacje](/pl/useful-apps).
- Potrzebujesz aplikacji mobilnej dla Airoha? Przeczytaj [Przewodnik po aplikacji FlyCC](/pl/articles/flycc-app-guide).
- Używasz modelu Huilian na Androidzie lub iPhonie? Zobacz [Przewodnik po aplikacji StarFun](/pl/articles/starfun-app-guide).
- Poznaj zasady unikania uceglenia w [Jak bezpiecznie zaktualizować firmware podróbek AirPods](/pl/articles/how-to-update-fake-airpods-firmware).
- Chcesz zmienić tylko popup iOS lub numer seryjny? Zobacz [Turn the iOS AirPods Popup On or Off](/articles/airpods-popup-toggle) (po angielsku).

## FAQ

::: details Czy AirReps Studio jest darmowe i open-source?
Tak. AirReps Studio jest w 100 % darmowym oprogramowaniem open-source na licencji MIT, rozwijanym przez społeczność AirReps na [GitHub](https://github.com/airpodsreplicas/airreps-studio). Wszystko działa lokalnie w przeglądarce — bez konta, bez śledzenia i bez wysyłania plików firmware na serwer.
:::

::: details Czy AirReps Studio działa na Mac, Windows i Linux?
Tak. AirReps Studio działa na **macOS, Windows i Linux** w desktopowym **Google Chrome** lub **Microsoft Edge** (z obsługą Web Serial przez Bluetooth RFCOMM). Safari, Firefox i przeglądarki mobilne nie obsługują jeszcze połączenia Bluetooth RFCOMM, ale narzędzia offline (EQ, Sound Check Lab, katalog firmware) działają w każdej nowoczesnej przeglądarce.
:::

::: details Czy AirReps Studio zastępuje FlyCC, StarFun i BullSuper?
Na komputerze tak — AirReps Studio zastępuje **FlyCC** (TigerBuilder / Airoha), **StarFun** (Huilian) i **BullSuper** (HR) w jednym interfejsie bez instalowania APK. Wszystkie zapisane ustawienia — EQ, gesty, ANC, firmware i stan popupu — zapisują się w pamięci słuchawek i działają później na iPhonie, iPadzie, Androidzie i Macu.
:::

::: details Czy AirReps Studio potrafi przywrócić popup iOS w AirPods Pro 3 V7 TB?
Tak. W **AirPods Pro 3 V7 TB** (TigerBuilder) AirReps Studio pozwala włączyć z powrotem popup parowania iOS, przywrócić numer seryjny oraz wgrać społecznościowy firmware **`V310.1.865.10.ULTRA`** z dźwiękami AirPods Pro 48 kHz, bez szumu w spoczynku i z przywróconym popupem iOS — prosto z Chrome lub Edge, bez telefonu z Androidem.
:::

::: details Czy wgrywanie firmware Huilian w AirReps Studio jest bezpieczne?
Flashowanie OTA `.up` dla Huilian ma oznaczenie **Eksperymentalne (Na własne ryzyko)**, ponieważ protokół StarFun aktualizuje słuchawki Huilian pojedynczo i wiąże się z większym ryzykiem uceglenia niż dwusłuchawkowe FOTA TigerBuilder. AirReps Studio ogranicza ryzyko, sprawdzając lokalnie `CONFIG`, tablice partycji, CRC-16 i SHA-256 oraz wymagając wyjęcia obu słuchawek z etui i min. 40 % baterii — ale wgrywaj wyłącznie zweryfikowane pliki `.up` dla swojego dokładnego modelu i wyłącz multipoint.
:::

::: details Dlaczego AirReps Studio nie wykrywa moich replik AirPods?
Upewnij się najpierw, że używasz desktopowego **Chrome lub Edge**, słuchawki są **już sparowane** w ustawieniach Bluetooth komputera, **obie słuchawki są wyjęte z etui**, a na telefonie **zamknięte są FlyCC, StarFun i BullSuper** (tylko jedna aplikacja może korzystać z kanału sterowania Bluetooth). Jeśli Studio nadal nie wykrywa słuchawek, prawdopodobnie mają one budżetowy chip Jieli lub Bluetrum zamiast TigerBuilder, Huilian lub HR.
:::
