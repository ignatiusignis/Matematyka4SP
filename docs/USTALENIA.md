# Rejestr decyzji
Statusy: ZATWIERDZONE / PROPOZYCJA / ODŁOŻONE / ODRZUCONE. Zmiana zatwierdzonego ustalenia: omówienie, wyraźna akceptacja właściciela, zapis daty, poprzedniej i nowej decyzji oraz uzasadnienia. Nie nadpisuj historii.
## 2026-12-03
ZATWIERDZONE: jedna aplikacja zamiast osobnych podstron; wspólny rozszerzalny silnik; autorskie materiały zgodne z podstawą; bezpłatny dostęp do materiałów; uwzględnienie uczniów słabszych i zdolnych; samodzielne nadrabianie zaległości; stopniowe przejście od krótkich wizualnych wyjaśnień do tekstu i abstrakcji; wszystkie zabezpieczenia pedagogiczne z PEDAGOGIKA.md; krytyczna ocena pomysłów; kontrola efektów względem ustaleń; 3D, zaawansowane wzory, fizyka, PDF/offline jako kierunki docelowe.
ODŁOŻONE (kierunek zaakceptowany do rozważenia, szczegóły niezatwierdzone): konta, powtórki, statystyki, klasy, zadania domowe, kartkówki iPad. Powiadomienia wyłącznie dyskretny dzwonek na ekranie startowym; bez push i maili. Sprawdziany na papierze na obecnym etapie.
PROPOZYCJA: harmonogram adaptacyjny, konkretne technologie, pełny spis tematów, model danych, pilotaż i metryki.

## 2026-12-03 — doprecyzowanie
ZATWIERDZONE jako kierunek: usamodzielnianie ucznia, konkretne kompetencje zamiast sztucznych tematów, praktyczne zastosowania tam, gdzie naturalne. PROPOZYCJA: motto o skokach przez płotki na stronie startowej; ostateczne brzmienie i umiejscowienie do akceptacji.

## 2026-12-03 — akceptacja motta
ZATWIERDZONE: motto na stronie startowej: „Matematyka jest jak skoki przez płotki. Nie nauczysz się skakać, oglądając innych. Musisz sam wyjść na bieżnię i zacząć skakać.” — Pan Ignacy. Zastosowania praktyczne przy działach zaakceptowane.

## 2026-12-03 — funkcje przekrojowe
ZATWIERDZONE: dobrowolna diagnoza podstaw klas 1–3, wyzwania matematyczne i powtórki mieszane jako funkcje przekrojowe, nie dodatkowe działy. Wymóg dostosowania zakresu i trudności do klasy. Konkretne limity generatorów i korekty spisu po porównaniu z GWO pozostają propozycjami.

## 2026-12-03 — akceptacja zakresu i iteracyjny rozwój
ZATWIERDZONE: korekty zakresu po porównaniu z GWO, trzy ścieżki trudności (Podstawy, Standard, Wyzwanie), progresja między klasami jako kierunek. Szczegółowe limity i specyfikacje modułów ustalamy na bieżąco z nauczycielem przed implementacją danego modułu, nie wymagamy kompletnej specyfikacji wszystkich lekcji przed budową silnika. Nauczyciel weryfikuje materiał i trudność równolegle z nauczaniem klasy 4. Pierwszy kandydat do pilotażu: działania pisemne, z wykorzystaniem istniejącej aplikacji po przeglądzie. Pełne mapowanie aktualnej podstawy nadal wymagane; akceptacja kierunku nie oznacza zakończenia audytu.

## 2026-12-03 — architektura
ZATWIERDZONE: wspólny silnik i biblioteka niezależnych komponentów, React/TypeScript/Vite/KaTeX/Vitest, SVG/Canvas i Three.js docelowo. Prototyp 0.1.0 przed integracją istniejących aplikacji.

