import { useState } from 'react';
import {
  Shield,
  Lock,
  Terminal,
  Activity,
  AlertTriangle,
  Users,
  Building,
  BarChart3,
  Mail,
  Send,
  CheckCircle2,
  ExternalLink,
  GitBranch,
  Cloud,
  Server,
  Zap,
  Check
} from 'lucide-react';

interface ServiceItem {
  id: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  deliverables: string[];
  icon: any;
}

const servicesData: ServiceItem[] = [
  {
    id: 'strategy',
    title: 'Cybersecurity Strategy',
    shortDesc: 'Aligning security strategy with company goals and risk tolerance.',
    fullDesc: 'Assisting in the development of your cybersecurity strategy, aligned with your company goals, industry compliance standards, and executive risk tolerance.',
    deliverables: [
      'Multi-year Strategic Cyber Roadmap',
      'Target Operating Model (TOM) definition',
      'Board-level security vision and resource allocation',
      'Business goal and compliance alignment'
    ],
    icon: Shield
  },
  {
    id: 'risk-management',
    title: 'Cyber Risk Management',
    shortDesc: 'Designing risk functions capable of supporting business operations.',
    fullDesc: 'Designing a cyber risk management function capable of effectively supporting business operations, establishing quantitative risk frameworks, and prioritizing investments.',
    deliverables: [
      'Enterprise Cyber Risk Register & Scoring',
      'Risk Appetite & Tolerance Statements',
      'Threat-informed Risk Assessments (FAIR / ISO 27005)',
      'Operational Risk Committee governance'
    ],
    icon: AlertTriangle
  },
  {
    id: 'incident-response',
    title: 'Incident Response & Readiness',
    shortDesc: 'Efficient procedures and plans for handling critical incidents.',
    fullDesc: 'Designing incident response plans and associated procedures for efficient handling of security incidents, breach containment, forensics coordination, and regulatory notification.',
    deliverables: [
      'Custom Incident Response Plan (IRP) & Playbooks',
      'Executive Tabletop Exercises & Ransomware Simulations',
      'Retainer & Forensic Readiness Assessments',
      'Post-Incident Review & Root Cause Analysis'
    ],
    icon: Activity
  },
  {
    id: 'secops',
    title: 'Security Operations',
    shortDesc: 'Establishing baseline requirements for continuous defense.',
    fullDesc: 'Establishing baseline requirements and architecture for effective security operations, detection engineering, telemetry collection, and 24/7 SOC integration.',
    deliverables: [
      'SOC Maturity Assessment & Architecture',
      'SIEM / XDR Baseline Rule Configuration',
      'Detection Engineering & Alert Triage Playbooks',
      'Continuous Threat Exposure Management'
    ],
    icon: Terminal
  },
  {
    id: 'awareness',
    title: 'Cybersecurity Awareness and Training',
    shortDesc: 'Programmes tailored to your unique organisational culture.',
    fullDesc: 'Designing cyber security awareness programmes that are fit for your organisational culture, empowering staff as a human defense layer rather than a point of failure.',
    deliverables: [
      'Tailored Phishing Simulations & Training Tracks',
      'Executive & Board Cyber Briefings',
      'Secure Coding & Engineering Practices Workshops',
      'Behavioral Security Culture Measurement'
    ],
    icon: Users
  },
  {
    id: 'tprm',
    title: 'Vendor and Third-Party Risk Management',
    shortDesc: 'Processes and strategies to reduce third-party supply chain risk.',
    fullDesc: 'Developing strategy, due-diligence criteria, and automated assessment processes to reduce the systemic impact of third-party supply chain and vendor risks.',
    deliverables: [
      'Vendor Tiering & Due Diligence Questionnaires',
      'Contractual Security Clauses & SLAs',
      'Continuous Third-Party Attack Surface Monitoring',
      'Supply Chain Incident Contingency Planning'
    ],
    icon: Building
  },
  {
    id: 'metrics',
    title: 'Reporting and Metrics',
    shortDesc: 'Defining metrics and reporting that add value and assist decisions.',
    fullDesc: 'Defining actionable Key Risk Indicators (KRIs) and Key Performance Indicators (KPIs) which add demonstrable business value and empower executive and board-level decision making.',
    deliverables: [
      'Executive & Board Cyber Dashboards',
      'KRI/KPI Metric Hierarchy and Automation',
      'Security ROI & Investment Justification',
      'Peer Benchmarking & Maturity Scoring'
    ],
    icon: BarChart3
  }
];

