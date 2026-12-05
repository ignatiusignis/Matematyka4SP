# Changelog
## 2026-12-03 — etap 0
Utworzenie dokumentacji zasad pedagogicznych, technicznych, rejestru decyzji, kontroli jakości, planu i roboczej mapy programu. Bez kodu aplikacji. Nie przeprowadzono jeszcze audytu podstawy ani testów aplikacji.

Doprecyzowano samodzielność, sens nauki, moduły kompetencji i zastosowania praktyczne; zapisano propozycję motta.

Zatwierdzono motto strony startowej i sekcje zastosowań praktycznych.

Zapisano akceptację trzech funkcji przekrojowych, wymóg trudności dostosowanej do klasy i robocze porównanie z GWO 2026/2027.

Zaakceptowano korekty zakresu i iteracyjny sposób rozwoju z bieżącą weryfikacją nauczyciela; działania pisemne jako pierwszy kandydat do pilotażu.

## 0.1.0 — prototyp techniczny
Dodano szkielet React, nawigację, ustawienia wyglądu, renderer bloków, przykładową lekcję dodawania, testy algorytmu i workflow na żądanie. Nie uruchomiono kompilacji ani testów przeglądarkowych. Istniejącej aplikacji działań pisemnych jeszcze nie zintegrowano. Brak pełnego audytu podstawy, generatorów, trzech poziomów, powtórek i zapisu postępów. Prototyp nie jest gotowy do pilotażu.

## 0.2.0 — etap roboczy A
Dodano WrittenGrid, model czterech działań, walidację zapisu, podświetlanie zależności i osobną pozycję demonstracyjną. Testy jednostkowe dodane, wynik CI niepotwierdzony. Układ dzielenia, pożyczanie, pola pomocnicze, zakresy, mechanizm zer, pełna dydaktyka i integracja starej aplikacji wymagają dalszej pracy. Nie jest to gotowa lekcja.

## 0.2.0 — etap B (część 1)
Wspólna klawiatura numeryczna i Usuń w prototypie WrittenExercise; pola jako przyciski zamiast input, obsługa cyfr i Backspace/Delete z klawiatury fizycznej przy fokusie w ćwiczeniu. Skreśl ma interfejs komponentu, ale nie jest jeszcze podłączone do modelu pożyczania. Stary blok Addition nadal wymaga migracji. Testy CI i urządzeń niepotwierdzone.

Etap B2: przeniesiono model historii pożyczania ze starego subPlan/subValidHistory; zaznaczanie i skreślanie odjemnej, dwa stabilne rzędy pomocnicze, wpisy dwucyfrowe, cofanie skreślenia, walidacja historii. Test regresji 10000−987 dodany. CI i testy dotykowe niepotwierdzone.

## 0.2.0 — optymalizacja wstępna
Lazy loading KaTeX (wraz z CSS), Addition i WrittenExercise; memoizacja modelu działania i renderowania wzoru; Set dla podświetleń. Cache pobrań npm w obu workflow, raport rozmiaru dist, zachowane testy przed publikacją. Brak package-lock.json; pozostawiono npm install, nie npm ci. Brak pomiaru porównawczego i potwierdzenia CI na moment zapisu. Bez zmian dydaktycznych.

Poprawiono cofanie skreślenia, kolejność rzędów przeniesień, usunięto przeniesienia poza mnożną i złagodzono podświetlenie. Test regresji układu dodany; CI niepotwierdzone. Pola pomocnicze nadal wymagają uniezależnienia od wyniku.

Przypięta klawiatura w WrittenExercise, odstęp na przewijanie, safe-area iPad/iPhone, układ 5/10 kolumn, fizyczna klawiatura i nawigacja strzałkami. Niepotwierdzone testy przeglądarkowe i publikacja; stary Addition nadal wymaga migracji.

Przeniesiono nawigację etapów nad ćwiczenie. ResizeObserver mierzy wysokość klawiatury i rezerwuje odpowiedni odstęp z zapasem 16 px. Testy urządzeń i publikacja niepotwierdzone.

Dzielenie: usunięto powtórzenie początkowej części dzielnej pod działaniem; kolejne liczby po sprowadzeniu cyfry są pustymi edytowalnymi polami i podlegają walidacji. Dodano regresję braku ujawniania cyfr. Stopniowa aktywacja i niezależność układu od wyniku nadal do wykonania; CI niepotwierdzone.

Pierwsza iteracja lekcji dodawania: generatory bez przeniesień, z jednym i wieloma przeniesieniami, podobne zadanie, kartkówka 3 zadań. Kartkówka na razie jako ostatni etap lekcji, osobne menu i szczegółowy przegląd odpowiedzi do wykonania. Układ pól nadal może ujawniać przeniesienia. CI niepotwierdzone.