## 2026-12-03 — dydaktyka działań pisemnych
ZATWIERDZONY kierunek: tryb nauki priorytetem; wyjaśnianie przyczyn i naprowadzanie na rozumowanie oraz autokorektę zamiast dyktowania czynności; osobne miejsce na cyfry pomocnicze bez zasłaniania cyfr głównych; stopniowe wycofywanie wsparcia i przenoszenie pracy do zeszytu. PROPOZYCJA właściciela: w samodzielnym ćwiczeniu w trybie nauki zaznaczenie kratki wyniku podświetla powiązane cyfry operandów; bez ujawniania wyniku, poza trybem nauki wyłączone. Szczegóły mapowania dla każdego algorytmu i etap wycofania pomocy do dopracowania.

## 2026-12-04 — wspólny wygląd działań pisemnych
ZATWIERDZONE: duże kwadratowe kratki, osobna przestrzeń na małe kratki bez nakładania, przylegające iloczyny częściowe, przygaszanie niepotrzebnych pól, stabilny układ, podświetlanie zależności wyłącznie w nauce. Zadania do zeszytu ze sprawdzaniem wpisanego wyniku zaakceptowane. Mnożenie wielocyfrowe: uwzględnić przeniesienia każdego iloczynu i sumowania. Mnożenie z końcowymi zerami: zachować mechanizm przesuwania ze starej aplikacji. Dzielenie z końcowymi zerami: interaktywnie usuwać jednakową liczbę zer z dzielnej i dzielnika, wyjaśnić niezmienność ilorazu. Blokować rozpoczęcie obliczeń do poprawnego przygotowania zapisu w ćwiczeniach tego algorytmu. Kratki pomocnicze przy odejmowaniu w dzieleniu: do rozstrzygnięcia; proponowany domyślny brak, możliwość rozszerzenia później. Najpierw wspólny komponent czterech działań, następnie kompletne lekcje i testy.

## 2026-12-04 — korekta zakresu działań pisemnych
Według korekty nauczyciela w klasie 4 nie udostępniać dzielenia przez dzielnik dwucyfrowy ani dzielenia z usuwaniem końcowych zer; zachować te funkcje w planie klasy 5 i uwzględnić w architekturze wspólnego silnika. Mnożenie z końcowymi zerami pozostaje w klasie 4 (interpretacja korekty dotyczącej dzielenia, do potwierdzenia w razie wątpliwości). Pozostałe przypadki testowe z ustaleń klasy 4 pozostają aktualne. To roboczy zakres dydaktyczny nauczyciela, nie zakończony audyt podstawy programowej. Konkretne zakresy liczb ustalić podczas testów.

## 2026-12-04 — zatwierdzenie wykorzystania poprzedniej aplikacji
Repozytorium ignatiusignis/dzialaniapisemne, index.html, stanowi wzorzec funkcjonalny. Przed rozbudową lekcji przenieść sprawdzone algorytmy i interakcje do wspólnego silnika React. Zachować własną klawiaturę 0–9, Usuń, Skreśl z historią pożyczania, obsługę klawiatury fizycznej, osobny przykład i ćwiczenie, cofanie demonstracji, stabilny układ, generatory trudności, przesuwanie czynników i blokadę niepoprawnego ustawienia zer. Pola pomocnicze wynikają z konstrukcji działania, nie z poprawnej odpowiedzi; niski osobny pasek, bez nakładania cyfr. Podświetlać tylko dane potrzebne w bieżącym obliczeniu, nie docelową kolumnę potencjalnego przeniesienia. Dzielenie: stopniowa aktywacja pól bez automatycznego wpisywania wyników pośrednich w samodzielnym ćwiczeniu. Skreślanie tylko tam, gdzie uzasadnione matematycznie. Informacja zwrotna wspiera autokorektę przed wskazaniem błędu. Zachować ograniczenia klasy 4 i plan klasy 5. Zatwierdzone przez użytkownika po przeglądzie starego kodu.

2026-12-04: zatwierdzone poprawki UI: cofanie skreślenia przez ponowne Skreśl, bez zbędnych pól przed mnożną, delikatne błękitne podświetlenie, przeniesienia dla jedności mnożnika najniżej, kolejne wyżej.

