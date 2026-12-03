# Azure Cloud Sandbox & Deployment Pipeline

[![Azure Static Web Apps CI/CD](https://github.com/Open-Source-Ciso/my-public-test-site/actions/workflows/azure-static-web-apps.yml/badge.svg)](https://github.com/Open-Source-Ciso/my-public-test-site/actions/workflows/azure-static-web-apps.yml)
[![Vite](https://img.shields.io/badge/Vite-8.x-646CFF?logo=vite&logoColor=white)](https://vite.dev)
[![React](https://img.shields.io/badge/React-19.x-61DAFB?logo=react&logoColor=black)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-7.x-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Azure SWA](https://img.shields.io/badge/Azure-Static%20Web%20Apps-0078D4?logo=microsoftazure&logoColor=white)](https://learn.microsoft.com/azure/static-web-apps/)

A hands-on cloud architecture and learning project designed in **Cursor**, versioned in **GitHub**, and automatically hosted on **Microsoft Azure** using **Azure Static Web Apps (SWA)** and **GitHub Actions**.

This repository serves as both a functional, interactive testbed and a blueprint for exploring how modern cloud deployment pipelines work, before progressively adding more complex Azure cloud elements (serverless APIs, databases, authentication, and security monitoring).

---

## Architecture Overview

```
 ┌────────────────┐       ┌─────────────────┐       ┌──────────────────────┐       ┌────────────────────────┐
 │   Cursor IDE   │ ────> │  GitHub Repo    │ ────> │ GitHub Actions CI/CD │ ────> │ Azure Static Web Apps  │
 │  (Local Dev)   │  git  │  (main / PRs)   │ push  │ (Build, Test, Deploy)│       │ (Global Edge Anycast)  │
 └────────────────┘ push  └─────────────────┘       └──────────────────────┘       └───────────┬────────────┘
                                                                                               │
                                                             ┌─────────────────────────────────┴─────────────────────────────────┐
                                                             │                                                                   │
                                                ┌────────────▼────────────┐                                         ┌────────────▼────────────┐
                                                │   Static Web Frontend   │                                         │   Serverless Function   │
                                                │ (Vite + React 19 SPA)   │                                         │   (Azure Functions v4)  │
                                                │         /dist           │                                         │        /api/status      │
                                                └─────────────────────────┘                                         └─────────────────────────┘
```

### Key Highlights

- **Automated CI/CD**: Every push to `main` deploys to production on Microsoft's global edge network.
- **Pull Request Preview Environments**: Every PR automatically provisions an isolated staging environment with a unique URL, which tears down automatically when the PR is merged or closed.
- **Serverless API Support**: Includes a ready-to-use `/api/status` Azure Functions v4 endpoint.
- **Zero-CORS Same-Origin Routing**: Azure Static Web Apps proxies `/api/*` to the serverless function app seamlessly.
- **Security-First Architecture**: Pre-configured with `staticwebapp.config.json` enforcing Content-Security-Policy (CSP), Strict-Transport-Security (HSTS), X-Frame-Options (DENY), and X-Content-Type-Options (nosniff).

---

## Repository Structure

```
├── .github/
│   └── workflows/
│       └── azure-static-web-apps.yml   # GitHub Actions automated build & deployment workflow
├── api/                                # Serverless backend (Azure Functions v4)
│   ├── host.json                       # Functions runtime configuration
│   ├── package.json                    # API dependencies
│   └── status/                         # /api/status HTTP Trigger endpoint
│       ├── function.json               # Function trigger and binding config
│       └── index.js                    # Serverless handler function
├── public/
│   └── favicon.svg                     # Cloud sandbox vector icon
├── src/                                # Frontend application (Vite + React 19 + TypeScript)
│   ├── App.tsx                         # Main interactive application & learning lab
│   ├── index.css                       # Modern responsive CSS design system
│   └── main.tsx                        # Application mount entrypoint
├── index.html                          # HTML shell with Google Fonts & metadata
├── staticwebapp.config.json            # Azure SWA routing, fallback, and security headers
├── package.json                        # Frontend dependencies & npm scripts
├── tsconfig.json                       # TypeScript compiler configuration
└── vite.config.ts                      # Vite build configuration
```

---

## Step-by-Step Azure Deployment Guide

Follow these steps to deploy this repository to Azure in under 5 minutes:

### Step 1: Create the Azure Static Web App Resource

1. Sign in to the [Azure Portal](https://portal.azure.com).
2. In the search bar at the top, type **Static Web Apps** and select it.
3. Click **+ Create** (or **Create static web app**).
4. Fill in the **Basics** tab:
   - **Subscription**: Select your active Azure subscription.
   - **Resource Group**: Select an existing resource group or click *Create new* (e.g., `rg-cloud-learning`).
   - **Name**: Choose a name for your app (e.g., `azure-cloud-sandbox`).
   - **Plan type**: Select **Free** (includes free SSL, custom domains, 100 GB bandwidth, and staging environments).
   - **Region**: Select the region closest to you (e.g., `East US 2` or `West Europe`).

### Step 2: Connect GitHub & Configure Build Details

1. Under **Deployment details**:
   - **Source**: Select **GitHub**.
   - Click **Sign in with GitHub** and authorize Azure.
   - **Organization**: Select `Open-Source-Ciso`.
   - **Repository**: Select `my-public-test-site`.
   - **Branch**: Select `main`.
2. Under **Build Details**:
   - **Build Presets**: Select **Custom**.
   - **App location**: `/`
   - **Api location**: `api`
   - **Output location**: `dist`
3. Click **Review + Create**, then click **Create**.

### Step 3: Deployment Pipeline Activation

Once Azure finishes creating the resource:
1. Azure automatically commits the deployment secret (`AZURE_STATIC_WEB_APPS_API_TOKEN`) into your GitHub repository settings under **Settings > Secrets and variables > Actions**.
2. Go to the **Actions** tab in this GitHub repository: you will see the **Azure Static Web Apps CI/CD** workflow running!
3. When the workflow completes (usually ~1–2 minutes), your site is live!
4. The workflow run logs and Azure Portal will display your live URL (e.g., `https://wonderful-island-0a1b2c3d.azurestaticapps.net`).

---

## Testing PR Preview Environments

One of the most powerful features of Azure Static Web Apps is automatic **Staging Environments**:

1. Create a new branch:
   ```bash
   git checkout -b feature/test-update
   ```
2. Make a visual edit in `src/App.tsx`, then commit and push:
   ```bash
   git add .
   git commit -m "feat: test preview environment"
   git push -u origin feature/test-update
   ```
3. Open a **Pull Request** targeting `main` on GitHub.
4. The GitHub Actions workflow will run automatically.
5. A GitHub Actions bot will post a comment on your PR with a unique **Staging URL** (e.g., `https://wonderful-island-0a1b2c3d-1.azurestaticapps.net`).
6. When the PR is merged or closed, the staging environment is automatically deleted!

---

## Local Development

### 1. Run the Frontend Locally

```bash
# Install dependencies
npm install

# Start Vite local development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### 2. Emulate the Full Azure SWA Stack (Frontend + API)

To test the frontend and Azure Functions serverless API together locally with authentication and proxying:

```bash
# Install Azure Static Web Apps CLI
npm install -g @azure/static-web-apps-cli

# Start the SWA emulator proxying Vite and the API
swa start http://localhost:5173 --api-location api --run "npm run dev"
```

The SWA CLI will start on [http://localhost:4280](http://localhost:4280), proxying requests to `/api/*` and simulating the Azure environment.

---

## Azure Architecture Evolution Roadmap

As you continue this learning project, here is the recommended path for expanding into more complex Azure cloud elements:

| Stage | Azure Element | Description | Status in this Repo |
|---|---|---|---|
| **Phase 1** | **Azure Static Web Apps** | Global CDN hosting, custom domains, free SSL, GitHub Actions CI/CD | **Implemented** |
| **Phase 2** | **Azure Functions** | Serverless API backend (`/api`), zero-CORS same-origin proxy | **Scaffolded (`/api/status`)** |
| **Phase 3** | **Azure Cosmos DB** | Serverless NoSQL data store for dynamic app state | *Next Step* |
| **Phase 4** | **Microsoft Entra ID** | Built-in authentication (`/.auth/login/aad`), RBAC routes | *Next Step* |
| **Phase 5** | **Application Insights** | Real-time observability, security auditing, and telemetry | *Next Step* |

---

## Useful Resources

- [Azure Static Web Apps Documentation](https://learn.microsoft.com/azure/static-web-apps/)
- [Azure Static Web Apps CLI Documentation](https://azure.github.io/static-web-apps-cli/)
- [GitHub Actions Documentation](https://docs.github.com/en/actions)
- [Vite Documentation](https://vite.dev/guide/)
