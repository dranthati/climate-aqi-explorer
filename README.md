# Atmosphere — Climate & Air Quality Explorer

A clean, responsive React + Bootstrap static website for browsing and comparing sample climate and air-quality indicators across international cities.

## Features

- Browse sample cities across global regions.
- Search by city, country, or region.
- Filter by region and sort alphabetically or by AQI.
- Compare up to three locations side by side.
- View sample AQI categories, temperature, humidity, wind, and a seven-point trend graphic.
- Responsive layout for desktop, tablet, and mobile.

## Important data note

This project uses an **illustrative sample dataset** in `src/data/locations.js`. The numbers are not live measurements, forecasts, or official environmental advice. For a production deployment, connect a trusted weather and air-quality provider, show source attribution and observation timestamps, and make the AQI scale explicit for each provider/country.

## Run locally

Requirements: Node.js 20 or later and npm.

```bash
npm install
npm test
npm run dev
```

Open the local URL printed by Vite.

Create a production build:

```bash
npm run build
npm run preview
```

## GitHub Actions: test, build, deploy

Workflow file: `.github/workflows/ci-cd.yml`

The workflow:
1. Runs on pushes to `main`, pull requests targeting `main`, and manual dispatch.
2. Installs Node dependencies.
3. Runs Vitest unit tests.
4. Builds the static website into `dist/`.
5. On pushes to `main`, publishes the build artifact to GitHub Pages.

### Enable GitHub Pages

1. Push this project to a GitHub repository.
2. Open **Settings → Pages**.
3. Under **Build and deployment → Source**, choose **GitHub Actions**.
4. Make sure the default branch is named `main`, or update the workflow branch filters.
5. Push a commit to `main`. Open the **Actions** tab and follow the deployment job.
6. After deployment, the site URL is shown in the `github-pages` environment.

The Vite config uses `base: "./"` so assets resolve correctly when hosted under a GitHub Pages project path.

## Project structure

```text
climate-aqi-explorer/
├── .github/
│   └── workflows/
│       └── ci-cd.yml
├── src/
│   ├── data/
│   │   └── locations.js
│   ├── App.jsx
│   ├── App.css
│   ├── main.jsx
│   ├── utils.js
│   ├── utils.test.js
│   └── testSetup.js
├── index.html
├── package.json
└── vite.config.js
```
