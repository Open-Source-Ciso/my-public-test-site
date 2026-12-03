import { useState } from 'react';
import {
  Cloud,
  Server,
  GitBranch,
  Shield,
  Workflow,
  Cpu,
  ExternalLink,
  CheckCircle2,
  Terminal,
  Lock,
  Activity,
  Code2,
  Layers,
  Globe,
  RefreshCw,
  Copy,
  Check,
  Zap,
  Info,
  Compass
} from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<'architecture' | 'roadmap' | 'diagnostics' | 'guide'>('architecture');
  const [selectedPipelineStep, setSelectedPipelineStep] = useState(0);
  const [copiedCode, setCopiedCode] = useState(false);
  const [apiLoading, setApiLoading] = useState(false);
  const [apiResponse, setApiResponse] = useState<any>(null);
  const [useSimulation, setUseSimulation] = useState(false);
  const [clientInfo] = useState(() => {
    if (typeof window !== 'undefined') {
      const isAzureHost = window.location.hostname.includes('azurestaticapps.net');
      return {
        hostname: window.location.hostname || 'localhost',
        protocol: window.location.protocol,
        isAzure: isAzureHost,
        userAgent: navigator.userAgent,
        time: new Date().toLocaleTimeString()
      };
    }
    return {
      hostname: 'unknown',
      protocol: 'unknown',
      isAzure: false,
      userAgent: '',
      time: ''
    };
  });

  const testApi = async () => {
    setApiLoading(true);
    setApiResponse(null);

    if (useSimulation) {
      setTimeout(() => {
        setApiResponse({
          status: 200,
          source: 'Simulated Azure Function',
          message: 'Hello from Azure Static Web Apps Serverless Backend!',
          timestamp: new Date().toISOString(),
          details: {
            runtime: 'Node.js 22 LTS (Azure Functions v4)',
            location: 'East US 2 (Azure Edge)',
            invocationId: 'sim-' + Math.random().toString(36).substring(2, 9)
          }
        });
        setApiLoading(false);
      }, 500);
      return;
    }

    try {
      const res = await fetch('/api/status');
      if (!res.ok) {
        throw new Error(`HTTP ${res.status}: ${res.statusText}`);
      }
      const data = await res.json();
      setApiResponse({
        status: res.status,
        source: 'Live Azure Function',
        data
      });
    } catch (err: unknown) {
      const errorMsg = err instanceof Error ? err.message : String(err);
      setApiResponse({
        status: 'Offline / Not Deployed Yet',
        source: 'Client Probe',
        error: errorMsg,
        note: 'Endpoint /api/status returned no response. When running locally without the SWA CLI emulator or before the Azure Function is deployed, this is expected.',
        hint: 'Toggle "Simulate Azure Function" above to preview how the frontend processes serverless responses, or run "swa start" locally.'
      });
    } finally {
      setApiLoading(false);
    }
  };

  const copyWorkflow = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  const workflowYaml = `name: Azure Static Web Apps CI/CD

on:
  push:
    branches:
      - main
  pull_request:
    types: [opened, synchronize, reopened, closed]
    branches:
      - main

jobs:
  build_and_deploy_job:
    if: github.event_name == 'push' || (github.event_name == 'pull_request' && github.event.action != 'closed')
    runs-on: ubuntu-latest
    name: Build and Deploy Job
    steps:
      - uses: actions/checkout@v4
        with:
          submodules: true
          lfs: false

      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: 22
          cache: 'npm'

      - name: Install dependencies & Test Build
        run: |
          npm ci
          npm run build

      - name: Deploy to Azure Static Web Apps
        id: builddeploy
        uses: Azure/static-web-apps-deploy@v1
        with:
          azure_static_web_apps_api_token: \${{ secrets.AZURE_STATIC_WEB_APPS_API_TOKEN }}
          repo_token: \${{ secrets.GITHUB_TOKEN }} # Needed for PR status comments
          action: "upload"
          app_location: "/" # App source code path
          api_location: "api" # Optional Azure Functions API folder
          output_location: "dist" # Built frontend directory

  close_pull_request_job:
    if: github.event_name == 'pull_request' && github.event.action == 'closed'
    runs-on: ubuntu-latest
    name: Close Pull Request Job
    steps:
      - name: Close Staging Environment
        id: closepullrequest
        uses: Azure/static-web-apps-deploy@v1
        with:
          azure_static_web_apps_api_token: \${{ secrets.AZURE_STATIC_WEB_APPS_API_TOKEN }}
          action: "close"`;

  const pipelineSteps = [
    {
      num: '01',
      title: 'Author in Cursor',
      role: 'Local Dev Environment',
      desc: 'Code components, test responsive layouts, and configure staticwebapp.config.json locally.',
      details: 'Cursor provides full IDE capabilities with terminal tools, Git integration, and instant hot-reloading via Vite. You test the app locally with npm run dev before committing.',
      tech: 'Vite 8 • React 19 • TypeScript'
    },
    {
      num: '02',
      title: 'Git Version Control',
      role: 'GitHub Repository',
      desc: 'Code committed & pushed to GitHub. Main branch drives production; feature branches drive preview environments.',
      details: 'Every push to main automatically initiates a production rollout. Pull requests trigger automatic staging deployments so features can be reviewed before merging.',
      tech: 'Git • GitHub • Branch Policies'
    },
    {
      num: '03',
      title: 'GitHub Actions CI/CD',
      role: 'Automated Pipeline',
      desc: 'Workflow runs quality checks, builds the static bundle, and hands artifacts to Azure.',
      details: 'The official Azure/static-web-apps-deploy action authenticates via the deployment token, installs dependencies, compiles Vite into dist/, builds serverless APIs in /api, and uploads.',
      tech: 'GitHub Actions • Azure/static-web-apps-deploy@v1'
    },
    {
      num: '04',
      title: 'Azure Static Web App',
      role: 'Global Edge CDN',
      desc: 'Assets served through Microsoft globally distributed points of presence with automatic SSL.',
      details: 'Azure distributes your pre-rendered HTML/JS/CSS globally on Microsoft Anycast CDN edge nodes for low latency, zero-maintenance scaling, and enterprise DDoS mitigation.',
      tech: 'Microsoft Edge Network • Free Managed SSL'
    },
    {
      num: '05',
      title: 'Staging & PR Previews',
      role: 'Isolated Environments',
      desc: 'Pull requests receive isolated, temporary staging URLs for testing and stakeholder review.',
      details: 'When a PR is opened, Azure SWA dynamically spins up a dedicated staging environment (e.g., https://white-desert-1234-pr1.azurestaticapps.net). Merging the PR cleans up the staging slot automatically.',
      tech: 'Azure SWA Environments • Auto-Tear-Down'
    }
  ];

  const roadmapPhases = [
    {
      phase: 'Phase 1',
      status: 'Active / Implemented',
      statusColor: 'badge-success',
      title: 'Static Web App & CI/CD Pipeline',
      desc: 'Establish foundational hosting, automated deployment pipelines, and security headers.',
      features: [
        'Vite + React modern single page application',
        'GitHub Actions automated deployment pipeline',
        'staticwebapp.config.json routing & CSP headers',
        'Pull Request preview / staging environments'
      ],
      nextAction: 'Ready! Push to GitHub and connect to Azure Static Web Apps.'
    },
    {
      phase: 'Phase 2',
      status: 'Ready to Wire',
      statusColor: 'badge-azure',
      title: 'Serverless API with Azure Functions',
      desc: 'Add serverless backend endpoints under the /api directory with zero CORS configuration.',
      features: [
        'Azure Functions v4 (Node.js/TypeScript)',
        'Built-in reverse proxy routing (/api/* to backend)',
        'Zero-CORS same-origin API architecture',
        'Included status & diagnostics endpoints'
      ],
      nextAction: 'Scaffolded in /api. Enabled by setting api_location: "api" in workflow.'
    },
    {
      phase: 'Phase 3',
      status: 'Planned',
      statusColor: 'badge-purple',
      title: 'Data & State Persistence',
      desc: 'Connect serverless endpoints to Azure Cosmos DB or Azure Table Storage for persistent data.',
      features: [
        'Azure Cosmos DB (Serverless / Free tier)',
        'Azure Blob Storage for file & asset storage',
        'Managed Identity authentication (zero hardcoded keys)',
        'REST / GraphQL data endpoints'
      ],
      nextAction: 'Create Cosmos DB free tier in Azure Portal and bind connection string.'
    },
    {
      phase: 'Phase 4',
      status: 'Planned',
      statusColor: 'badge-amber',
      title: 'Identity & Authentication',
      desc: 'Leverage Azure SWA native authentication with Microsoft Entra ID (Azure AD) or GitHub OAuth.',
      features: [
        'Built-in auth routes: /.auth/login/github & /.auth/login/aad',
        'Client-side user context via /.auth/me endpoint',
        'Role-based route protection in staticwebapp.config.json',
        'Secure headers and token handling'
      ],
      nextAction: 'Configure routes in staticwebapp.config.json with allowedRoles.'
    },
    {
      phase: 'Phase 5',
      status: 'Planned',
      statusColor: 'badge-azure',
      title: 'Observability & Security Hardening',
      desc: 'Enterprise security posture with Application Insights telemetry, Key Vault, and audit logging.',
      features: [
        'Azure Application Insights real-time telemetry',
        'Azure Key Vault for secrets management',
        'Strict Content Security Policy (CSP)',
        'Microsoft Defender for Cloud compliance auditing'
      ],
      nextAction: 'Enable Application Insights toggle in Azure SWA settings.'
    }
  ];

  return (
    <div className="bg-grid-pattern min-h-screen">
      {/* Navigation Header */}
      <header className="header">
        <div className="container header-inner">
          <div className="brand">
            <div className="brand-icon">
              <Cloud size={20} />
            </div>
            <div className="brand-text">
              <h1>
                Azure Cloud Sandbox
                <span className="badge badge-azure">
                  <span className="pulse-dot"></span>
                  {clientInfo.isAzure ? 'Azure Edge Live' : 'SWA Ready'}
                </span>
              </h1>
              <p>CI/CD Learning Lab & Cloud Architecture Testbed</p>
            </div>
          </div>

          <div className="header-actions">
            <a
              href="https://github.com/Open-Source-Ciso/my-public-test-site"
              target="_blank"
              rel="noreferrer"
              className="btn btn-secondary"
            >
              <GitBranch size={16} />
              <span>GitHub Repo</span>
              <ExternalLink size={13} />
            </a>
            <a
              href="https://portal.azure.com"
              target="_blank"
              rel="noreferrer"
              className="btn btn-primary"
            >
              <Globe size={16} />
              <span>Azure Portal</span>
            </a>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="container">
        {/* Hero Section */}
        <section className="hero">
          <div className="hero-pill">
            <Zap size={14} />
            <span>Learning Journey: Phase 1 — Static Web Apps & GitHub Actions</span>
          </div>

          <h2 className="hero-title">
            From Local Code in Cursor to <br />
            <span className="text-gradient">Automated Cloud Deployment</span> on Azure
          </h2>

          <p className="hero-subtitle">
            A hands-on cloud sandbox exploring how modern web applications deploy to Microsoft Azure 
            via automated CI/CD pipelines — from static assets to serverless APIs and beyond.
          </p>

          {/* Quick Metrics */}
          <div className="metrics-grid">
            <div className="metric-card">
              <div className="metric-icon-wrapper">
                <Globe size={18} />
              </div>
              <div className="metric-label">Hosting Target</div>
              <div className="metric-value">Azure Static Web Apps</div>
              <div className="metric-desc">Global Anycast edge network with managed SSL</div>
            </div>

            <div className="metric-card">
              <div className="metric-icon-wrapper">
                <Workflow size={18} />
              </div>
              <div className="metric-label">Deployment Pipeline</div>
              <div className="metric-value">GitHub Actions</div>
              <div className="metric-desc">Automated build, test, and deploy on push</div>
            </div>

            <div className="metric-card">
              <div className="metric-icon-wrapper">
                <Code2 size={18} />
              </div>
              <div className="metric-label">Frontend Framework</div>
              <div className="metric-value">Vite + React 19 + TS</div>
              <div className="metric-desc">Fast compilation to static assets in dist/</div>
            </div>

            <div className="metric-card">
              <div className="metric-icon-wrapper">
                <Cpu size={18} />
              </div>
              <div className="metric-label">Serverless API Layer</div>
              <div className="metric-value">Azure Functions</div>
              <div className="metric-desc">Native reverse-proxy under /api with zero CORS</div>
            </div>
          </div>
        </section>

        {/* Tab Navigation */}
        <div className="tabs-container">
          <nav className="tabs-nav">
            <button
              onClick={() => setActiveTab('architecture')}
              className={`tab-btn ${activeTab === 'architecture' ? 'active' : ''}`}
            >
              <Workflow size={16} />
              <span>Pipeline & Architecture</span>
            </button>
            <button
              onClick={() => setActiveTab('roadmap')}
              className={`tab-btn ${activeTab === 'roadmap' ? 'active' : ''}`}
            >
              <Compass size={16} />
              <span>Azure Evolution Roadmap</span>
            </button>
            <button
              onClick={() => setActiveTab('diagnostics')}
              className={`tab-btn ${activeTab === 'diagnostics' ? 'active' : ''}`}
            >
              <Activity size={16} />
              <span>Live Diagnostics & Sandbox</span>
            </button>
            <button
              onClick={() => setActiveTab('guide')}
              className={`tab-btn ${activeTab === 'guide' ? 'active' : ''}`}
            >
              <Terminal size={16} />
              <span>Azure Setup Walkthrough</span>
            </button>
          </nav>
        </div>

        {/* Tab 1: Pipeline & Architecture */}
        {activeTab === 'architecture' && (
          <div>
            <div className="card">
              <div className="card-header">
                <div>
                  <h3 className="card-title">
                    <Workflow className="text-azure-blue" size={22} />
                    Continuous Deployment Architecture
                  </h3>
                  <p className="card-subtitle">
                    Click each stage in the pipeline to explore how code travels from your editor to Azure edge nodes.
                  </p>
                </div>
                <span className="badge badge-azure">Automated CI/CD</span>
              </div>

              {/* Pipeline Visual Flow */}
              <div className="pipeline-track">
                {pipelineSteps.map((step, idx) => (
                  <div
                    key={step.num}
                    onClick={() => setSelectedPipelineStep(idx)}
                    className={`pipeline-step ${selectedPipelineStep === idx ? 'active' : ''}`}
                  >
                    <div className="step-num">{step.num} — {step.role}</div>
                    <div className="step-header">
                      {idx === 0 && <Terminal size={16} />}
                      {idx === 1 && <GitBranch size={16} />}
                      {idx === 2 && <Workflow size={16} />}
                      {idx === 3 && <Cloud size={16} />}
                      {idx === 4 && <Layers size={16} />}
                      <span>{step.title}</span>
                    </div>
                    <p className="step-desc">{step.desc}</p>
                  </div>
                ))}
              </div>

              {/* Active Step Details */}
              <div style={{ background: 'var(--bg-secondary)', padding: '1.25rem', borderRadius: '0.75rem', border: '1px solid var(--border-subtle)' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <span className="badge badge-azure">Stage {pipelineSteps[selectedPipelineStep].num}</span>
                    <h4 style={{ fontSize: '1.05rem', fontWeight: 700 }}>{pipelineSteps[selectedPipelineStep].title}</h4>
                  </div>
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                    Stack: <strong>{pipelineSteps[selectedPipelineStep].tech}</strong>
                  </span>
                </div>
                <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                  {pipelineSteps[selectedPipelineStep].details}
                </p>
              </div>
            </div>

            {/* GitHub Actions Workflow Inspector */}
            <div className="card">
              <div className="card-header">
                <div>
                  <h3 className="card-title">
                    <Code2 size={22} />
                    GitHub Actions Workflow Configuration
                  </h3>
                  <p className="card-subtitle">
                    Located at <code>.github/workflows/azure-static-web-apps.yml</code>. Triggers deployments on branch events.
                  </p>
                </div>
                <button onClick={() => copyWorkflow(workflowYaml)} className="copy-btn">
                  {copiedCode ? <Check size={14} color="#10b981" /> : <Copy size={14} />}
                  <span>{copiedCode ? 'Copied YAML!' : 'Copy Workflow'}</span>
                </button>
              </div>

              <div className="code-block">
                <div className="code-header">
                  <span>.github/workflows/azure-static-web-apps.yml</span>
                  <span>YAML</span>
                </div>
                <pre>{workflowYaml}</pre>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1rem', marginTop: '1.25rem' }}>
                <div style={{ background: 'var(--bg-secondary)', padding: '1rem', borderRadius: '0.5rem', border: '1px solid var(--border-subtle)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 600, fontSize: '0.85rem', marginBottom: '0.35rem', color: '#38bdf8' }}>
                    <Info size={15} /> Production Triggers
                  </div>
                  <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    Any push or merge to the <code>main</code> branch deploys directly to the live production domain with zero downtime.
                  </p>
                </div>

                <div style={{ background: 'var(--bg-secondary)', padding: '1rem', borderRadius: '0.5rem', border: '1px solid var(--border-subtle)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 600, fontSize: '0.85rem', marginBottom: '0.35rem', color: '#34d399' }}>
                    <Layers size={15} /> PR Staging Environments
                  </div>
                  <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    Opening a pull request against <code>main</code> spins up an isolated preview URL. Closing the PR tears it down automatically.
                  </p>
                </div>

                <div style={{ background: 'var(--bg-secondary)', padding: '1rem', borderRadius: '0.5rem', border: '1px solid var(--border-subtle)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 600, fontSize: '0.85rem', marginBottom: '0.35rem', color: '#c084fc' }}>
                    <Lock size={15} /> Secret Management
                  </div>
                  <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    Uses GitHub Secret <code>AZURE_STATIC_WEB_APPS_API_TOKEN</code> provided by Azure to safely authorize deployment.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: Azure Evolution Roadmap */}
        {activeTab === 'roadmap' && (
          <div>
            <div className="card">
              <div className="card-header">
                <div>
                  <h3 className="card-title">
                    <Compass size={22} />
                    Azure Architecture Learning Roadmap
                  </h3>
                  <p className="card-subtitle">
                    A progressive step-by-step expansion plan for evolving this test repository into a complete cloud architecture.
                  </p>
                </div>
                <span className="badge badge-azure">5-Phase Progression</span>
              </div>

              <div className="roadmap-grid">
                {roadmapPhases.map((phase, idx) => (
                  <div
                    key={phase.phase}
                    className={`roadmap-card ${idx === 0 ? 'active-phase' : ''}`}
                  >
                    <div className="roadmap-badge-row">
                      <span style={{ fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.05em', color: 'var(--text-muted)' }}>
                        STAGE 0{idx + 1}
                      </span>
                      <span className={`badge ${phase.statusColor}`}>{phase.status}</span>
                    </div>

                    <h4 className="roadmap-phase-title">{phase.title}</h4>
                    <p className="roadmap-desc">{phase.desc}</p>

                    <div style={{ marginBottom: '1rem' }}>
                      <div style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-muted)', marginBottom: '0.5rem', textTransform: 'uppercase' }}>
                        Key Capabilities:
                      </div>
                      <ul className="roadmap-features">
                        {phase.features.map((feat) => (
                          <li key={feat} className="roadmap-feature-item">
                            <CheckCircle2 size={15} color={idx === 0 ? '#10b981' : '#38bdf8'} />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div style={{ background: 'rgba(255, 255, 255, 0.03)', padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid var(--border-subtle)', marginTop: 'auto' }}>
                      <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', fontWeight: 600, marginBottom: '0.2rem' }}>
                        NEXT STEP:
                      </div>
                      <div style={{ fontSize: '0.78rem', color: 'var(--text-primary)' }}>
                        {phase.nextAction}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Tab 3: Diagnostics & Sandbox */}
        {activeTab === 'diagnostics' && (
          <div>
            <div className="card">
              <div className="card-header">
                <div>
                  <h3 className="card-title">
                    <Activity size={22} />
                    Live Sandbox & Environment Diagnostics
                  </h3>
                  <p className="card-subtitle">
                    Probe runtime characteristics, test serverless API integration, and inspect security controls.
                  </p>
                </div>
                <span className="badge badge-azure">Runtime Probe</span>
              </div>

              <div className="diagnostics-grid">
                {/* Environment Table */}
                <div style={{ background: 'var(--bg-secondary)', padding: '1.25rem', borderRadius: '0.75rem', border: '1px solid var(--border-subtle)' }}>
                  <h4 style={{ fontSize: '0.95rem', fontWeight: 700, marginBottom: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <Server size={16} /> Client Runtime Info
                  </h4>
                  <table className="diag-table">
                    <tbody>
                      <tr>
                        <td>Current Host:</td>
                        <td>{clientInfo.hostname}</td>
                      </tr>
                      <tr>
                        <td>Platform Type:</td>
                        <td>
                          {clientInfo.isAzure ? (
                            <span className="badge badge-success">Azure Static Web Apps</span>
                          ) : (
                            <span className="badge badge-amber">Local / Preview Host</span>
                          )}
                        </td>
                      </tr>
                      <tr>
                        <td>Protocol:</td>
                        <td>{clientInfo.protocol}</td>
                      </tr>
                      <tr>
                        <td>SPA Routing:</td>
                        <td>Active (HTML5 pushState)</td>
                      </tr>
                      <tr>
                        <td>Local Time:</td>
                        <td>{clientInfo.time}</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                {/* API Probe Box */}
                <div className="api-tester">
                  <h4 style={{ fontSize: '0.95rem', fontWeight: 700, marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <Cpu size={16} /> Serverless Function Probe
                  </h4>
                  <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '1rem' }}>
                    Ping the serverless backend endpoint at <code>/api/status</code> to verify Azure Functions integration.
                  </p>

                  <div className="api-tester-controls">
                    <button
                      onClick={testApi}
                      disabled={apiLoading}
                      className="btn btn-primary"
                      style={{ fontSize: '0.8rem', padding: '0.45rem 0.9rem' }}
                    >
                      {apiLoading ? <RefreshCw className="animate-spin" size={14} /> : <Zap size={14} />}
                      <span>{apiLoading ? 'Testing...' : 'Ping /api/status'}</span>
                    </button>

                    <label style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.8rem', cursor: 'pointer', color: 'var(--text-secondary)' }}>
                      <input
                        type="checkbox"
                        checked={useSimulation}
                        onChange={(e) => setUseSimulation(e.target.checked)}
                      />
                      <span>Simulate Azure Function response</span>
                    </label>
                  </div>

                  {apiResponse && (
                    <div style={{ background: '#070a10', padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid var(--border-subtle)', fontSize: '0.78rem' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', color: 'var(--text-muted)' }}>
                        <span>Status: <strong style={{ color: apiResponse.status === 200 ? '#34d399' : '#fbbf24' }}>{apiResponse.status}</strong></span>
                        <span>Source: {apiResponse.source}</span>
                      </div>
                      <pre style={{ margin: 0, padding: 0, background: 'transparent', fontSize: '0.75rem' }}>
                        {JSON.stringify(apiResponse, null, 2)}
                      </pre>
                    </div>
                  )}
                </div>
              </div>

              {/* Security Headers Box */}
              <div style={{ marginTop: '1.5rem', background: 'var(--bg-secondary)', padding: '1.25rem', borderRadius: '0.75rem', border: '1px solid var(--border-subtle)' }}>
                <h4 style={{ fontSize: '0.95rem', fontWeight: 700, marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <Shield size={16} /> Security Headers (Defined in staticwebapp.config.json)
                </h4>
                <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '1rem' }}>
                  Azure Static Web Apps injects these HTTP response headers globally on all responses to harden your web app against attacks.
                </p>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '0.75rem' }}>
                  <div style={{ background: 'rgba(255, 255, 255, 0.02)', padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid var(--border-subtle)' }}>
                    <div style={{ fontWeight: 600, fontSize: '0.8rem', color: '#38bdf8', marginBottom: '0.25rem' }}>
                      Content-Security-Policy (CSP)
                    </div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                      Restricts resource loading to approved origins, preventing Cross-Site Scripting (XSS).
                    </div>
                  </div>

                  <div style={{ background: 'rgba(255, 255, 255, 0.02)', padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid var(--border-subtle)' }}>
                    <div style={{ fontWeight: 600, fontSize: '0.8rem', color: '#38bdf8', marginBottom: '0.25rem' }}>
                      X-Frame-Options: DENY
                    </div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                      Prevents framing inside iframes, completely mitigating clickjacking attacks.
                    </div>
                  </div>

                  <div style={{ background: 'rgba(255, 255, 255, 0.02)', padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid var(--border-subtle)' }}>
                    <div style={{ fontWeight: 600, fontSize: '0.8rem', color: '#38bdf8', marginBottom: '0.25rem' }}>
                      Strict-Transport-Security (HSTS)
                    </div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                      Forces browsers to communicate exclusively over encrypted HTTPS connections.
                    </div>
                  </div>

                  <div style={{ background: 'rgba(255, 255, 255, 0.02)', padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid var(--border-subtle)' }}>
                    <div style={{ fontWeight: 600, fontSize: '0.8rem', color: '#38bdf8', marginBottom: '0.25rem' }}>
                      X-Content-Type-Options: nosniff
                    </div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                      Prevents browser MIME-type sniffing of uploaded files and script content.
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tab 4: Azure Setup Walkthrough */}
        {activeTab === 'guide' && (
          <div>
            <div className="card">
              <div className="card-header">
                <div>
                  <h3 className="card-title">
                    <Terminal size={22} />
                    Azure Static Web Apps Deployment Walkthrough
                  </h3>
                  <p className="card-subtitle">
                    Follow these step-by-step instructions to connect this GitHub repository to Azure and establish the deployment pipeline.
                  </p>
                </div>
                <span className="badge badge-azure">Setup Guide</span>
              </div>

              <div className="guide-steps">
                {/* Step 1 */}
                <div className="guide-step">
                  <div className="guide-step-num">1</div>
                  <div className="guide-step-body">
                    <h4 className="guide-step-title">Push this Repository to GitHub</h4>
                    <p className="guide-step-text">
                      Make sure your code is committed and pushed to your GitHub repository (<code>Open-Source-Ciso/my-public-test-site</code>).
                      The default branch should be <code>main</code>.
                    </p>
                  </div>
                </div>

                {/* Step 2 */}
                <div className="guide-step">
                  <div className="guide-step-num">2</div>
                  <div className="guide-step-body">
                    <h4 className="guide-step-title">Create the Static Web App Resource in Azure</h4>
                    <p className="guide-step-text">
                      Sign in to the <a href="https://portal.azure.com" target="_blank" rel="noreferrer" style={{ color: '#38bdf8' }}>Azure Portal</a> and navigate to <strong>Static Web Apps</strong>:
                    </p>
                    <div style={{ background: 'var(--bg-secondary)', padding: '1rem', borderRadius: '0.5rem', border: '1px solid var(--border-subtle)', margin: '0.75rem 0', fontSize: '0.85rem' }}>
                      <p><strong>1. Click:</strong> "+ Create" &gt; "Static Web App"</p>
                      <p><strong>2. Subscription & Resource Group:</strong> Select your subscription and create or pick a resource group (e.g., <code>rg-cloud-learning</code>).</p>
                      <p><strong>3. Name:</strong> e.g., <code>my-test-site</code></p>
                      <p><strong>4. Plan type:</strong> Select <strong>Free</strong> (generous free tier: custom domains, free SSL, 100GB bandwidth, staging environments).</p>
                      <p><strong>5. Deployment details:</strong> Choose <strong>GitHub</strong>, sign in, and select:</p>
                      <ul style={{ paddingLeft: '1.25rem', marginTop: '0.35rem', color: 'var(--text-secondary)' }}>
                        <li>Organization: <code>Open-Source-Ciso</code></li>
                        <li>Repository: <code>my-public-test-site</code></li>
                        <li>Branch: <code>main</code></li>
                      </ul>
                    </div>
                  </div>
                </div>

                {/* Step 3 */}
                <div className="guide-step">
                  <div className="guide-step-num">3</div>
                  <div className="guide-step-body">
                    <h4 className="guide-step-title">Configure Build Presets</h4>
                    <p className="guide-step-text">
                      In the Azure portal creation wizard under <strong>Build Details</strong>, select <strong>Custom</strong> and configure:
                    </p>
                    <div style={{ background: 'var(--bg-secondary)', padding: '1rem', borderRadius: '0.5rem', border: '1px solid var(--border-subtle)', margin: '0.75rem 0', fontSize: '0.82rem', fontFamily: 'var(--font-mono)' }}>
                      <div>App location: <strong>/</strong></div>
                      <div>Api location: <strong>api</strong> (or leave blank if testing frontend only first)</div>
                      <div>Output location: <strong>dist</strong></div>
                    </div>
                    <p className="guide-step-text">
                      Click <strong>Review + Create</strong>. Azure will automatically generate the deployment token and commit the GitHub Actions workflow!
                    </p>
                  </div>
                </div>

                {/* Step 4 */}
                <div className="guide-step">
                  <div className="guide-step-num">4</div>
                  <div className="guide-step-body">
                    <h4 className="guide-step-title">Watch the Deployment Pipeline in GitHub Actions</h4>
                    <p className="guide-step-text">
                      Go to the <strong>Actions</strong> tab in your GitHub repository. You will see the workflow running:
                    </p>
                    <ul style={{ paddingLeft: '1.25rem', margin: '0.5rem 0', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                      <li>Checks out repository code</li>
                      <li>Installs dependencies with <code>npm ci</code></li>
                      <li>Executes <code>npm run build</code> into <code>dist/</code></li>
                      <li>Deploys to Azure Static Web Apps edge network</li>
                      <li>Outputs your live URL (e.g., <code>https://ashy-sea-0abc123.azurestaticapps.net</code>)</li>
                    </ul>
                  </div>
                </div>

                {/* Step 5 */}
                <div className="guide-step">
                  <div className="guide-step-num">5</div>
                  <div className="guide-step-body">
                    <h4 className="guide-step-title">Test PR Preview Environments</h4>
                    <p className="guide-step-text">
                      To see the power of Azure Static Web Apps:
                    </p>
                    <div style={{ background: 'var(--bg-secondary)', padding: '1rem', borderRadius: '0.5rem', border: '1px solid var(--border-subtle)', margin: '0.75rem 0', fontSize: '0.85rem' }}>
                      <p>1. Create a new branch: <code>git checkout -b feature/test-change</code></p>
                      <p>2. Make a visible change in <code>src/App.tsx</code>, commit, and push.</p>
                      <p>3. Open a Pull Request into <code>main</code> on GitHub.</p>
                      <p>4. The GitHub Action will run and post a bot comment with a <strong>unique Staging URL</strong> just for that PR!</p>
                      <p>5. When you merge or close the PR, Azure automatically deletes the staging environment.</p>
                    </div>
                  </div>
                </div>

                {/* Step 6 */}
                <div className="guide-step">
                  <div className="guide-step-num">6</div>
                  <div className="guide-step-body">
                    <h4 className="guide-step-title">Local Testing with Azure Static Web Apps CLI (Optional)</h4>
                    <p className="guide-step-text">
                      You can emulate the full Azure Static Web Apps environment locally (including authentication and serverless functions):
                    </p>
                    <div className="code-block" style={{ margin: '0.75rem 0' }}>
                      <pre>npm install -g @azure/static-web-apps-cli
# Start Vite dev server and SWA emulator proxy together:
swa start http://localhost:5173 --api-location api --run "npm run dev"</pre>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="footer">
        <div className="container footer-inner">
          <div>
            <div style={{ fontWeight: 700, color: 'var(--text-primary)', marginBottom: '0.25rem' }}>
              Azure Cloud Sandbox
            </div>
            <div>Built with Cursor • GitHub Actions CI/CD • Azure Static Web Apps</div>
          </div>

          <div className="footer-links">
            <a href="https://learn.microsoft.com/azure/static-web-apps/" target="_blank" rel="noreferrer">
              Azure SWA Docs
            </a>
            <a href="https://docs.github.com/actions" target="_blank" rel="noreferrer">
              GitHub Actions
            </a>
            <a href="https://vite.dev" target="_blank" rel="noreferrer">
              Vite
            </a>
            <a href="https://github.com/Open-Source-Ciso/my-public-test-site" target="_blank" rel="noreferrer">
              Repository
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