export default function App() {
  const [activeTab, setActiveTab] = useState<'services' | 'about' | 'newsletter' | 'contact' | 'architecture'>('services');
  const [selectedService, setSelectedService] = useState<string>('strategy');

  // Contact form state
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactOrg, setContactOrg] = useState('');
  const [contactService, setContactService] = useState('Cybersecurity Strategy');
  const [contactMsg, setContactMsg] = useState('');
  const [contactSubmitted, setContactSubmitted] = useState(false);

  // Newsletter form state
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSubmitted, setNewsletterSubmitted] = useState(false);

  // Serverless API test state
  const [apiLoading, setApiLoading] = useState(false);
  const [apiResponse, setApiResponse] = useState<any>(null);

  const [clientInfo] = useState(() => {
    if (typeof window !== 'undefined') {
      return {
        hostname: window.location.hostname || 'localhost',
        isAzure: window.location.hostname.includes('azurestaticapps.net'),
        protocol: window.location.protocol
      };
    }
    return { hostname: 'unknown', isAzure: false, protocol: 'https:' };
  });

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactName || !contactEmail || !contactMsg) return;
    setContactSubmitted(true);
  };

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail) return;
    setNewsletterSubmitted(true);
  };

  const testServerlessApi = async () => {
    setApiLoading(true);
    setApiResponse(null);
    try {
      const res = await fetch('/api/status');
      if (!res.ok) throw new Error(`HTTP ${res.status}: ${res.statusText}`);
      const data = await res.json();
      setApiResponse({ status: res.status, source: 'Azure Functions v4', data });
    } catch (err: unknown) {
      const errorMsg = err instanceof Error ? err.message : String(err);
      setApiResponse({
        status: 'Local Dev / Fallback Probe',
        source: 'Serverless Endpoint (/api/status)',
        error: errorMsg,
        simulatedPayload: {
          brand: 'The Open Source CISO',
          domain: 'www.opensourceciso.com',
          motto: 'Securing Your Digital World',
          activeAdvisories: 7,
          cloudHosting: 'Azure Static Web Apps',
          edgeCdn: 'Microsoft Anycast Network',
          securityHeaders: ['CSP', 'HSTS', 'X-Frame-Options: DENY', 'X-Content-Type-Options: nosniff']
        }
      });
    } finally {
      setApiLoading(false);
    }
  };

  const activeServiceData = servicesData.find(s => s.id === selectedService) || servicesData[0];

  return (
    <div className="bg-cyber-pattern min-h-screen">
      {/* Header */}
      <header className="header">
        <div className="container header-inner">
          <div className="brand">
            <div className="brand-shield">
              <Shield size={22} />
            </div>
            <div className="brand-text">
              <h1>
                The Open Source CISO
                <span className="badge badge-cyan">
                  <span className="pulse-dot"></span>
                  Advisory
                </span>
              </h1>
              <p>Securing Your Digital World</p>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <span className="badge badge-azure" style={{ display: 'none' }}>
              <Cloud size={13} />
              <span>{clientInfo.isAzure ? 'Azure Edge Live' : 'Azure SWA Ready'}</span>
            </span>
            <button
              onClick={() => setActiveTab('contact')}
              className="btn btn-cyan"
            >
              <Mail size={15} />
              <span>Get In Touch</span>
            </button>
            <a
              href="https://github.com/Open-Source-Ciso/my-public-test-site"
              target="_blank"
              rel="noreferrer"
              className="btn btn-secondary"
            >
              <GitBranch size={16} />
              <span>GitHub</span>
              <ExternalLink size={13} />
            </a>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container">
        {/* Hero Section */}
        <section className="hero">
          <div className="hero-pill">
            <Shield size={14} />
            <span>Executive Cybersecurity Advisory & Open Source Philosophy</span>
          </div>

          <h2 className="hero-title">
            Securing Your <br />
            <span className="text-cyan-gradient">Digital World</span>
          </h2>

          <p className="hero-subtitle">
            Executive cybersecurity strategy, enterprise risk governance, and incident readiness. 
            The Open Source CISO embraces transparency, community collaboration, and collective intelligence 
            to create a stronger, more resilient security posture.
          </p>

          <div className="hero-actions">
            <button onClick={() => setActiveTab('services')} className="btn btn-cyan">
              <span>Explore Our Services</span>
            </button>
            <button onClick={() => setActiveTab('about')} className="btn btn-secondary">
              <span>About Our Philosophy</span>
            </button>
            <button onClick={() => setActiveTab('newsletter')} className="btn btn-primary">
              <Mail size={16} />
              <span>TL;DR Newsletter</span>
            </button>
            <button onClick={() => setActiveTab('architecture')} className="btn btn-secondary">
              <Cloud size={16} />
              <span>Azure SWA Architecture</span>
            </button>
          </div>

          {/* Strategic Advisory Pillars Grid */}
          <div className="pillars-grid">
            <div className="pillar-card">
              <div className="pillar-icon">
                <Shield size={20} />
              </div>
              <div className="pillar-number">7</div>
              <div className="pillar-title">Strategic Pillars</div>
              <div className="pillar-desc">Comprehensive cybersecurity advisory coverage</div>
            </div>

            <div className="pillar-card">
              <div className="pillar-icon">
                <Lock size={20} />
              </div>
              <div className="pillar-number">Open</div>
              <div className="pillar-title">Transparency</div>
              <div className="pillar-desc">Community intelligence over vendor lock-in</div>
            </div>

            <div className="pillar-card">
              <div className="pillar-icon">
                <Cloud size={20} />
              </div>
              <div className="pillar-number">Azure SWA</div>
              <div className="pillar-title">Cloud Native</div>
              <div className="pillar-desc">Global Anycast edge delivery with strict CSP</div>
            </div>

            <div className="pillar-card">
              <div className="pillar-icon">
                <Activity size={20} />
              </div>
              <div className="pillar-number">Proactive</div>
              <div className="pillar-title">Resilience</div>
              <div className="pillar-desc">Threat-informed governance and incident readiness</div>
            </div>
          </div>
        </section>

        {/* Tab Navigation */}
        <div className="tabs-container">
          <nav className="tabs-nav">
            <button
              onClick={() => setActiveTab('services')}
              className={`tab-btn ${activeTab === 'services' ? 'active' : ''}`}
            >
              <Shield size={16} />
              <span>Our Services</span>
            </button>
            <button
              onClick={() => setActiveTab('about')}
              className={`tab-btn ${activeTab === 'about' ? 'active' : ''}`}
            >
              <Users size={16} />
              <span>About Us</span>
            </button>
            <button
              onClick={() => setActiveTab('newsletter')}
              className={`tab-btn ${activeTab === 'newsletter' ? 'active' : ''}`}
            >
              <Mail size={16} />
              <span>TL;DR Newsletter</span>
            </button>
            <button
              onClick={() => setActiveTab('contact')}
              className={`tab-btn ${activeTab === 'contact' ? 'active' : ''}`}
            >
              <Send size={16} />
              <span>Get In Touch</span>
            </button>
            <button
              onClick={() => setActiveTab('architecture')}
              className={`tab-btn ${activeTab === 'architecture' ? 'active' : ''}`}
            >
              <Server size={16} />
              <span>Azure Hosting & Suitability</span>
            </button>
          </nav>
        </div>

        {/* Tab 1: Our Services */}
        {activeTab === 'services' && (
          <div>
            <div className="card">
              <div className="card-header">
                <div>
                  <h3 className="card-title">
                    <Shield className="text-cyber-cyan" size={24} />
                    What We Offer
                  </h3>
                  <p className="card-subtitle">
                    Pragmatic, high-impact cybersecurity advisory services tailored to your organisational goals.
                  </p>
                </div>
                <span className="badge badge-cyan">Executive Advisory</span>
              </div>

              {/* Service Cards Grid */}
              <div className="services-grid">
                {servicesData.map((service) => {
                  const Icon = service.icon;
                  const isSelected = selectedService === service.id;
                  return (
                    <div
                      key={service.id}
                      onClick={() => setSelectedService(service.id)}
                      className="service-card"
                      style={{
                        cursor: 'pointer',
                        borderColor: isSelected ? 'var(--cyber-cyan)' : 'var(--border-subtle)',
                        boxShadow: isSelected ? '0 0 20px rgba(0, 229, 255, 0.15)' : 'none'
                      }}
                    >
                      <div className="service-icon-wrap">
                        <Icon size={22} />
                      </div>
                      <h4 className="service-title">{service.title}</h4>
                      <p className="service-desc">{service.fullDesc}</p>
                      
                      <ul className="service-deliverable-list">
                        {service.deliverables.slice(0, 2).map((deliv, idx) => (
                          <li key={idx} className="service-deliverable-item">
                            <CheckCircle2 size={14} color="#00e5ff" />
                            <span>{deliv}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  );
                })}
              </div>

              {/* Selected Service Detail Drawer */}
              <div style={{ marginTop: '2.5rem', background: 'var(--bg-secondary)', padding: '1.75rem', borderRadius: '0.85rem', border: '1px solid var(--border-subtle)' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem', flexWrap: 'wrap', gap: '0.5rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <div className="service-icon-wrap" style={{ marginBottom: 0, width: '2.25rem', height: '2.25rem' }}>
                      {(() => {
                        const Icon = activeServiceData.icon;
                        return <Icon size={18} />;
                      })()}
                    </div>
                    <h4 style={{ fontSize: '1.2rem', fontWeight: 800 }}>{activeServiceData.title} Deep Dive</h4>
                  </div>
                  <button
                    onClick={() => {
                      setContactService(activeServiceData.title);
                      setActiveTab('contact');
                    }}
                    className="btn btn-cyan"
                    style={{ fontSize: '0.8rem', padding: '0.45rem 0.9rem' }}
                  >
                    <span>Request Consultation</span>
                  </button>
                </div>

                <p style={{ fontSize: '0.92rem', color: 'var(--text-secondary)', lineHeight: 1.7, marginBottom: '1.25rem' }}>
                  {activeServiceData.fullDesc}
                </p>

                <h5 style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--cyber-cyan)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.75rem' }}>
                  Key Engagement Deliverables:
                </h5>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '0.75rem' }}>
                  {activeServiceData.deliverables.map((deliv, idx) => (
                    <div key={idx} style={{ background: 'rgba(255, 255, 255, 0.02)', padding: '0.75rem 1rem', borderRadius: '0.5rem', border: '1px solid var(--border-subtle)', display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.85rem' }}>
                      <CheckCircle2 size={16} color="#00e5ff" />
                      <span>{deliv}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: About Us */}
        {activeTab === 'about' && (
          <div>
            <div className="card">
              <div className="card-header">
                <div>
                  <h3 className="card-title">
                    <Users className="text-cyber-cyan" size={24} />
                    About The Open Source CISO
                  </h3>
                  <p className="card-subtitle">
                    Fostering collaboration, transparency, and resilience across the cybersecurity landscape.
                  </p>
                </div>
                <span className="badge badge-cyan">Philosophy & Leadership</span>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
                <div style={{ background: 'var(--bg-secondary)', padding: '1.5rem', borderRadius: '0.85rem', border: '1px solid var(--border-subtle)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--cyber-cyan)', fontWeight: 800, fontSize: '1.1rem', marginBottom: '0.75rem' }}>
                    <Lock size={18} />
                    The Open Source Concept
                  </div>
                  <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: 1.7 }}>
                    The concept of <strong>Open Source</strong> refers to a collaborative approach to software development 
                    that emphasizes transparency, community participation, and the freedom to use, modify, and distribute 
                    the resulting software. Open Source software is typically developed through a publicly accessible repository, 
                    where anyone can view, contribute, and improve the code.
                  </p>
                </div>

                <div style={{ background: 'var(--bg-secondary)', padding: '1.5rem', borderRadius: '0.85rem', border: '1px solid var(--border-subtle)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#38bdf8', fontWeight: 800, fontSize: '1.1rem', marginBottom: '0.75rem' }}>
                    <Shield size={18} />
                    The Role of the CISO
                  </div>
                  <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: 1.7 }}>
                    A <strong>CISO</strong>, or Chief Information Security Officer, is a senior executive responsible for 
                    managing and overseeing the information security program within an organization. The role of a CISO is 
                    crucial in today's digital age, where data breaches and cybersecurity threats are increasingly common 
                    and impactful.
                  </p>
                </div>
              </div>

              {/* The Synthesis */}
              <div style={{ background: 'linear-gradient(135deg, rgba(0, 229, 255, 0.08), rgba(11, 18, 30, 0.95))', padding: '1.75rem', borderRadius: '0.85rem', border: '1px solid rgba(0, 229, 255, 0.3)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.75rem' }}>
                  <Zap size={22} color="#00e5ff" />
                  <h4 style={{ fontSize: '1.2rem', fontWeight: 800, color: '#ffffff' }}>
                    The Open Source CISO Philosophy
                  </h4>
                </div>
                <p style={{ fontSize: '0.92rem', color: 'var(--text-secondary)', lineHeight: 1.8, marginBottom: '1rem' }}>
                  The Open Source CISO embraces the principles of open source — such as <strong>transparency, collaboration, and community involvement</strong> — 
                  to enhance security practices within an organisation. They leverage the collective intelligence of the security community, 
                  actively contribute to projects, and empower their team members to create a stronger, more resilient security posture.
                </p>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', marginTop: '1.25rem' }}>
                  <div style={{ background: 'rgba(0,0,0,0.3)', padding: '1rem', borderRadius: '0.5rem', border: '1px solid var(--border-subtle)' }}>
                    <div style={{ fontWeight: 700, color: 'var(--cyber-cyan)', marginBottom: '0.25rem' }}>Transparency</div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Open communication, honest risk accounting, and auditable controls.</div>
                  </div>
                  <div style={{ background: 'rgba(0,0,0,0.3)', padding: '1rem', borderRadius: '0.5rem', border: '1px solid var(--border-subtle)' }}>
                    <div style={{ fontWeight: 700, color: 'var(--cyber-cyan)', marginBottom: '0.25rem' }}>Collaboration</div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Working cross-functionally across engineering, legal, and executive leadership.</div>
                  </div>
                  <div style={{ background: 'rgba(0,0,0,0.3)', padding: '1rem', borderRadius: '0.5rem', border: '1px solid var(--border-subtle)' }}>
                    <div style={{ fontWeight: 700, color: 'var(--cyber-cyan)', marginBottom: '0.25rem' }}>Collective Defense</div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Leveraging global threat intelligence and community frameworks.</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tab 3: TL;DR Newsletter */}
        {activeTab === 'newsletter' && (
          <div>
            <div className="card">
              <div className="card-header">
                <div>
                  <h3 className="card-title">
                    <Mail className="text-cyber-cyan" size={24} />
                    TL;DR Newsletter
                  </h3>
                  <p className="card-subtitle">
                    Subscribe to our irregular newsletter — curated, high-signal security insights.
                  </p>
                </div>
                <span className="badge badge-cyan">Zero Spam • Irregular Delivery</span>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2rem', alignItems: 'center' }}>
                <div>
                  <h4 style={{ fontSize: '1.25rem', fontWeight: 800, marginBottom: '0.75rem' }}>
                    Actionable Insights for Security Leaders
                  </h4>
                  <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.7, marginBottom: '1.25rem' }}>
                    No corporate fluff, sponsor spam, or regurgitated press releases. We deliver sharp, pragmatic commentary on:
                  </p>
                  <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                    <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <CheckCircle2 size={16} color="#00e5ff" />
                      <span>Emerging threat vectors and supply chain incident teardowns</span>
                    </li>
                    <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <CheckCircle2 size={16} color="#00e5ff" />
                      <span>Open-source security tooling evaluations and implementation guides</span>
                    </li>
                    <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <CheckCircle2 size={16} color="#00e5ff" />
                      <span>Boardroom communication strategies for cyber risk</span>
                    </li>
                  </ul>
                </div>

                <div style={{ background: 'var(--bg-secondary)', padding: '2rem', borderRadius: '0.85rem', border: '1px solid var(--border-subtle)' }}>
                  {newsletterSubmitted ? (
                    <div style={{ textAlign: 'center', padding: '1.5rem 0' }}>
                      <div style={{ width: '3rem', height: '3rem', background: 'rgba(16, 185, 129, 0.15)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1rem', color: '#34d399' }}>
                        <Check size={24} />
                      </div>
                      <h5 style={{ fontSize: '1.1rem', fontWeight: 800, marginBottom: '0.5rem' }}>You're on the list!</h5>
                      <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                        Thank you for subscribing to the TL;DR Newsletter. Keep an eye on your inbox for our next issue.
                      </p>
                    </div>
                  ) : (
                    <form onSubmit={handleNewsletterSubmit}>
                      <div className="form-group">
                        <label className="form-label">Email Address</label>
                        <input
                          type="email"
                          required
                          value={newsletterEmail}
                          onChange={(e) => setNewsletterEmail(e.target.value)}
                          placeholder="ciso@company.com"
                          className="form-input"
                        />
                      </div>
                      <button type="submit" className="btn btn-cyan" style={{ width: '100%', justifyContent: 'center' }}>
                        <Mail size={16} />
                        <span>Subscribe to TL;DR</span>
                      </button>
                      <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textAlign: 'center', marginTop: '0.75rem' }}>
                        We respect your privacy. Unsubscribe at any time with one click.
                      </p>
                    </form>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tab 4: Get In Touch */}
        {activeTab === 'contact' && (
          <div>
            <div className="card">
              <div className="card-header">
                <div>
                  <h3 className="card-title">
                    <Send className="text-cyber-cyan" size={24} />
                    Get In Touch
                  </h3>
                  <p className="card-subtitle">
                    Questions or Comments? We know our clients have unique needs. Send us a message.
                  </p>
                </div>
                <span className="badge badge-cyan">Inquiry & Consultation</span>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2rem' }}>
                <div>
                  <h4 style={{ fontSize: '1.2rem', fontWeight: 800, marginBottom: '0.75rem' }}>
                    How Can We Help Your Organization?
                  </h4>
                  <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.7, marginBottom: '1.5rem' }}>
                    Whether you require strategic CISO advisory, a comprehensive risk assessment, or an independent review 
                    of your incident response readiness, our advisory team is ready to assist.
                  </p>

                  <div style={{ background: 'var(--bg-secondary)', padding: '1.25rem', borderRadius: '0.75rem', border: '1px solid var(--border-subtle)', marginBottom: '1rem' }}>
                    <div style={{ fontWeight: 700, fontSize: '0.85rem', color: 'var(--cyber-cyan)', marginBottom: '0.25rem' }}>
                      Advisory Location
                    </div>
                    <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Global Remote Advisory & On-Site Executive Engagements
                    </div>
                  </div>

                  <div style={{ background: 'var(--bg-secondary)', padding: '1.25rem', borderRadius: '0.75rem', border: '1px solid var(--border-subtle)' }}>
                    <div style={{ fontWeight: 700, fontSize: '0.85rem', color: 'var(--cyber-cyan)', marginBottom: '0.25rem' }}>
                      YouTube & Community
                    </div>
                    <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Follow our video teardowns and open-source tutorials on YouTube.
                    </div>
                  </div>
                </div>

                <div style={{ background: 'var(--bg-secondary)', padding: '1.75rem', borderRadius: '0.85rem', border: '1px solid var(--border-subtle)' }}>
                  {contactSubmitted ? (
                    <div style={{ textAlign: 'center', padding: '2rem 0' }}>
                      <div style={{ width: '3.5rem', height: '3.5rem', background: 'rgba(16, 185, 129, 0.15)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1rem', color: '#34d399' }}>
                        <Check size={28} />
                      </div>
                      <h5 style={{ fontSize: '1.2rem', fontWeight: 800, marginBottom: '0.5rem' }}>Message Transmitted</h5>
                      <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                        Thank you for reaching out, {contactName}. We have received your inquiry regarding <strong>{contactService}</strong> and will get back to you soon.
                      </p>
                    </div>
                  ) : (
                    <form onSubmit={handleContactSubmit}>
                      <div className="form-group">
                        <label className="form-label">Full Name *</label>
                        <input
                          type="text"
                          required
                          value={contactName}
                          onChange={(e) => setContactName(e.target.value)}
                          placeholder="Jane Doe"
                          className="form-input"
                        />
                      </div>

                      <div className="form-group">
                        <label className="form-label">Email Address *</label>
                        <input
                          type="email"
                          required
                          value={contactEmail}
                          onChange={(e) => setContactEmail(e.target.value)}
                          placeholder="jane@organization.com"
                          className="form-input"
                        />
                      </div>

                      <div className="form-group">
                        <label className="form-label">Organization Name</label>
                        <input
                          type="text"
                          value={contactOrg}
                          onChange={(e) => setContactOrg(e.target.value)}
                          placeholder="Acme Enterprise"
                          className="form-input"
                        />
                      </div>

                      <div className="form-group">
                        <label className="form-label">Service of Interest</label>
                        <select
                          value={contactService}
                          onChange={(e) => setContactService(e.target.value)}
                          className="form-select"
                        >
                          {servicesData.map(s => (
                            <option key={s.id} value={s.title}>{s.title}</option>
                          ))}
                          <option value="General Consultation">General Consultation / Other</option>
                        </select>
                      </div>

                      <div className="form-group">
                        <label className="form-label">Message *</label>
                        <textarea
                          required
                          value={contactMsg}
                          onChange={(e) => setContactMsg(e.target.value)}
                          placeholder="Describe your security challenge or inquiry..."
                          className="form-textarea"
                        />
                      </div>

                      <button type="submit" className="btn btn-cyan" style={{ width: '100%', justifyContent: 'center' }}>
                        <Send size={15} />
                        <span>Send Message</span>
                      </button>
                    </form>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tab 5: Azure SWA Architecture & Suitability Review */}
        {activeTab === 'architecture' && (
          <div>
            <div className="card">
              <div className="card-header">
                <div>
                  <h3 className="card-title">
                    <Server className="text-cyber-cyan" size={24} />
                    Azure Static Web Apps Suitability & Architecture Review
                  </h3>
                  <p className="card-subtitle">
                    Why migrating www.opensourceciso.com from GoDaddy to Azure Static Web Apps is a superior solution.
                  </p>
                </div>
                <span className="badge badge-green">100% Suitable</span>
              </div>

              {/* Assessment Verdict */}
              <div style={{ background: 'rgba(16, 185, 129, 0.08)', border: '1px solid rgba(16, 185, 129, 0.3)', borderRadius: '0.75rem', padding: '1.25rem', marginBottom: '2rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#34d399', fontWeight: 800, fontSize: '1.05rem', marginBottom: '0.35rem' }}>
                  <CheckCircle2 size={18} />
                  Suitability Assessment: Strongly Recommended for Production Migration
                </div>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                  The existing website (currently hosted on GoDaddy Website Builder) is a classic informational and advisory site 
                  with service descriptions, company background, newsletter capture, and contact forms. 
                  Migrating to <strong>Azure Static Web Apps (SWA)</strong> offers dramatic improvements in performance, security posture, cost, and developer agility.
                </p>
              </div>

              {/* Comparison Table */}
              <h4 style={{ fontSize: '1.1rem', fontWeight: 800, marginBottom: '0.75rem' }}>
                Architecture Comparison: GoDaddy vs. Azure Static Web Apps
              </h4>

              <div style={{ overflowX: 'auto', marginBottom: '2rem' }}>
                <table className="comparison-table">
                  <thead>
                    <tr>
                      <th>Capability</th>
                      <th>Current GoDaddy Host</th>
                      <th>Azure Static Web Apps (Target)</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>Global CDN Distribution</strong></td>
                      <td style={{ color: 'var(--text-muted)' }}>Single origin shared hosting</td>
                      <td style={{ color: '#34d399' }}>Microsoft Anycast Global Edge CDN</td>
                    </tr>
                    <tr>
                      <td><strong>Security Headers (CSP, HSTS)</strong></td>
                      <td style={{ color: '#f87171' }}>No granular control; third-party trackers</td>
                      <td style={{ color: '#34d399' }}>Full control in staticwebapp.config.json</td>
                    </tr>
                    <tr>
                      <td><strong>Hosting Cost</strong></td>
                      <td style={{ color: 'var(--text-muted)' }}>Recurring monthly subscription</td>
                      <td style={{ color: '#34d399' }}>$0/mo (Free Tier includes 100GB & SSL)</td>
                    </tr>
                    <tr>
                      <td><strong>Custom Domain & SSL</strong></td>
                      <td style={{ color: 'var(--text-muted)' }}>Manual renewals / upsells</td>
                      <td style={{ color: '#34d399' }}>Auto-renewing free managed SSL</td>
                    </tr>
                    <tr>
                      <td><strong>Deployment Pipeline</strong></td>
                      <td style={{ color: '#f87171' }}>Proprietary drag-and-drop editor</td>
                      <td style={{ color: '#34d399' }}>GitOps CI/CD with GitHub Actions</td>
                    </tr>
                    <tr>
                      <td><strong>Preview Environments</strong></td>
                      <td style={{ color: '#f87171' }}>Not available</td>
                      <td style={{ color: '#34d399' }}>Instant staging URLs on Pull Requests</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              {/* Serverless Functions Probe */}
              <div style={{ background: 'var(--bg-secondary)', padding: '1.5rem', borderRadius: '0.85rem', border: '1px solid var(--border-subtle)' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.75rem', flexWrap: 'wrap', gap: '0.5rem' }}>
                  <h4 style={{ fontSize: '1rem', fontWeight: 800, color: 'var(--cyber-cyan)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <Zap size={16} /> Serverless Backend Probe (/api/status)
                  </h4>
                  <button
                    onClick={testServerlessApi}
                    disabled={apiLoading}
                    className="btn btn-primary"
                    style={{ fontSize: '0.8rem', padding: '0.4rem 0.85rem' }}
                  >
                    {apiLoading ? 'Querying...' : 'Test Serverless API'}
                  </button>
                </div>
                <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '1rem' }}>
                  Demonstrates the Azure Functions serverless layer configured in <code>api/</code> for handling form submissions and newsletter captures.
                </p>

                {apiResponse && (
                  <div style={{ background: '#03070f', padding: '0.85rem', borderRadius: '0.5rem', border: '1px solid var(--border-subtle)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '0.5rem' }}>
                      <span>Status: <strong style={{ color: '#34d399' }}>{apiResponse.status}</strong></span>
                      <span>Source: {apiResponse.source}</span>
                    </div>
                    <pre style={{ margin: 0, padding: 0, background: 'transparent', fontSize: '0.75rem', color: '#94a3b8' }}>
                      {JSON.stringify(apiResponse, null, 2)}
                    </pre>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="footer">
        <div className="container footer-inner">
          <div>
            <div style={{ fontWeight: 800, color: '#ffffff', marginBottom: '0.25rem', fontSize: '1rem' }}>
              The Open Source CISO
            </div>
            <div>Securing Your Digital World • Executive Advisory & Community Governance</div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>
              Copyright © 2026 The Open Source CISO - All Rights Reserved. Hosted on Azure Static Web Apps.
            </div>
          </div>

          <div className="footer-links">
            <button onClick={() => setActiveTab('services')} style={{ background: 'transparent', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer', fontFamily: 'inherit', fontSize: 'inherit' }}>
              Our Services
            </button>
            <button onClick={() => setActiveTab('about')} style={{ background: 'transparent', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer', fontFamily: 'inherit', fontSize: 'inherit' }}>
              About Us
            </button>
            <button onClick={() => setActiveTab('newsletter')} style={{ background: 'transparent', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer', fontFamily: 'inherit', fontSize: 'inherit' }}>
              TL;DR Newsletter
            </button>
            <button onClick={() => setActiveTab('contact')} style={{ background: 'transparent', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer', fontFamily: 'inherit', fontSize: 'inherit' }}>
              Get In Touch
            </button>
            <a href="https://github.com/Open-Source-Ciso/my-public-test-site" target="_blank" rel="noreferrer">
              GitHub Repo
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
