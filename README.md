# CourtIQ

CourtIQ to aplikacja internetowa służąca do przeglądania statystyk zawodników NBA, śledzenia wyników meczów oraz porównywania osiągnięć koszykarzy. Projekt został stworzony z wykorzystaniem React i JavaScript.

## Funkcjonalności

### Dashboard
- Wyświetlanie aktualnych wyników meczów NBA.
- Podgląd nadchodzących spotkań.
- Prezentacja liderów ligi w kategoriach PPG, RPG i APG.
- Wyróżnieni zawodnicy i ulubieni gracze.
- Podgląd ostatnich porównań.

### Players
- Lista zawodników NBA.
- Wyszukiwanie zawodników.
- Filtrowanie według drużyny.
- Sortowanie zawodników.
- Dodawanie i usuwanie zawodników z ulubionych.
- Szczegółowe profile zawodników.

### Player Details
- Podstawowe informacje o zawodniku.
- Statystyki sezonowe: PPG, RPG, APG, FG%, 3P%, FT%, SPG i BPG.
- Wykresy prezentujące statystyki.
- Historia występów zawodnika (Game Log).

### Compare
- Wybór dwóch zawodników NBA.
- Porównywanie ich statystyk.
- Wizualizacja różnic na wykresie.
- Zapisywanie porównań w bazie danych Supabase.
- Przeglądanie historii zapisanych porównań.
- Ponowne otwieranie wcześniejszych porównań.

### Favorites
- Lista ulubionych zawodników.
- Możliwość dodawania i usuwania zawodników.
- Zapisywanie ulubionych w localStorage, dzięki czemu pozostają dostępne po ponownym uruchomieniu aplikacji.

## Technologie

- React – budowa interfejsu użytkownika.
- JavaScript (ES6+) – logika aplikacji.
- Vite – środowisko developerskie i budowanie projektu.
- Tailwind CSS 4 – stylowanie interfejsu.
- React Router – nawigacja między podstronami.
- TanStack Query – pobieranie i zarządzanie danymi z API.
- Zustand – zarządzanie stanem ulubionych zawodników.
- Recharts – wizualizacja statystyk na wykresach.
- Lucide React – ikony.
- Supabase – przechowywanie historii porównań.
- ESPN API – pobieranie danych NBA.

## Struktura projektu

```text
courtiq/
│
├── public/
│   └── images/
│
├── src/
│   │
│   ├── components/
│   │   ├── charts/
│   │   │   ├── ComparisonChart.jsx
│   │   │   ├── PointsChart.jsx
│   │   │   └── StatsChart.jsx
│   │   │
│   │   ├── common/
│   │   │   ├── ErrorMessage.jsx
│   │   │   └── Loading.jsx
│   │   │
│   │   └── layout/
│   │       ├── MainLayout.jsx
│   │       ├── Navbar.jsx
│   │       └── Sidebar.jsx
│   │
│   ├── features/
│   │   ├── compare/
│   │   │   ├── components/
│   │   │   │   ├── ComparisonHistory.jsx
│   │   │   │   ├── ComparisonResults.jsx
│   │   │   │   └── PlayerSelector.jsx
│   │   │   │
│   │   │   └── Compare.jsx
│   │   │
│   │   ├── dashboard/
│   │   │   ├── components/
│   │   │   │   ├── Leaders.jsx
│   │   │   │   ├── Scoreboard.jsx
│   │   │   │   └── UpcomingGames.jsx
│   │   │   │
│   │   │   └── Dashboard.jsx
│   │   │
│   │   ├── favorites/
│   │   │   ├── components/
│   │   │   │   └── FavoriteCard.jsx
│   │   │   │
│   │   │   └── Favorites.jsx
│   │   │
│   │   └── players/
│   │       ├── components/
│   │       │   ├── PlayerCard.jsx
│   │       │   ├── PlayerGameLog.jsx
│   │       │   └── PlayerGrid.jsx
│   │       │
│   │       ├── PlayerDetails.jsx
│   │       └── Players.jsx
│   │
│   ├── hooks/
│   │   ├── useFavorites.js
│   │   ├── useGames.js
│   │   ├── usePlayer.js
│   │   └── usePlayers.js
│   │
│   ├── services/
│   │   ├── api/
│   │   │   └── espnApi.js
│   │   │
│   │   ├── mappers/
│   │   │   └── playerMapper.js
│   │   │
│   │   └── supabase.js
│   │
│   ├── store/
│   │   └── playerStore.js
│   │
│   ├── utils/
│   │   └── constants.js
│   │
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
│
├── .env.example
├── .gitignore
├── index.html
├── package.json
├── README.md
├── supabase.sql
└── vite.config.js
```

## Instalacja i uruchomienie

### Wymagania
- Node.js
- npm
- Konto Supabase

### 1. Sklonowanie repozytorium

```bash
git clone https://github.com/USERNAME/CourtIQ.git
cd CourtIQ
```

### 2. Instalacja zależności

```bash
npm install
```

### 3. Konfiguracja zmiennych środowiskowych

Utwórz plik `.env` w głównym katalogu projektu na podstawie `.env.example`.

Uzupełnij wymagane dane dostępowe do Supabase:

```env
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

Nie udostępniaj pliku `.env` ani nie umieszczaj go w repozytorium GitHub.

### 4. Konfiguracja bazy danych Supabase

1. Utwórz nowy projekt w Supabase.
2. Otwórz SQL Editor.
3. Skopiuj zawartość pliku `supabase.sql`.
4. Uruchom zapytanie, aby utworzyć tabelę potrzebną do przechowywania porównań zawodników.

### 5. Uruchomienie aplikacji

```bash
npm run dev
```

Aplikacja będzie dostępna pod adresem wyświetlonym w terminalu, domyślnie:

```text
http://localhost:5173
```

## Dostępne skrypty

- `npm run dev` – uruchamia serwer developerski.
- `npm run build` – tworzy produkcyjną wersję aplikacji w katalogu `dist`.
- `npm run preview` – uruchamia lokalny podgląd wersji produkcyjnej.
- `npm run lint` – sprawdza kod pod kątem problemów i błędów.

## Źródła danych

CourtIQ wykorzystuje publicznie dostępne endpointy ESPN API do pobierania informacji o NBA, w tym wyników meczów, zawodników, statystyk i historii występów.

API ESPN jest nieoficjalnym źródłem danych i może ulegać zmianom. Dostępność poszczególnych endpointów nie jest gwarantowana.

Historia porównań jest przechowywana w bazie danych Supabase, natomiast ulubieni zawodnicy zapisywani są lokalnie w przeglądarce użytkownika.

## Informacje o projekcie

CourtIQ jest projektem edukacyjnym stworzonym w celu rozwijania umiejętności w zakresie tworzenia aplikacji internetowych, pracy z API, zarządzania stanem, bazami danych oraz wizualizacji danych.
