# Podstawa programowa
Status: roboczy plan, nie zakończony audyt prawny ani programowy.
Źródło do ponownej weryfikacji: https://dziennikustaw.gov.pl/D2026000037801.pdf oraz późniejsze nowelizacje. Wymagania IV–VI rozdzielamy dydaktycznie, nie przypisujemy MEN autorskiego podziału na klasy.
Proponowane działy klasy 4: liczby naturalne; działania na liczbach naturalnych; działania pisemne; matematyka w życiu codziennym; geometria płaska; podzielność; ułamki zwykłe; ułamki dziesiętne; pola figur płaskich; bryły.
Przed implementacją: sprawdź aktualny akt i okres obowiązywania, sporządź pełny spis tematów i mapę identyfikatorów wymagań, odróżnij obowiązkowe od uzupełniających; kontroluj pokrycie IV–VI i doświadczenia edukacyjne. Kolejność zbliżona materiałowo do GWO, bez kopiowania układu autorskiego, treści, zadań i ilustracji. Dotychczasowe 109 tematów to propozycja, nie zatwierdzona kompletna mapa.

Projektuj moduły według konkretnych umiejętności klasy 4; łącz powiązane mikrotematy w etapy, bez sztucznego mnożenia tematów. Nie ograniczaj czasu nauki do jednostki lekcyjnej. Do każdego działu przewiduj autentyczne zastosowania, gdy istnieją.

## Porównanie z GWO 2026/2027 (robocze)
Źródła: https://gwo.pl/matematyka4/ ; https://gwo.pl/przedmioty/matematyka/podstawy-programy-rozklady/ ; https://podreczniki.men.gov.pl/podreczniki/4535/show (168/1/2026). Porównano publiczny układ i opis zmian, nie cały podręcznik. Propozycje: wyraźnie uwzględnić porównania różnicowe i ilorazowe, mnożenie/dzielenie przez potęgi 10, analizę zadań tekstowych, równoważne zapisy dziesiętne; dodać objętość prostopadłościanu; ułamek jako wynik dzielenia i przeliczenia jednostek pola przesunąć do klasy 5; rozważyć przesunięcie podzielności (poza parzystością) i symetrii. Nie kopiować struktury GWO. Nadal potrzebna pełna mapa aktualnej podstawy.

2026-12-03: właściciel zaakceptował proponowane korekty po porównaniu z GWO oraz kierunek różnicowania trudności. Szczegółowe zakresy liczbowe i zadania ustalane iteracyjnie dla każdego modułu. Rozpocząć od działań pisemnych. Pełna mapa wymagań pozostaje do wykonania.

## 2026-12-04 — korekta zakresu działań pisemnych
Według korekty nauczyciela w klasie 4 nie udostępniać dzielenia przez dzielnik dwucyfrowy ani dzielenia z usuwaniem końcowych zer; zachować te funkcje w planie klasy 5 i uwzględnić w architekturze wspólnego silnika. Mnożenie z końcowymi zerami pozostaje w klasie 4 (interpretacja korekty dotyczącej dzielenia, do potwierdzenia w razie wątpliwości). Pozostałe przypadki testowe z ustaleń klasy 4 pozostają aktualne. To roboczy zakres dydaktyczny nauczyciela, nie zakończony audyt podstawy programowej. Konkretne zakresy liczb ustalić podczas testów.

## Przegląd 0.6.0
Dz.U. 2026 poz. 378, s. 236, 247, 250: cele IV–VI obejmują obliczenia, analizę błędów i zastosowania; tradycyjne algorytmy nie są jedyną wymaganą metodą. Cztery lekcje wspierają te cele, lecz nie zastępują samodzielnych problemów i doświadczeń grupowych. Pełna mapa punktów szczegółowych i kontrola nowelizacji pozostają otwarte.

## Audyt 0.13.0, 2026-12-04
Zweryfikowano Dz.U. 2026 poz. 378, zał. 2, matematyka IV–VI, dział 1 pkt 1–2 (s. 237): system dziesiątkowy, porównanie i oś pokryte; zaokrąglanie brak, do dodania po uzgodnieniu. Rzymskie wymagane 1–3000; zakres projektu 1–3999 zachowany. Nowelizacja poz. 958 potwierdza rozpoczęcie w IV w 2026/27. Pkt 3–8 i 9–16 pozostają do mapowania w kolejnych modułach. Źródła https://eli.gov.pl/api/acts/DU/2026/378/text/O/D20260378.pdf i https://eli.gov.pl/api/acts/DU/2026/958/text/O/D20260958.pdf.

0.14.0: dodano brakujące zaokrąglanie liczb naturalnych; kontrola wykonania i testy CI pozostają do potwierdzenia.