2026-12-04: klawiatura aplikacji przypięta u dołu podczas ćwiczeń, równoczesna obsługa klawiatury fizycznej. Układ responsywny i nawigacja strzałkami jako decyzje implementacyjne.

2026-12-04: nawigacja Wstecz/Dalej nad ćwiczeniem; dolna rezerwa miejsca dopasowana do rzeczywistej wysokości przypiętej klawiatury.

2026-12-04: zaakceptowano powtarzanie podobnych zadań na tym samym etapie oraz kartkówki do samooceny (domyślnie 3 zadania, bez podpowiedzi, wynik na końcu). Wzorzec funkcjonalny: dzialaniapisemne.

2026-12-04: nauka według nazwanych umiejętności wybieranych z listy, wewnątrz kroki wizualizacji sterowane przez ucznia. Pierwsza umiejętność: zapis działania pisemnego. Tekst dla dziecka klasy 4, spokojne kolory, krótkie wyjaśnienia połączone z obrazem.

2026-12-04: ciągłość przykładu między zapisem a dodawaniem bez przeniesień; wizualizacje krokowe także dla przeniesień, start od prawej, rezerwa przewijania pod lekcją, jasne polecenia. Pomoc po błędzie wskazuje pole bez odpowiedzi, tylko w nauce.

2026-12-04: poprawki numerowane trzecią częścią wersji; 0.2.1. Równa wielkość tekstu polecenia i działania poziomego, większe cyfry w kratkach. Animacja przenoszenia cyfr wzorowana na dzialaniapisemne (800 ms, respektuje ograniczenie ruchu). Zadanie do zeszytu: jawne polecenie zapisu pisemnego, treść także przy wpisywaniu wyniku.

2026-12-04: animować wyłącznie cyfrę, kratka nieruchoma. Podobne zadania także do zeszytu. Dodawanie jako wzorzec dydaktyczny pozostałych działań, z adaptacją do algorytmu.

2026-12-04: zaproszenie do dobrowolnej kartkówki po nauce. Odejmowanie według wzorca dodawania; roboczy zakres generatora 100–999, odejmowane liczby od 10 do odjemnej. Wersja 0.3.0 jako nowy temat.

2026-12-04: przypięty górny pasek nawigacji lekcji, dolna klawiatura pozostaje. Publikacja po zmianach kodu, bez zmian wyłącznie dokumentacyjnych; grupować zmiany w jeden commit gdy dostępne.

2026-12-04: domyślna aktywna kratka zgodna z kolejnością algorytmu: dodawanie i odejmowanie jedności wyniku, mnożenie pierwsza kratka pierwszego iloczynu od prawej, dzielenie pierwsza kratka ilorazu od lewej. Dotyczy także podobnych zadań i kartkówek; bez podświetlania operandów w kartkówce.

2026-12-04: użytkownik wymaga pełnej zgodności kolejnych działań z dopracowanym dodawaniem, w szczególności animacji i języka klasy 4. Szczegółowa kontrola w STANDARDY.md.

2026-12-04: pożyczanie wyjaśniać przez skreślenia i wymianę wartości, osobny krok każdej wymiany przez zero, większe cyfry pomocnicze. Mnożenie następne, pełna checklista obowiązuje.

2026-12-04: mnożenie – zakres roboczy trzycyfrowa mnożna, jedno- i dwucyfrowy mnożnik, końcowe zera w obu czynnikach. Do testów nauczyciela.

2026-12-04: schodek po pierwszym iloczynie, trzy odcinki: dół, lewo, dół; osobny krok nauki. Dzielenie kl.4 przez jedną cyfrę, bez reszty końcowej, także zero w ilorazie.

2026-12-04: zatwierdzone nazwy umiejętności: „Łatwe dzielenie” i „Dzielenie pisemne”. Nazwę „Dzielenie z resztą” zachować dla osobnego tematu w późniejszej klasie, z resztą końcową.

2026-12-04: ukryć redundantny opis celu w czterech lekcjach działań pisemnych, zachować wymagania wstępne i cel w danych lekcji.

2026-12-04: trening mieszany bez limitu, zadania praktyczne na końcu tematów, prototyp ukryty, kontrola i optymalizacja zatwierdzone.

