# User Behavior Data — Front-End Assignment

A React front-end application for exploring the **Mobile Device Usage and
User Behavior** dataset (700 users). You can run a keyword search against a
chosen field of the dataset, see summary metrics (average and median) for
the matching records, and browse the full results in a table.

## Features

- **Home page** (`/`) explaining the dataset and its fields.
- **Search page** (`/search`) with:
  - A search menu: choose a filter type (**Gender**, **Operating System**,
    **Device Model**, or **User Behavior Class**), type a keyword, and
    click **Search**. Searching with an empty keyword returns all 700
    records.
  - A status message: `Loading...` while a search runs,
    `Displaying N Records` when records are found, or
    `No Records To Display` when nothing matches.
  - Four metric cards showing the **average and median** App Usage Time
    (Minutes), Screen On Time (Hours), Number of Apps Installed (Apps),
    and Age (Years) for the current search results, formatted in en-US
    style.
  - A results table with a column for every property in the dataset.
  - A red error message if the results cannot be retrieved.
- Sticky navigation bar with links to both pages; search results are kept
  when navigating between pages.
- All styling is done with **Bootstrap 5** classes — no custom CSS files.

## Tech Stack

- React 18 + Vite
- React Router DOM (client-side routing between Home and Search)
- Bootstrap 5 (bundled via the `bootstrap` npm package, imported in `src/main.jsx`)
- Express backend API serving the dataset

## Project Structure

```
frontend-assignment-app/
  api/                  Backend API program
    files/
      user-behavior-data.json   The 700-record dataset
    server.js           Express server: GET /api/data/search
    package.json
  assignment-app/       React front end (Vite)
    index.html          HTML entry point
    vite.config.js      Dev-server proxy: /api -> http://localhost:3000
    src/
      main.jsx          App entry point (BrowserRouter)
      App.jsx           Routes + search state (kept above the routes)
      components/
        Navbar.jsx        Sticky navigation bar
        SearchMenu.jsx    Filter type dropdown, keyword input, Search button
        MetricsCards.jsx  Average/median metric cards
        ResultsTable.jsx  Search results table
      pages/
        HomePage.jsx      Dataset information page
        SearchPage.jsx    Search menu, metrics, and results
      utils/
        metrics.js        Average/median calculations and number formatting
```

## How to Run

You need **two terminals** — one for the API and one for the front end.

**Terminal 1 — start the API:**

```bash
cd api
npm install
npm run api
```

The API runs at `http://localhost:3000`. The only route is
`GET /api/data/search`, with optional query parameters `filterType`
(`gender`, `operatingSystem`, `model`, or `behaviorclass`) and `keyword`.

**Terminal 2 — start the front end:**

```bash
cd assignment-app
npm install
npm run dev
```

Then open `http://localhost:5173` in your browser. Requests to `/api` are
automatically proxied to the backend by Vite.

To create a production build of the front end:

```bash
cd assignment-app
npm run build
```

## Dataset

Sourced from the Kaggle dataset
[Mobile Device Usage and User Behavior](https://www.kaggle.com/datasets/valakhorasani/mobile-device-usage-and-user-behavior-dataset).
Each of the 700 records contains: User ID, Device Model, Operating System,
App Usage Time (min/day), Screen On Time (hours/day), Battery Drain
(mAh/day), Number of Apps Installed, Data Usage (MB/day), Age, Gender, and
User Behavior Class (1–5, light to extreme usage).