Rozbudowano wizualizacje dodawania i nawigację umiejętności, poprawiono start zaznaczenia oraz dodano opcjonalną lokalizację błędu. Testy urządzeń i CI niepotwierdzone.

## 0.2.1
Ujednolicono czcionkę działania poziomego, animacja ustawiania drugiego składnika, doprecyzowano zadanie do zeszytu. Kompilacja i testy urządzeń niepotwierdzone.

## 0.2.2
Animacja samej cyfry; cztery warianty zadania tekstowego do zeszytu z odpowiedzią na tym samym ekranie i przyciskiem Podobne zadanie. Testy niepotwierdzone.

## 0.3.0
Odejmowanie: demonstracje zapisu i pożyczania, podobne zadania, zeszyt, kartkówka. Zaproszenie do kartkówki. Demonstracje bez animacji lotu cyfr; CI i urządzenia niepotwierdzone.

## 0.3.1
Przypięty pasek nawigacji, pomijanie dokumentacji przy automatycznej publikacji. Testy przed publikacją pozostają.

## 0.3.2
Domyślna kratka odejmowania i pozostałych działań zgodna z kolejnością algorytmu. Publikacja i testy urządzeń do potwierdzenia.

## 0.3.3
Wspólna animowana demonstracja zapisu odejmowania i dodawania, prostsze instrukcje, obowiązkowa checklista zgodności. Animacja pożyczania i rozdzielenie jego etapów oraz pomoc w lokalizacji błędu w odejmowaniu pozostają do wykonania. Testy urządzeń niepotwierdzone.

## 0.3.4
Pożyczanie rozbite na kolejne wymiany i obliczenia, większe cyfry pomocnicze, instrukcje skreślania. Testy urządzeń niepotwierdzone.

## 0.4.0
Mnożenie pisemne: animacja zapisu, kroki przeniesień i iloczynów częściowych, ćwiczenia, przesuwanie końcowych zer, zeszyt i kartkówka. Ograniczenia: pola nadal zależne od wyniku, kartkówka bez osobnego zadania z przesuwaniem zer, testy urządzeń niepotwierdzone.

## 0.4.1
Kratki pomocnicze w demonstracjach, schodki iloczynów częściowych, większe opisane strzałki. Testy urządzeń do potwierdzenia.

## 0.5.1
Uproszczone nazwy umiejętności dzielenia, bez zmian algorytmów.

## 0.5.2
Ukryto redundantne zdania o celu czterech działań pisemnych; bez zmian algorytmów.

## 0.6.0
Trening mieszany, ukryty prototyp, realistyczniejsze zadania, cache generatora dodawania, strukturalne pola dodawania i mnożenia, trzecie zadanie kartkówki mnożenia z zerami, pomoc odejmowania, testy regresji. Przegląd statyczny; niepotwierdzone CI i urządzenia. Pozostały: pełna animacja dzielenia, brak podpowiedzi w kartkówce zer, pełny audyt podstawy i pomiary wydajności.

## 0.7.0
System dziesiątkowy: tabela pozycji, wartość cyfry, licznik, zero, wskazywanie cyfr, zadanie do zeszytu i kartkówka. Testy urządzeń i pełna mapa podstawy niepotwierdzone.

## 0.8.0
Wprowadzenie liczb naturalnych, liczenie, zero, nieskończoność, cyfry, rozpoznawanie, zeszyt i kartkówka. Testy urządzeń i CI do potwierdzenia.

## 0.8.1
Uproszczono wprowadzenie liczb naturalnych: trzy demonstracje i zadanie kolejnych liczb, bez klasyfikacji i kartkówki. CI i urządzenia do potwierdzenia.

## 0.8.2
Poprawki tabeli, puste pozycje wiodące, progresja wskazywania cyfr, licznik z czterema przyrostami, uproszczenie teorii zera. Testy CI i urządzeń do potwierdzenia.

## 0.9.0
Odczytywanie i zapisywanie liczb, demonstracje grup, progresja, zera, zeszyt i kartkówka. Testy konwertera i generatora. CI, urządzenia i pełna mapa podstawy do potwierdzenia.

## 0.9.1
Usunięto zbędny etap zeszytowy z zapisywania liczb, skorygowano indeks kartkówki. Publikacja do potwierdzenia.

## 0.10.0
Porównywanie i porządkowanie liczb, demonstracja kolejnych cyfr, kafelki Pointer Events i alternatywa dotykowa/klawiaturowa. Testy matematyczne dodane; iPad, CI i pełna mapa podstawy do potwierdzenia.

## 0.10.1
Animacja znaku i rozsuwania kafelków, mniejsze przykłady porównywania. Testy interakcji na iPadzie i CI do potwierdzenia.