2026-12-04: system dziesiątkowy: pełna tabela 123 456 789, ukośne podpisy, delikatne ramki grup, wskazywanie pozycji cyfr. Roboczy zakres do dziewięciu cyfr.

2026-12-04: przed systemem dziesiątkowym wprowadzenie liczb naturalnych; przyjęto konwencję z zerem.

2026-12-04: nie wymuszać zadań, zastosowań ani kartkówek w czystej teorii; ćwiczenia mają cel i nie wymagają pojęć jeszcze niewprowadzonych. Wprowadzenie liczb naturalnych bez klasyfikowania ułamków i liczb ujemnych, bez kartkówki i liczenia krzeseł; pozostaje zapis kolejnych liczb.

2026-12-04: poprawa tabeli pozycji bez obcinania i zer wiodących, progresja ćwiczeń do 100 mln, licznik +1/+10/+100/+1000, bez wymuszonego zadania przy zerze. Usunięcie demonstracji wyboru pozycji 7 i zadania do zeszytu jako interpretacja uwag nauczyciela.

2026-12-04: zaakceptowano odczytywanie i zapisywanie do 100 mln, grupy kolorystyczne w nauce, zera, zeszyt i kartkówkę; przeniesiono konwerter z Zapisywanie-liczb. Brak polskich znaków rozróżniany od błędu liczbowego.

2026-12-04: usunięto zadanie do zeszytu z odczytywania i zapisywania liczb. Nie dublować odpowiedzi w zeszycie i aplikacji bez dodatkowego celu dydaktycznego.

2026-12-04: porównywanie i porządkowanie do 100 mln, przeciąganie Pointer Events oraz zamiana dwóch kafelków dotykiem/klawiaturą; bez wymuszonego zeszytu. Kartkówka początkowo z porównywania.

2026-12-04: większa kratka znaku, animacja przeniesienia znaku, mniejsze przykłady z podpisami liczb, płynne wstawianie kafelka przy przeciąganiu; alternatywa zamiany dotykiem pozostaje.

2026-12-04: zaakceptowano oś liczbową: budowa, odczyt, zaznaczanie dotykiem i przeciąganiem, skala, brakujące liczby, osie bez widocznego zera, kartkówka. Bez liczb ujemnych i wymuszonego zeszytu; bez automatycznej wartości punktu w ćwiczeniu.

2026-12-04: dodano praktyczne odczyty skali: termometr bez temperatur ujemnych, miarka, wodowskaz (stan wody, nie głębokość). Przed kartkówką.

2026-12-04: liczby rzymskie 1–3999 jako zakres podstawowy; maksymalnie trzy powtórzenia I,X,C,M; odejmowanie pojedynczego I,X,C wyłącznie w parach IV,IX,XL,XC,CD,CM. Mnemotechnika Lody Czekoladowe Dobrze Mrożone. Klawiatura symboli, praktyka i kartkówka.

2026-12-04: osobny krok mnemotechniki, dodatkowe przykłady dodawania XII,LX,LXX; łączenie przez rozkład dziesiętny na tysiące, setki, dziesiątki i jedności, pomijanie zer.

2026-12-04: zaakceptowano poprawki audytu i trening mieszany liczb naturalnych. Zakres rzymski 3999 zachowany mimo minimum IV–VI 3000. Zaokrąglanie do uzgodnienia.

2026-12-04: zaakceptowano dodanie zaokrąglania liczb naturalnych. Roboczy zakres do miliona jako rząd zaokrąglenia, liczby do 100 mln; oś, reguła, praktyka, kartkówka i trening mieszany.

2026-12-04: w demonstracji zaokrąglania przed pytaniem jawnie podać obie sąsiednie pełne liczby i nazwę rzędu; osobny komunikat dla dokładnej wielokrotności.

2026-12-05: dział 2 iteracyjnie, kwadraty i sześciany po mnożeniu; kwadrat z klocków, przewidywanie liczby klocków przed dołożeniem warstwy, następnie zapis potęgi. Dodawanie i odejmowanie w pamięci: różne strategie bez narzucania jednej.

