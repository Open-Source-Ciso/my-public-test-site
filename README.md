# The Open Source CISO | Securing Your Digital World

[![Azure Static Web Apps CI/CD](https://github.com/Open-Source-Ciso/my-public-test-site/actions/workflows/azure-static-web-apps.yml/badge.svg)](https://github.com/Open-Source-Ciso/my-public-test-site/actions/workflows/azure-static-web-apps.yml)
[![Vite](https://img.shields.io/badge/Vite-8.x-646CFF?logo=vite&logoColor=white)](https://vite.dev)
[![React](https://img.shields.io/badge/React-19.x-61DAFB?logo=react&logoColor=black)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-7.x-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Azure SWA](https://img.shields.io/badge/Azure-Static%20Web%20Apps-0078D4?logo=microsoftazure&logoColor=white)](https://learn.microsoft.com/azure/static-web-apps/)

> *"The Open Source CISO embraces the principles of open source — such as transparency, collaboration, and community involvement — to enhance security practices within an organisation."*

The official modern web platform for **The Open Source CISO** ([www.opensourceciso.com](https://www.opensourceciso.com)), designed in **Cursor**, managed via **GitHub**, and continuously deployed to **Microsoft Azure Static Web Apps** with automated **GitHub Actions CI/CD**.

---

## Azure Static Web Apps Suitability Assessment

### Executive Verdict: Strongly Recommended for Production Migration

The existing website at `www.opensourceciso.com` was originally built using **GoDaddy Website Builder**. Migrating to **Azure Static Web Apps (SWA)** represents a substantial upgrade across all dimensions:

| Dimension | GoDaddy Website Builder (Current) | Azure Static Web Apps (Target) | Why It Matters for a CISO |
|---|---|---|---|
| **Security Posture** | No granular header controls; opaque third-party tracking scripts and cookie banners. | Strict `staticwebapp.config.json` enforcing **CSP**, **HSTS**, **X-Frame-Options: DENY**, and **nosniff**. | Directly reinforces the credibility and security-first authority of an executive CISO brand. |
| **Global Performance** | Shared hosting with single-region origin. | Distributed globally on **Microsoft Anycast Edge CDN** nodes. | Sub-second load times worldwide with high availability and DDoS mitigation. |
| **Hosting Cost** | Recurring monthly/annual hosting subscription. | **$0/month (Free Tier)** includes 100 GB/month bandwidth, custom domains, and free SSL. | Eliminates unnecessary hosting costs while providing enterprise cloud backing. |
| **Custom Domain & SSL** | Domain renewals tied to proprietary registrar tools. | Native custom domain mapping (`www.opensourceciso.com`) with **auto-renewing free SSL**. | Zero SSL expiration risks with automated certificate management. |
| **Workflow & Agility** | Proprietary drag-and-drop editor with no version control. | **GitOps CI/CD**: every push to `main` deploys via GitHub Actions; PRs get isolated preview environments. | Changes are auditable, version-controlled, reviewable, and testable before production release. |
| **Serverless Extensibility** | Requires third-party forms and subscription plugins. | Integrated **Azure Functions v4** backend (`/api/status`, `/api/contact`, `/api/newsletter`) with zero CORS. | Full control over lead capture data, GDPR compliance, and backend integrations. |

---

## Core Advisory Offerings

The Open Source CISO delivers pragmatic, business-aligned cybersecurity advisory across 7 core pillars:

1. **Cybersecurity Strategy**: Assisting in the development of your cybersecurity strategy, aligned with your company goals, industry standards, and executive risk tolerance.
2. **Cyber Risk Management**: Designing a cyber risk management function capable of effectively supporting business operations, establishing quantitative risk frameworks, and prioritizing investments.
3. **Incident Response & Readiness**: Designing incident response plans and associated procedures for efficient handling of security incidents, breach containment, forensics coordination, and tabletop simulations.
4. **Security Operations (SecOps)**: Establishing baseline requirements and architecture for effective continuous security operations, detection engineering, and telemetry integration.
5. **Cybersecurity Awareness and Training**: Designing cyber security awareness programmes that are fit for your organisational culture, empowering staff as a proactive human defense layer.
6. **Vendor and Third-Party Risk Management (TPRM)**: Developing strategy, due-diligence criteria, and automated assessment processes to reduce the systemic impact of third-party supply chain risks.
7. **Reporting and Metrics**: Defining actionable Key Risk Indicators (KRIs) and Key Performance Indicators (KPIs) which add demonstrable business value and empower board-level decision making.

---

## The Open Source CISO Philosophy

- **The Open Source Concept**: Collaborative approach to software development emphasizing transparency, community participation, and freedom of inspection.
- **The Role of the CISO**: Strategic executive managing enterprise information security risk and governance amidst rapidly evolving threats.
- **The Synthesis**: Leveraging the collective intelligence of the global cybersecurity community, contributing to open security projects, and replacing vendor opacity with pragmatic, auditable defense.

---

## Technical Architecture & CI/CD Pipeline

```
 ┌──────────────────────┐       ┌─────────────────┐       ┌────────────────────────┐       ┌───────────────────────────┐
 │      Cursor IDE      │ ────> │  GitHub Repo    │ ────> │ GitHub Actions CI/CD   │ ────> │ Azure Static Web Apps     │
 │ (Open Source CISO)   │  git  │  (main / PRs)   │ push  │ (Lint, Build, Deploy)  │       │ (Global Anycast Edge CDN) │
 └──────────────────────┘ push  └─────────────────┘       └────────────────────────┘       └─────────────┬─────────────┘
                                                                                                         │
                                                               ┌─────────────────────────────────────────┴─────────────────────────────────────────┐
                                                               │                                                                                   │
                                                  ┌────────────▼────────────┐                                                         ┌────────────▼────────────┐
                                                  │   Advisory Web Portal   │                                                         │   Serverless Backend    │
                                                  │ (Vite + React 19 + TS)  │                                                         │  (Azure Functions v4)   │
                                                  │         /dist           │                                                         │       /api/status       │
                                                  └─────────────────────────┘                                                         └─────────────────────────┘
```

---

## Repository Structure

```
├── .github/
│   └── workflows/
│       └── azure-static-web-apps.yml   # Automated GitHub Actions deployment pipeline
├── api/                                # Serverless backend (Azure Functions v4)
│   ├── host.json                       # Functions runtime settings
│   ├── package.json                    # API dependencies
│   └── status/                         # /api/status HTTP endpoint
│       ├── function.json               # Trigger binding configuration
│       └── index.js                    # Serverless advisory probe handler
├── public/
│   └── favicon.svg                     # Cybersecurity shield & open-source node vector icon
├── src/                                # Frontend application (Vite + React 19 + TypeScript)
│   ├── App.tsx                         # The Open Source CISO application & interactive tabs
│   ├── index.css                       # Modern cyber dark design system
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

# 3. Test production build & lint
npm run lint
npm run build

# 4. Optional: Run full Azure SWA emulator (Frontend + Azure Functions API)
npm install -g @azure/static-web-apps-cli
swa start http://localhost:5173 --api-location api --run "npm run dev"
```

---

## Custom Domain Setup (`www.opensourceciso.com` on Azure)

When ready to point your live domain to Azure Static Web Apps:

1. Open your Static Web App in the [Azure Portal](https://portal.azure.com).
2. Go to **Settings > Custom domains**.
3. Click **+ Add > Custom domain on other DNS**.
4. Enter `www.opensourceciso.com`.
5. In your DNS provider (GoDaddy or Cloudflare):
   - Add a **CNAME** record: `www` pointing to `<your-app-name>.azurestaticapps.net`.
6. Azure will automatically validate the CNAME and provision a **free, auto-renewing SSL certificate**.
