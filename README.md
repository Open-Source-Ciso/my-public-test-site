# The Celtic Way | Celtic FC Fan Hub

[![Azure Static Web Apps CI/CD](https://github.com/Open-Source-Ciso/my-public-test-site/actions/workflows/azure-static-web-apps.yml/badge.svg)](https://github.com/Open-Source-Ciso/my-public-test-site/actions/workflows/azure-static-web-apps.yml)
[![Vite](https://img.shields.io/badge/Vite-8.x-646CFF?logo=vite&logoColor=white)](https://vite.dev)
[![React](https://img.shields.io/badge/React-19.x-61DAFB?logo=react&logoColor=black)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-7.x-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Azure SWA](https://img.shields.io/badge/Azure-Static%20Web%20Apps-0078D4?logo=microsoftazure&logoColor=white)](https://learn.microsoft.com/azure/static-web-apps/)

> *"A Club Like No Other — Founded in 1887 by Brother Walfrid in Glasgow's East End."*

Welcome to **The Celtic Way**, a modern digital fan hub and matchday centre celebrating Glasgow Celtic Football Club. Built in **Cursor**, managed via **GitHub**, and continuously deployed to **Microsoft Azure Static Web Apps** through **GitHub Actions**.

This project proves and exercises automated CI/CD workflows by transforming from an initial cloud sandbox into a rich, interactive Celtic FC community platform.

---

## Fan Hub Features

### 1. Matchday Centre & Form Guide
- **Upcoming Fixture Tracking**: Live fixture details for clashes at Celtic Park ("Paradise") with opponent, competition, and kick-off times.
- **Form Guide**: Real-time tracking of recent domestic and European performances with goalscorers.
- **Interactive Fan Poll**: Vote for Player of the Month with live percentage breakdowns.

### 2. First Team Squad Explorer
- Comprehensive 2024/2025 first team squad database managed by Brendan Rodgers.
- Filter by position: Goalkeepers, Defenders, Midfielders, and Forwards.
- Player cards displaying jersey numbers, nationality flags, appearances, goals, and key tactical highlights.

### 3. Trophy Room & Lisbon Lions 1967
- **The Lisbon Lions (1967)**: Commemorating the legendary side who defeated Inter Milan 2-1 on May 25, 1967, becoming the first British club to lift the European Cup. All 11 players were born within 30 miles of Celtic Park.
- **54 Scottish League Championships**: Including Nine-In-A-Row streaks (1965–1974 & 2011–2020).
- **42 Scottish Cups**: All-time national record holders.
- **21 Scottish League Cups**.
- **The Quadruple Treble**: 12 consecutive domestic trophies won between 2016 and 2020.

### 4. Songs & Anthems of Paradise
- Dedicated terrace anthems with full lyrics:
  - *You'll Never Walk Alone*
  - *The Celtic Song (Hail! Hail! The Celts are here)*
  - *In the Heat of Lisbon*
  - *The Willie Maley Song*

### 5. Serverless Matchday API (`/api/status`)
- Powered by **Azure Functions v4 (Node.js 22 LTS)**.
- Proxied automatically through Azure Static Web Apps with zero-CORS requirements.
- Returns live matchday telemetry, stadium status, and fixture metadata.

---

## Technical Architecture & CI/CD Pipeline

```
 ┌──────────────────────┐       ┌─────────────────┐       ┌────────────────────────┐       ┌───────────────────────────┐
 │      Cursor IDE      │ ────> │  GitHub Repo    │ ────> │ GitHub Actions CI/CD   │ ────> │ Azure Static Web Apps     │
 │ (Edit Celtic Fan Hub)│  git  │  (main / PRs)   │ push  │ (Lint, Build, Deploy)  │       │ (Global Anycast Edge CDN) │
 └──────────────────────┘ push  └─────────────────┘       └────────────────────────┘       └─────────────┬─────────────┘
                                                                                                         │
                                                               ┌─────────────────────────────────────────┴─────────────────────────────────────────┐
                                                               │                                                                                   │
                                                  ┌────────────▼────────────┐                                                         ┌────────────▼────────────┐
                                                  │   Fan Hub Frontend SPA  │                                                         │   Serverless Function   │
                                                  │ (Vite + React 19 + TS)  │                                                         │  (Azure Functions v4)   │
                                                  │         /dist           │                                                         │       /api/status       │
                                                  └─────────────────────────┘                                                         └─────────────────────────┘
```

### Continuous Deployment Workflow

Every push to the repository triggers the `.github/workflows/azure-static-web-apps.yml` pipeline:
1. **Quality Checks**: Executes `npm ci`, `npm run lint` (Oxlint), and `npm run build` (TypeScript compilation + Vite bundler).
2. **Artifact Packaging**: Bundles the static application into `dist/` and prepares the serverless backend in `api/`.
3. **Deployment**: Uses `Azure/static-web-apps-deploy@v1` to publish updates to Microsoft Azure.
4. **Staging Slots**: Pull requests automatically receive their own isolated preview environment URLs!

---

## Repository Structure

```
├── .github/
│   └── workflows/
│       └── azure-static-web-apps.yml   # Automated GitHub Actions deployment workflow
├── api/                                # Serverless backend (Azure Functions v4)
│   ├── host.json                       # Functions runtime settings
│   ├── package.json                    # API dependencies
│   └── status/                         # /api/status HTTP endpoint
│       ├── function.json               # Trigger binding configuration
│       └── index.js                    # Serverless matchday handler
├── public/
│   └── favicon.svg                     # Celtic 4-leaf clover vector icon
├── src/                                # Frontend application (Vite + React 19 + TypeScript)
│   ├── App.tsx                         # Celtic FC Fan Hub main application
│   ├── index.css                       # Celtic Green, White & Gold design system
│   └── main.tsx                        # Application mount entrypoint
├── index.html                          # HTML shell with Google Fonts & metadata
├── staticwebapp.config.json            # Azure SWA routing & CSP security headers
├── package.json                        # Project dependencies & scripts
├── tsconfig.json                       # TypeScript configuration
└── vite.config.ts                      # Vite build configuration
```

---

## Local Development

```bash
# 1. Install dependencies
npm install

# 2. Start Vite development server
npm run dev

# 3. Test production build
npm run lint
npm run build

# 4. Optional: Run full Azure SWA emulator (Frontend + Azure Functions API)
npm install -g @azure/static-web-apps-cli
swa start http://localhost:5173 --api-location api --run "npm run dev"
```

---

## Azure Static Web Apps Deployment Setup

1. Create a **Static Web App** in the [Azure Portal](https://portal.azure.com) on the **Free** tier.
2. Link your GitHub account and select repository `Open-Source-Ciso/my-public-test-site` and branch `main`.
3. Build preset configurations:
   - **App location**: `/`
   - **Api location**: `api`
   - **Output location**: `dist`
4. Azure automatically generates the `AZURE_STATIC_WEB_APPS_API_TOKEN` secret in GitHub.
5. All future git pushes will build and deploy automatically to your live Azure domain!

---

## Honours & Pedigree

| Honour | Total | Notable Years |
|---|---|---|
| **European Cup (Champions League)** | **1** | **1967 (Lisbon Lions)** |
| **Scottish League Championship** | **54** | 1893 to 2024 (9-in-a-row: 1966–1974, 2012–2020) |
| **Scottish Cup** | **42** | Record Holders (1892 to 2024) |
| **Scottish League Cup** | **21** | 1957 (7-1 vs Rangers) to 2023 |
| **Quadruple Treble** | **4** | 2016-17, 2017-18, 2018-19, 2019-20 (Historic World First) |

---

*Hail Hail! Mon the Hoops!*