## 0.10.2
Przechwytywanie wskaźnika na stabilnym kontenerze zamiast przemieszczanego kafelka; puszczenie w obrębie kontenera zachowuje kolejność. Test urządzeń do potwierdzenia.

## 0.10.3
Stałe strefy upuszczania, tolerancja granicy 12 px i margines upuszczenia 40 px, animacja niezależna od wykrywania pozycji. Dodano test regresji stref; CI i urządzenia do potwierdzenia.

## 0.11.0
Interaktywna oś liczbowa, skale od 1 do miliona, odczyt i zaznaczanie, brakujące liczby, kartkówka. Testy generatora i przyciągania do podziałki dodane. CI i iPad do potwierdzenia.

## 0.11.1
Wyłączono zaznaczanie tekstu na osi, zapobieganie domyślnej akcji podczas przeciągania, osobny wiersz pola odpowiedzi i odstępy dla obrysu fokusu. Test przeglądarkowy do potwierdzenia.

## 0.11.2
Trzy praktyczne przyrządy SVG, losowe odczyty, zaznaczanie długości, test generatora. CI i urządzenia do potwierdzenia.

## 0.12.0
Liczby rzymskie 1–3999, przykłady zasad, klawiatura symboli, progresja, zastosowania tekstowe, kartkówka. Test wszystkich 3999 konwersji dodany; CI i urządzenia do potwierdzenia.

## 0.12.1
Osobny krok mnemotechniki, rozszerzone przykłady dodawania, kolorowy rozkład pozycyjny z przykładami zer. Publikacja i wygląd do potwierdzenia.

## 0.13.0
Poprawki generatorów, miarka 1 cm, odstępy pola odpowiedzi, akceptacja grupowania cyfr na osi. Trening mieszany 15 etapów, w tym dwa zadania konstrukcyjne. Testy regresji dodane. Uruchomienie publikacji 47424778471 zgłoszone jako pending; wynik niepotwierdzony. Audyt podstawy: brak zaokrąglania, zakres rzymski ponad minimum. Testy urządzeń i pomiary wydajności otwarte.

## 0.14.0
Zaokrąglanie: oś, reguła połowy, sześć rzędów, praktyka, trzy zadania życiowe, kartkówka i trening mieszany. Testy brzegowe dodane, wyniki CI i urządzenia niepotwierdzone.

## 0.14.1
Jawne granice przedziału w demonstracjach wszystkich sześciu rzędów. Osobny komunikat dla dokładnej wielokrotności. CI do potwierdzenia.

### Kontrola 0.14.1
GitHub Actions 47426734167: npm install, npm test, npm run build, pomiar rozmiaru i deploy zakończone sukcesem (commit a902dc61fc884f7ec061321101ff7ba0160f954b). Przegląd kodu: sześć rzędów zaokrąglania, granice i połowa poprawne, 16 etapów treningu mieszanego, poprawki generatorów i miarki obecne. Generator zaokrąglania ma niższe maksima dla małych rzędów (np. 999999 dla dziesiątek), kartkówka obejmuje tylko trzy pierwsze rzędy. Trzy ścieżki trudności i powtórki odroczone nadal otwarte. Brak niezależnych testów przeglądarkowych/iPad, pomiarów czasu działania i pełnego audytu IV–VI. Dział 1 kandydat do pilotażu, nie certyfikat pełnej zgodności kursu.

## 0.15.0
Dodawanie i odejmowanie w pamięci, sześć strategii, nazwy elementów, zadania praktyczne i kartkówka. Test generatora dodany; CI i urządzenia do potwierdzenia.

## 0.15.1
Wspólny panel treści, osiem palet jasnych i ciemnych, lokalne preferencje wyglądu z walidacją i obsługą niedostępnego storage. Obliczony kontrast podstawowego tekstu 10.66–13.57:1; testy jednostkowe dodane. Kontrast wszystkich diagramów i testy urządzeń pozostają do sprawdzenia.

## 0.16.0
Porównywanie różnicowe, cztery demonstracje, trzy typy zadań, zastosowania i kartkówka. Dodano test generatora; CI i urządzenia do potwierdzenia. ePanIgnacy zapisany jako funkcja odłożona.

## 0.16.1
Kompaktowa paleta kolorów, dwa ćwiczenia manipulacji klockami przed demonstracjami, doprecyzowanie pytań. Testy publikacji i urządzeń do potwierdzenia.

## 0.16.2
Zamiana kolejności demonstracji i manipulacji w obu umiejętnościach; pierwsze ćwiczenia 4+2 i 9−2 zamiast powtarzania demonstracji. CI i test przeglądarkowy do potwierdzenia.

## 0.16.3
Minimalna losowana różnica 2 w zadaniach liczbowych i klockach; dodano test regresji generatora liczbowego. CI do potwierdzenia.

