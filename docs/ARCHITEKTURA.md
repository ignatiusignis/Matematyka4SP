# Architektura
Zatwierdzony kierunek: jedna aplikacja klasy 4, wspólny rozszerzalny silnik dla klas 4–8 matematyki i 7–8 fizyki. Moduły lekcji niezależne od silnika; nie monolityczny index.html.
Wymagane docelowo: nawigacja, kroki nauki, generatory, walidacja odpowiedzi (równoważność matematyczna), ułamki, potęgi, pierwiastki, algebra, jednostki; grafika 2D, wykresy, 3D z obrotem i składaniem/rozkładaniem siatek, symulacje fizyczne z parametrami i pomiarami; dostępność, dotyk, klawiatura, druk/PDF i offline.
Propozycje techniczne do zatwierdzenia po prototypie: TypeScript, SVG/Canvas, Three.js, KaTeX, ładowanie ciężkich modułów na żądanie. Testy na PC, telefonie, iPadzie i starszym sprzęcie. Brak decyzji o frameworku i backendzie.
Istniejące logowanie strony: integracja później, po audycie bezpieczeństwa i prywatności. Nie zapisuj sekretów ani danych uczniów w repozytorium publicznym.

2026-12-03: zaakceptowano React, TypeScript, Vite, CSS, KaTeX, SVG/Canvas, Three.js docelowo, Vitest. Prototyp: typowane bloki treści, renderer, niezależna logika matematyczna, kurs w src/courses. Rozszerzać komponenty iteracyjnie.
