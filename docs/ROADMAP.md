# Roadmap
0. Dokumentacja i uzgodnienia.
1. Aktualna podstawa i mapa tematów.
2. Architektura silnika i prototyp.
3. Interfejs i dostępność.
4. Pierwsza kompletna lekcja; testy.
5. Pilotaż, pierwszy dział, iteracje.
6. Pozostałe działy, testy, wersja 1.0.0.
7. Kolejne klasy, fizyka, 3D, offline/PDF.
## Funkcje przyszłościowe (nie implementować teraz)
Materiały bez logowania; opcjonalne konto korzystające docelowo z istniejącego logowania. Powtórki rozłożone w czasie: dyskretny dzwonek na ekranie startowym, bez popupów, push, e-maili i presji. Proste prywatne statystyki aktywności, regularności i wyników; czas nie jest miarą wiedzy. Klasy i nauczyciele, statystyki klas, zadawanie automatycznie sprawdzanych prac domowych, kartkówki na iPadach; sprawdziany papierowe. Przed wdrożeniem: uprawnienia, minimalizacja i retencja danych, bezpieczeństwo, dostępność, zasady szkoły, ocena ryzyka dla dzieci. Bez publicznych rankingów. Powiązać powtórki z pilotażem, zachowując niezależne pomiary.

Zatwierdzone funkcje przekrojowe: dobrowolna diagnoza podstaw klas 1–3, wyzwania matematyczne, powtórki mieszane.

## Aktualizacja kolejności prac — 2026-12-03
Rozwój iteracyjny równolegle z nauczaniem klasy 4. Po ustaleniu architektury i minimalnego silnika rozpocząć od działań pisemnych (nie od pierwszego działu w menu). Przejrzeć istniejącą aplikację, ustalić zakres bieżącego modułu, dostosować, testować i dokumentować obserwacje. Szczegółowe zakresy kolejnych modułów ustalać przed ich implementacją. Nie blokować prototypu oczekiwaniem na komplet szczegółowych specyfikacji, ale zweryfikować wymagania podstawy dla wdrażanego modułu i pełne pokrycie przed wydaniem kursu.

2026-12-04: rozpoczęto etap 0.2.0 A — prototyp wspólnych kratek. Następnie korekta układów i walidacji, przegląd starej aplikacji, przesuwanie zer, lekcje i zadania do zeszytu, testy urządzeń.

Etap B rozpoczęty: klawiatura wspólnego prototypu dodana; następnie migracja Addition, pola pomocnicze niezależne od wyniku, modele pożyczania i dzielenia oraz Skreśl.

Optymalizacja wstępna 0.2.0: podział modułów na żądanie, cache npm, raport rozmiaru. Do wykonania: lockfile, pomiar wydajności i testy urządzeń, dalsze poprawki algorytmów.

0.6.0: pierwszy dział funkcjonalnie rozbudowany o trening mieszany; przed uznaniem za ukończony potwierdzić CI, testy urządzeń, pozostałe odstępstwa i pełną mapę wymagań.

## Na koniec projektu — ePanIgnacy (ODŁOŻONE)
Opcjonalny kontekstowy pomocnik AI, pilotaż na jednym temacie po ukończeniu kursu klasy 4, bez gotowych odpowiedzi i bez pomocy na kartkówkach. Zbadać bezpłatne limity, modele lokalne, polski język, prywatność i warunki dla nieletnich, moderację, poprawność matematyczną, odporność na obchodzenie zasad, serwerowy klucz API i limity kosztów. Bez danych identyfikujących ucznia; aplikacja działa bez AI. Nie wdrażać przed testami i akceptacją właściciela.

- Przyszłość: osobny autorski zbiór zadań do pracy w zeszycie i druku; bez rozbudowy generatora tekstowego kursu.