## 0.17.0
Mnożenie w pamięci, pięć demonstracji, budowanie prostokąta, trening i kartkówka. Dodano testy generatora i granic. CI, urządzenia oraz pełne mapowanie podstawy do potwierdzenia.

## 0.17.1
Poprawki dydaktyczne mnożenia i globalnego licznika etapów. Przeciąganie zamienia czynniki po upuszczeniu; alternatywa dwóch dotknięć. CI i testy urządzeń do potwierdzenia.

## 0.17.2
Doprecyzowano demonstracje, generator łączności, animację kafelków i ćwiczenie rozkładu z walidacją etapową. Dodano test generatora. CI i testy dotykowe do potwierdzenia.

## 0.17.3
Dodano mnożenie przez 10/100/1000 i pełne dziesiątki, setki, tysiące, demonstracje i generatory; zmieniono kolejność umiejętności. Kartkówka obejmuje nowe umiejętności i rozkład. CI i urządzenia do potwierdzenia.

## 0.17.4
Animacja przesunięcia cyfr, czytelniejszy iloczyn po grupowaniu, zachowane wyniki częściowe. Testy wizualne i CI do potwierdzenia.

## 0.18.0
Kwadraty i sześciany; przestrzenny model z projekcją SVG i obrotem, animacja warstw, zadania i kartkówka. Bez dodatkowej biblioteki 3D. Testy CI i urządzeń do potwierdzenia.

## 0.18.1
Model WebGL Three.js z pełnymi ścianami, suwaki i obrót dotykowy, korekta języka. Brak WebGL sygnalizowany tekstem; CI i testy wizualne do potwierdzenia.

## 0.18.2
Doprecyzowanie potęg, diagram, klawiatura ekranowa, zapis potęg, zadania praktyczne i kwadraty do 10. CI i testy urządzeń do potwierdzenia.

## 0.19.0
Dzielenie w pamięci, manipulacja klockami, przesuwanie cyfr, rozkład etapowy, zadania praktyczne i kartkówka. Dodano testy generatorów; CI i urządzenia do potwierdzenia.

## 0.19.1
Poprawki dzielenia po testach nauczyciela; animacja klocków, grupowanie, rozdzielenie generatorów, końcowe zera, narastający zapis. Testy regresji dodane; publikacja i urządzenia do potwierdzenia.

## 0.19.2
Stabilny układ ćwiczeń grupowania, dwa pudełka początkowe, animacja rozdzielania dziesiątek, korekta językowa.

## 0.20.0
Ile razy więcej, ile razy mniej: paski klocków, trzy typy porównań, rozróżnianie o ile/ile razy, praktyka i kartkówka. Dodano test generatora; wykonanie CI i testy urządzeń niepotwierdzone.

## 0.20.1
Czytelniejsze polecenia grupowania, symetryczne przyciski, wyróżnienie zwrotów porównawczych, demonstracja o mniej i razy mniej.

## 0.20.2
Zapis działania przed wynikiem, odmiana klocków, wyjaśnienia pod właściwymi rysunkami. Testy publikacji do potwierdzenia.

## 0.21.0
Dzielenie z resztą w pamięci, animacja, grupowanie, sprawdzanie, zastosowania i kartkówka. Dodano testy jednostkowe; CI i urządzenia do potwierdzenia.

## 0.22.0
Kolejność działań, drabina, wybór działania, kolejne przekształcenia, trening i kartkówka. Poprawki reszty. Testy dodane, CI niepotwierdzone.

## 0.22.1
Doprecyzowano komunikaty kolejności, uproszczono mnożenie w przykładach i generatorze, dodano test regresji. CI niepotwierdzone.

## 0.23.0
Zadania tekstowe: pięć umiejętności, demonstracje i ćwiczenia z ręcznej bazy. Weryfikacja UI i CI oczekuje.

## 0.23.1
Przebudowa menu tematów i analizy zadań tekstowych. Testy wizualne i CI do potwierdzenia.

## 0.23.2
Uproszczenie analizy tekstu, automatyczny zapis danych i szukanych, brakujące dane tylko informacyjnie. Testy do potwierdzenia.

## 0.23.3
Planowanie z opisami, samodzielne wyniki częściowe, skrócone dane i szukane. CI i wygląd do potwierdzenia.

## 0.23.4
Połączenie umiejętności i automatyczna odpowiedź końcowa. CI do potwierdzenia.


Audyt 0.23.4: CI 47542190655: 53/53 testów, build i deploy poprawne, dist 2.4 MB. Dodano regresję działu 2 i wycofanie wskazówek; nowe CI niepotwierdzone. Bez pomiarów urządzeń.

2026-12-05: 0.24.0 – trening mieszany działu 2, 15 etapów, istniejące generatory i dwa zadania do zeszytu, bez rozbudowy bazy tekstowej.