2026-12-05: ZATWIERDZONE wspólna ramka treści lekcji, osiem spokojnych kolorów z ciemnymi odpowiednikami, kremowy domyślny; lokalny zapis rozmiaru tekstu, trybu i koloru bez konta.

2026-12-05: ODŁOŻONE ePanIgnacy jako opcjonalny pomocnik naprowadzający, na koniec projektu; szczegóły w ROADMAP. Temat porównywania różnicowego: robocze trzy typy pytań, paski klocków, praktyka i kartkówka.

2026-12-05: paleta rozwijana wyłącznie z próbkami kolorów, dostępne nazwy dla czytników; przed demonstracjami o więcej/o mniej ćwiczenie manipulacji klockami, maks. 10 na pasek, zachować dotychczasowe przykłady.

2026-12-05: ZATWIERDZONA korekta kolejności o więcej/o mniej: demonstracja przed manipulacją klockami, następnie zadanie liczbowe. Inne liczby w pierwszym ćwiczeniu niż w demonstracji, maks. 10 klocków. Zastępuje wcześniejszą kolejność, dla stopniowego wycofywania wsparcia.

2026-12-05: porównywanie różnicowe zaakceptowane po wykluczeniu różnicy 1 z generatorów, także klocków i kartkówek.

2026-12-05: zaakceptowany zakres mnożenia w pamięci: sens, nazwy, przemienność, łączność, 0 i 1, rozkład, praktyka, kartkówka. Robocze zakresy 2–9, rozkład liczby dwucyfrowej; mnożenie przez 10/100/1000 osobno z dzieleniem. Kwadraty i sześciany następne.

2026-12-05: zatwierdzone kino jako wyjaśnienie rzędów, jawne przejście dodawanie→mnożenie, obrót 90°, uzupełnianie czynnika, łuk 4–25 przed zamianą 7 i 25, bez nawiasów i kratek w łączności, samodzielna zamiana czynników przed wynikiem, osobne ekrany 1 i 0, rozkład 4×13, globalne rozróżnienie etapu i kroku.

2026-12-05: doprecyzowanie sumy klocków i polecenia przemienności; trzy różne czynniki >1, para łatwa początkowo rozdzielona; animacja zamiany; podpisy iloczynów nad częściami prostokąta; samodzielny rozkład, iloczyny częściowe, suma, potem zadanie bez wsparcia.

2026-12-05: ZATWIERDZONA zmiana kolejności: 0/1, mnożenie przez 10/100/1000 i liczby zakończone zerami przed łącznością i rozkładem; dzielenie przez potęgi dziesięciu pozostaje później. Wyjaśnienie wartości pozycyjnej przed regułą zer.

2026-12-05: przesuwanie cyfr w lewo o liczbę zer, nieruchome kratki, osobne uzupełnienie zer; uproszczony iloczyn w łączności w dużych kratkach; zachować iloczyny częściowe w końcowym zapisie rozkładu.

2026-12-05: kwadraty i sześciany od początku przestrzenne, domyślnie 4, wybór 2–5, obrót, przewidywanie liczby przed dołożeniem warstwy, animacja, podstawa i wykładnik, trening bez wizualizacji.

2026-12-05: zatwierdzono Three.js zamiast projekcji SVG, obrót myszką/dotykiem i zsynchronizowane suwaki poziomy −180…180, pionowy −90…90, widok 35/35, większy model.

2026-12-05: zatwierdzono przejście od mnożenia do potęgi, schemat podstawy i wykładnika, zapis potęg i klawiaturę, kropkę zamiast x (fizyczne *), kwadraty do 10, sześciany rachunkowo do 5, cztery konteksty praktyczne.

2026-12-05: zaakceptowano dzielenie w pamięci: dwa znaczenia dzielenia, nazwy, odwrotność mnożenia, 1 i zero, potęgi dziesięciu, końcowe zera w dzielnej, rozkład, praktyka i kartkówka. Wyłącznie ilorazy naturalne; rozkład dopuszcza różne poprawne pary.

2026-12-05: zaakceptowano animowane rozdzielanie, sterowanie przy pudełkach, widoczne działanie, osobny generator zera, stopniowanie końcowych zer i metodę zasłaniania z uzasadnieniem pozycyjnym. Zachowywać wcześniejsze działania w kolejnych krokach demonstracji.

2026-12-05: stałe wymiary pól na klocki w obrębie zadania, start od dwóch pudełek z możliwością dodawania i usuwania ostatniego pustego, animowane rozdzielanie dziesiątek do sześciu grup.

2026-12-05: dzielenie 0.19.2 zaakceptowane wizualnie przez nauczyciela. Zatwierdzona nazwa „Ile razy więcej, ile razy mniej”, demonstracja, manipulacja, samodzielne zadania i porównanie z o ile. Robocze zakresy generatorów do weryfikacji.

2026-12-05: symetryczne podpisy przycisków klocków i grup, wyjaśnienie celu grupowania, pogrubienie zwrotów o/razy więcej/mniej, osobny przykład porównania mniej.

2026-12-05: w ćwiczeniach porównań zapis dwóch liczb i samodzielny wybór znaku przed wynikiem; w kartkówce ocena obu bez bieżącej informacji. Odmiana klocków zależna od liczby. Wyjaśnienia bezpośrednio pod właściwymi paskami.

2026-12-05: ZATWIERDZONA zmiana wcześniejszej decyzji o odłożeniu dzielenia z resztą: osobny temat klasy 4 po dzieleniu w pamięci, przed porównaniem ilorazowym. Klocki, reszta mniejsza od dzielnika, sprawdzanie, praktyka i kartkówka. Dzielenie pisemne z resztą nadal odłożone. Zakres generatora roboczy.

2026-12-05: zaakceptowano kolejność działań: drabina nawiasy, potęgi, mnożenie i dzielenie, dodawanie i odejmowanie, od lewej do prawej (na równym poziomie); sześć umiejętności, naturalne wyniki pośrednie, zapis kolejnych przekształceń, wycofanie wsparcia. Dzielenie z resztą zaakceptowane po dopisaniu znaczenia r. i odstępu grafiki.

2026-12-05: kolejność działań: jawnie wyjaśnić pierwszeństwo także wewnątrz nawiasów; od lewej wyłącznie równorzędne działania. Mnożenie w generatorze ograniczone do tabliczki 10×10, aby ćwiczyć kolejność, nie trudne rachunki.

2026-12-05: zaakceptowano pięć umiejętności analizy zadań tekstowych, ręczna baza zamiast generatora, dane i szukane, zbędne i brakujące informacje, plan, pełne rozwiązanie w zeszycie. Pierwsza wersja do testów.

2026-12-05: zaakceptowano jednolitą numerowaną listę tematów we wszystkich działach; zadania tekstowe: ciągły tekst, stopniowe zaznaczanie, różne kolory danych i szukanych, pytania na końcu, otwarte odpowiedzi o brakujących danych, zapis danych i szukanych przed działaniami. Odpowiedzi opisowe do samokontroli.

2026-12-05: brakujące dane tylko jako informacja z przykładem, bez treningu; w planowaniu i pełnym rozwiązaniu zaznaczanie danych i pytania z automatycznym wypisaniem, bez przepisywania.

2026-12-05: planowanie z wyjaśnieniem celu każdego działania i pierwszą grafiką; pełne rozwiązanie bez podpowiedzi planu; uczeń wpisuje działanie i osobno wynik; skrócone dane i szukane.

2026-12-05: połączono planowanie i pełne rozwiązanie w jedną umiejętność; po poprawnych obliczeniach automatycznie wyświetlić odpowiedź pełnym zdaniem, bez pola opisowego.

2026-12-05: pozostawić małą bazę zadań tekstowych, wycofać wskazówki po pierwszym ćwiczeniu; osobny zbiór zadań w przyszłości.

2026-12-05: 0.24.0 – trening mieszany działu 2, 15 etapów, istniejące generatory i dwa zadania do zeszytu, bez rozbudowy bazy tekstowej.
