import { useState } from 'react';
import {
  Trophy,
  Users,
  Calendar,
  Music,
  Cloud,
  ExternalLink,
  CheckCircle2,
  GitBranch,
  Zap,
  Radio,
  MapPin,
  Clock,
  Sparkles,
  ChevronDown,
  ChevronUp,
  Award
} from 'lucide-react';

interface Player {
  number: number;
  name: string;
  position: 'Goalkeeper' | 'Defender' | 'Midfielder' | 'Forward';
  nationality: string;
  flag: string;
  appearances: number;
  goals: number;
  highlight: string;
}

const squadData: Player[] = [
  {
    number: 1,
    name: 'Kasper Schmeichel',
    position: 'Goalkeeper',
    nationality: 'Denmark',
    flag: '🇩🇰',
    appearances: 28,
    goals: 0,
    highlight: 'Premier League winner with immense European experience in goal.'
  },
  {
    number: 2,
    name: 'Alistair Johnston',
    position: 'Defender',
    nationality: 'Canada',
    flag: '🇨🇦',
    appearances: 64,
    goals: 5,
    highlight: 'Tenacious right-back and fan favorite with relentless work rate.'
  },
  {
    number: 20,
    name: 'Cameron Carter-Vickers',
    position: 'Defender',
    nationality: 'USA',
    flag: '🇺🇸',
    appearances: 112,
    goals: 6,
    highlight: 'The defensive bedrock at the heart of the Celtic backline.'
  },
  {
    number: 3,
    name: 'Greg Taylor',
    position: 'Defender',
    nationality: 'Scotland',
    flag: '🏴󠁧󠁢󠁳󠁣󠁴󠁿',
    appearances: 178,
    goals: 8,
    highlight: 'Inverted full-back offering tactical intelligence and defensive grit.'
  },
  {
    number: 42,
    name: 'Callum McGregor',
    position: 'Midfielder',
    nationality: 'Scotland',
    flag: '🏴󠁧󠁢󠁳󠁣󠁴󠁿',
    appearances: 485,
    goals: 68,
    highlight: 'Club Captain, serial winner, and midfield heartbeat of the Bhoys.'
  },
  {
    number: 41,
    name: 'Reo Hatate',
    position: 'Midfielder',
    nationality: 'Japan',
    flag: '🇯🇵',
    appearances: 96,
    goals: 20,
    highlight: 'Dynamic playmaker with vision, technique, and long-range shooting.'
  },
  {
    number: 27,
    name: 'Arne Engels',
    position: 'Midfielder',
    nationality: 'Belgium',
    flag: '🇧🇪',
    appearances: 22,
    goals: 5,
    highlight: 'Record signing with exceptional dead-ball delivery and physical presence.'
  },
  {
    number: 28,
    name: 'Paulo Bernardo',
    position: 'Midfielder',
    nationality: 'Portugal',
    flag: '🇵🇹',
    appearances: 44,
    goals: 6,
    highlight: 'Portuguese youth international with composure and derby-day pedigree.'
  },
  {
    number: 8,
    name: 'Kyogo Furuhashi',
    position: 'Forward',
    nationality: 'Japan',
    flag: '🇯🇵',
    appearances: 148,
    goals: 82,
    highlight: 'Lethal marksman with electric movement and iconic cup-final doubles.'
  },
  {
    number: 38,
    name: 'Daizen Maeda',
    position: 'Forward',
    nationality: 'Japan',
    flag: '🇯🇵',
    appearances: 125,
    goals: 34,
    highlight: 'Unmatched pressing machine who terrorizes opposition full-backs.'
  },
  {
    number: 10,
    name: 'Nicolas Kühn',
    position: 'Forward',
    nationality: 'Germany',
    flag: '🇩🇪',
    appearances: 36,
    goals: 16,
    highlight: 'Electrifying winger with explosive pace, direct dribbling, and key goals.'
  },
  {
    number: 49,
    name: 'James Forrest',
    position: 'Forward',
    nationality: 'Scotland',
    flag: '🏴󠁧󠁢󠁳󠁣󠁴󠁿',
    appearances: 502,
    goals: 108,
    highlight: 'One-club legend with over 20 major trophies in green and white.'
  }
];

const songsData = [
  {
    id: 'ynwa',
    title: "You'll Never Walk Alone",
    desc: 'The iconic anthem sung passionately from the Parkhead terraces on European nights.',
    lyrics: `When you walk through a storm, hold your head up high
And don't be afraid of the dark.
At the end of a storm, there's a golden sky
And the sweet silver song of a lark.

Walk on through the wind, walk on through the rain,
Though your dreams be tossed and blown...
Walk on, walk on, with hope in your heart,
And you'll never walk alone!
You'll never walk alone!`
  },
  {
    id: 'celtic-song',
    title: 'The Celtic Song (Hail! Hail!)',
    desc: 'Recorded by Glen Daly in 1961, played as the team takes the pitch at Celtic Park.',
    lyrics: `Hail, Hail, the Celts are here,
What the hell do we care,
What the hell do we care?
Hail, Hail, the Celts are here,
What the hell do we care now?

For it's a grand old team to play for,
For it's a grand old team to see,
And if you know your history,
It's enough to make your heart go wo-o-o-oh!
We don't care if we win, lose or draw,
What the hell do we care?
For we only know that there's gonna be a show,
And the Glasgow Celtic will be there!`
  },
  {
    id: 'lisbon',
    title: 'In the Heat of Lisbon',
    desc: 'Honouring the 11 local men who conquered Europe under Jock Stein on May 25, 1967.',
    lyrics: `In the heat of Lisbon,
The fans came in their thousands,
To see the Bhoys become the Champions of Europe!

With Simpson, Craig and Gemmell,
Murdoch, McNeill and Clark,
Johnstone, Wallace, Chalmers,
Auld and Bobby Lennox!

They came from 30 miles of Glasgow cross,
To play the game the Celtic way,
And bring the Big Cup home to Paradise!`
  },
  {
    id: 'willie-maley',
    title: 'The Willie Maley Song',
    desc: 'Chronicles the triumphs of Celtic managers and players across more than a century.',
    lyrics: `Now Willie Maley told his tale,
Associates by the score,
Kings sprung up in every land,
And each the Celtic wore!

And they gave us James McGrory and Paul McStay,
Charlie Gallagher, John Hughes, and Bobby Lennox too!
And they played the game with passion,
In the famous Green and White!`
  }
];

export default function App() {
  const [activeTab, setActiveTab] = useState<'matchday' | 'squad' | 'trophies' | 'chants' | 'pipeline'>('matchday');
  const [squadFilter, setSquadFilter] = useState<'All' | 'Goalkeeper' | 'Defender' | 'Midfielder' | 'Forward'>('All');
  const [expandedSong, setExpandedSong] = useState<string | null>('ynwa');
  const [votedPlayer, setVotedPlayer] = useState<string | null>('Kyogo Furuhashi');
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

  const filteredSquad = squadFilter === 'All' 
    ? squadData 
    : squadData.filter(p => p.position === squadFilter);

  const testMatchdayApi = async () => {
    setApiLoading(true);
    setApiResponse(null);

    try {
      const res = await fetch('/api/status');
      if (!res.ok) {
        throw new Error(`HTTP ${res.status}: ${res.statusText}`);
      }
      const data = await res.json();
      setApiResponse({
        status: res.status,
        source: 'Azure Functions Serverless Endpoint',
        data
      });
    } catch (err: unknown) {
      const errorMsg = err instanceof Error ? err.message : String(err);
      setApiResponse({
        status: 'Local Dev / Fallback Mode',
        source: 'Matchday Serverless Probe',
        error: errorMsg,
        sampleMatchdayPayload: {
          club: 'Celtic Football Club',
          stadium: 'Celtic Park (Paradise), Glasgow',
          capacity: 60411,
          nextFixture: {
            opponent: 'Aberdeen FC',
            competition: 'Scottish Premiership',
            date: 'Saturday, 15:00 GMT',
            venue: 'Celtic Park (Home)'
          },
          leaguePosition: 1,
          form: ['W', 'W', 'W', 'W', 'D'],
          cloudRuntime: 'Azure Functions v4 (Node.js 22 LTS)',
          deploymentMethod: 'GitHub Actions Automated CI/CD'
        }
      });
    } finally {
      setApiLoading(false);
    }
  };

  return (
    <div className="bg-stadium-pattern min-h-screen">
      {/* Green & White Hoops Strip */}
      <div className="hoops-strip"></div>

      {/* Header */}
      <header className="header">
        <div className="container header-inner">
          <div className="brand">
            <div className="crest-icon">
              {/* Four leaf clover */}
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <circle cx="8" cy="8" r="4.5" fill="#FFFFFF"/>
                <circle cx="16" cy="8" r="4.5" fill="#FFFFFF"/>
                <circle cx="8" cy="16" r="4.5" fill="#FFFFFF"/>
                <circle cx="16" cy="16" r="4.5" fill="#FFFFFF"/>
                <path d="M12 12 Q14 20 18 22" stroke="#FFD700" strokeWidth="2.5" strokeLinecap="round"/>
              </svg>
            </div>
            <div className="brand-text">
              <h1>
                The Celtic Way
                <span className="badge badge-celtic">
                  <span className="pulse-dot"></span>
                  Fan Hub
                </span>
              </h1>
              <p>Celtic FC • A Club Like No Other • Est. 1887</p>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <span className="badge badge-azure" style={{ display: 'none', minWidth: '0' }}>
              <Cloud size={13} />
              <span>{clientInfo.isAzure ? 'Azure Edge Live' : 'Azure SWA Ready'}</span>
            </span>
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
              href="https://www.celticfc.com"
              target="_blank"
              rel="noreferrer"
              className="btn btn-celtic"
            >
              <span>Official Site</span>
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
            <Sparkles size={14} color="#ffd700" />
            <span>Welcome to Paradise — The Ultimate Celtic FC Digital Hub</span>
          </div>

          <h2 className="hero-title">
            Hail Hail! Welcome to <br />
            <span className="text-gold-gradient">The Celtic FC Fan Hub</span>
          </h2>

          <p className="hero-subtitle">
            The beating digital heart of the Glasgow Celtic community. Follow matchday fixtures, explore the 
            first team squad, relive the 1967 Lisbon Lions triumph, and celebrate the songs of Paradise — 
            continuously deployed to Microsoft Azure via GitHub Actions.
          </p>

          {/* Matchday Highlights Bar */}
          <div className="matchday-bar">
            <div className="match-info-group">
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Radio className="text-celtic-gold animate-pulse" size={20} />
                <span className="badge badge-gold">NEXT FIXTURE</span>
              </div>
              <div className="match-team">
                <span>Celtic FC</span>
                <span className="match-vs">VS</span>
                <span>Aberdeen FC</span>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', flexWrap: 'wrap' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }} className="match-meta">
                <MapPin size={15} color="#34d399" />
                <span>Celtic Park (Paradise)</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }} className="match-meta">
                <Clock size={15} color="#ffd700" />
                <span>Saturday • 15:00 GMT</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }} className="match-meta">
                <Trophy size={15} color="#38bdf8" />
                <span>Scottish Premiership</span>
              </div>
            </div>
          </div>

          {/* Historic Stats Grid */}
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-icon">
                <Trophy size={18} />
              </div>
              <div className="stat-number">54</div>
              <div className="stat-title">League Titles</div>
              <div className="stat-desc">Dominant force in Scottish football</div>
            </div>

            <div className="stat-card">
              <div className="stat-icon">
                <Award size={18} />
              </div>
              <div className="stat-number">42</div>
              <div className="stat-title">Scottish Cups</div>
              <div className="stat-desc">All-time national record holders</div>
            </div>

            <div className="stat-card">
              <div className="stat-icon">
                <Sparkles size={18} />
              </div>
              <div className="stat-number">1967</div>
              <div className="stat-title">Lisbon Lions</div>
              <div className="stat-desc">First British club to win European Cup</div>
            </div>

            <div className="stat-card">
              <div className="stat-icon">
                <Users size={18} />
              </div>
              <div className="stat-number">60,411</div>
              <div className="stat-title">Paradise Capacity</div>
              <div className="stat-desc">One of world football's best atmospheres</div>
            </div>
          </div>
        </section>

        {/* Navigation Tabs */}
        <div className="tabs-container">
          <nav className="tabs-nav">
            <button
              onClick={() => setActiveTab('matchday')}
              className={`tab-btn ${activeTab === 'matchday' ? 'active' : ''}`}
            >
              <Calendar size={16} />
              <span>Matchday Centre</span>
            </button>
            <button
              onClick={() => setActiveTab('squad')}
              className={`tab-btn ${activeTab === 'squad' ? 'active' : ''}`}
            >
              <Users size={16} />
              <span>First Team Squad</span>
            </button>
            <button
              onClick={() => setActiveTab('trophies')}
              className={`tab-btn ${activeTab === 'trophies' ? 'active' : ''}`}
            >
              <Trophy size={16} />
              <span>Trophy Room & Lisbon 1967</span>
            </button>
            <button
              onClick={() => setActiveTab('chants')}
              className={`tab-btn ${activeTab === 'chants' ? 'active' : ''}`}
            >
              <Music size={16} />
              <span>Paradise Anthems & Songs</span>
            </button>
            <button
              onClick={() => setActiveTab('pipeline')}
              className={`tab-btn ${activeTab === 'pipeline' ? 'active' : ''}`}
            >
              <Cloud size={16} />
              <span>Azure CI/CD Automation</span>
            </button>
          </nav>
        </div>

        {/* Tab 1: Matchday Centre */}
        {activeTab === 'matchday' && (
          <div>
            <div className="card">
              <div className="card-header">
                <div>
                  <h3 className="card-title">
                    <Calendar className="text-celtic-gold" size={22} />
                    Matchday Centre & Form Guide
                  </h3>
                  <p className="card-subtitle">
                    Live match tracking, upcoming clashes, recent results, and fan poll for the Bhoys.
                  </p>
                </div>
                <span className="badge badge-gold">Matchday 26</span>
              </div>

              {/* Recent Results Grid */}
              <div style={{ marginBottom: '2rem' }}>
                <h4 style={{ fontSize: '0.95rem', fontWeight: 700, marginBottom: '0.85rem', color: 'var(--text-secondary)' }}>
                  RECENT RESULTS (LAST 5 MATCHES)
                </h4>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '0.75rem' }}>
                  <div style={{ background: 'var(--bg-secondary)', padding: '1rem', borderRadius: '0.65rem', border: '1px solid var(--border-subtle)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '0.35rem' }}>
                      <span>Premiership</span>
                      <span style={{ color: '#34d399', fontWeight: 700 }}>WIN</span>
                    </div>
                    <div style={{ fontWeight: 800, fontSize: '0.95rem' }}>Celtic 3 - 0 Rangers</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Maeda, Kyogo, McGregor</div>
                  </div>

                  <div style={{ background: 'var(--bg-secondary)', padding: '1rem', borderRadius: '0.65rem', border: '1px solid var(--border-subtle)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '0.35rem' }}>
                      <span>Champions League</span>
                      <span style={{ color: '#34d399', fontWeight: 700 }}>WIN</span>
                    </div>
                    <div style={{ fontWeight: 800, fontSize: '0.95rem' }}>Celtic 5 - 1 Bratislava</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Scales, Furuhashi, Engels, Maeda, Idah</div>
                  </div>

                  <div style={{ background: 'var(--bg-secondary)', padding: '1rem', borderRadius: '0.65rem', border: '1px solid var(--border-subtle)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '0.35rem' }}>
                      <span>Premiership</span>
                      <span style={{ color: '#34d399', fontWeight: 700 }}>WIN</span>
                    </div>
                    <div style={{ fontWeight: 800, fontSize: '0.95rem' }}>St Johnstone 0 - 6 Celtic</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Kyogo (2), Bernardo, McGregor, Maeda, Idah</div>
                  </div>

                  <div style={{ background: 'var(--bg-secondary)', padding: '1rem', borderRadius: '0.65rem', border: '1px solid var(--border-subtle)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '0.35rem' }}>
                      <span>Premiership</span>
                      <span style={{ color: '#fbbf24', fontWeight: 700 }}>DRAW</span>
                    </div>
                    <div style={{ fontWeight: 800, fontSize: '0.95rem' }}>Celtic 2 - 2 Aberdeen</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Hatate, Kyogo</div>
                  </div>
                </div>
              </div>

              {/* Fan Poll Box */}
              <div className="poll-box">
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
                  <div>
                    <h4 style={{ fontSize: '1.05rem', fontWeight: 800, color: 'var(--celtic-gold)' }}>
                      Fan Vote: Player of the Month
                    </h4>
                    <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Cast your vote for Celtic's top performer this month.
                    </p>
                  </div>
                  <span className="badge badge-celtic">Live Fan Poll</span>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '0.75rem', marginTop: '1rem' }}>
                  {[
                    { name: 'Kyogo Furuhashi', votes: '44%', role: 'Clinical goals in big games' },
                    { name: 'Nicolas Kühn', votes: '31%', role: 'Electrifying Champions League form' },
                    { name: 'Callum McGregor', votes: '15%', role: 'Captain leading from the front' },
                    { name: 'Daizen Maeda', votes: '10%', role: 'Incredible work rate and pressing' }
                  ].map((cand) => (
                    <div
                      key={cand.name}
                      onClick={() => setVotedPlayer(cand.name)}
                      className={`poll-option ${votedPlayer === cand.name ? 'selected' : ''}`}
                    >
                      <div>
                        <div style={{ fontWeight: 800, fontSize: '0.9rem' }}>{cand.name}</div>
                        <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>{cand.role}</div>
                      </div>
                      <div style={{ textAlign: 'right' }}>
                        <span style={{ fontWeight: 800, color: votedPlayer === cand.name ? 'var(--celtic-gold)' : '#34d399' }}>
                          {cand.votes}
                        </span>
                        {votedPlayer === cand.name && (
                          <div style={{ fontSize: '0.65rem', color: 'var(--celtic-gold)' }}>Your Vote ✓</div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: First Team Squad */}
        {activeTab === 'squad' && (
          <div>
            <div className="card">
              <div className="card-header">
                <div>
                  <h3 className="card-title">
                    <Users className="text-celtic-gold" size={22} />
                    Celtic FC First Team Squad (2024/2025)
                  </h3>
                  <p className="card-subtitle">
                    The Champions of Scotland managed by Brendan Rodgers.
                  </p>
                </div>
                <span className="badge badge-celtic">{filteredSquad.length} Players</span>
              </div>

              {/* Position Filter Chips */}
              <div className="squad-filter-bar">
                {(['All', 'Goalkeeper', 'Defender', 'Midfielder', 'Forward'] as const).map((pos) => (
                  <button
                    key={pos}
                    onClick={() => setSquadFilter(pos)}
                    className={`filter-chip ${squadFilter === pos ? 'active' : ''}`}
                  >
                    {pos}
                  </button>
                ))}
              </div>

              {/* Players Grid */}
              <div className="squad-grid">
                {filteredSquad.map((player) => (
                  <div key={player.number} className="player-card">
                    <div className="player-top">
                      <span className="player-number">#{player.number}</span>
                      <span className="player-pos-badge">{player.position}</span>
                    </div>

                    <div className="player-name">{player.name}</div>
                    <div className="player-nation">
                      <span>{player.flag}</span> {player.nationality}
                    </div>

                    <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '1rem', lineHeight: 1.4 }}>
                      {player.highlight}
                    </p>

                    <div className="player-stats">
                      <div>
                        <span style={{ color: 'var(--text-muted)' }}>Apps: </span>
                        <strong>{player.appearances}</strong>
                      </div>
                      <div>
                        <span style={{ color: 'var(--text-muted)' }}>Goals: </span>
                        <strong style={{ color: 'var(--celtic-gold)' }}>{player.goals}</strong>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Tab 3: Trophy Room & Lisbon 1967 */}
        {activeTab === 'trophies' && (
          <div>
            <div className="card">
              <div className="card-header">
                <div>
                  <h3 className="card-title">
                    <Trophy className="text-celtic-gold" size={22} />
                    The Celtic Trophy Room & Lisbon 1967
                  </h3>
                  <p className="card-subtitle">
                    Over 117 major trophies won in a storied history of glory and pride.
                  </p>
                </div>
                <span className="badge badge-gold">117+ Major Honours</span>
              </div>

              {/* Trophy Grid */}
              <div className="trophies-grid">
                {/* Lisbon Lions European Cup */}
                <div className="trophy-card featured">
                  <div className="trophy-icon-wrap">
                    <Trophy size={28} />
                  </div>
                  <div className="trophy-count">1967</div>
                  <div className="trophy-title">European Cup (Champions League)</div>
                  <p className="trophy-desc">
                    The Lisbon Lions defeated Helenio Herrera's Inter Milan 2-1 on May 25, 1967 in Lisbon. 
                    Every single member of the squad was born within 30 miles of Celtic Park.
                  </p>
                </div>

                {/* League Championships */}
                <div className="trophy-card">
                  <div className="trophy-icon-wrap">
                    <Award size={28} />
                  </div>
                  <div className="trophy-count">54</div>
                  <div className="trophy-title">Scottish League Championships</div>
                  <p className="trophy-desc">
                    Including iconic Nine-In-A-Row streaks (1965–1974 and 2011–2020).
                  </p>
                </div>

                {/* Scottish Cups */}
                <div className="trophy-card">
                  <div className="trophy-icon-wrap">
                    <Trophy size={28} />
                  </div>
                  <div className="trophy-count">42</div>
                  <div className="trophy-title">Scottish Cups</div>
                  <p className="trophy-desc">
                    All-time world record holders in the world's oldest national football trophy.
                  </p>
                </div>

                {/* Scottish League Cups */}
                <div className="trophy-card">
                  <div className="trophy-icon-wrap">
                    <Award size={28} />
                  </div>
                  <div className="trophy-count">21</div>
                  <div className="trophy-title">Scottish League Cups</div>
                  <p className="trophy-desc">
                    Decades of dominance with thrilling final victories at Hampden Park.
                  </p>
                </div>
              </div>

              {/* The Lisbon Lions Legend */}
              <div style={{ marginTop: '2rem', background: 'var(--bg-secondary)', padding: '1.5rem', borderRadius: '0.85rem', border: '1px solid var(--border-subtle)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.75rem' }}>
                  <Sparkles size={20} color="#ffd700" />
                  <h4 style={{ fontSize: '1.15rem', fontWeight: 800, color: 'var(--celtic-gold)' }}>
                    The Lisbon Lions: Immortalized Forever
                  </h4>
                </div>
                <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: '1rem' }}>
                  On May 25, 1967, Jock Stein guided Celtic to a 2-1 victory over Inter Milan in Lisbon's Estádio Nacional. 
                  Tommy Gemmell and Stevie Chalmers scored the historic goals. Celtic became the <strong>first British club 
                  to win the European Cup</strong>, completing a quintuple of trophies that season (European Cup, League, 
                  Scottish Cup, League Cup, and Glasgow Cup), scoring 196 goals across all competitions!
                </p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', fontSize: '0.8rem', color: 'var(--celtic-gold)' }}>
                  <span>Ronnie Simpson</span> • 
                  <span>Jim Craig</span> • 
                  <span>Tommy Gemmell</span> • 
                  <span>Bobby Murdoch</span> • 
                  <span>Billy McNeill (C)</span> • 
                  <span>John Clark</span> • 
                  <span>Jimmy Johnstone</span> • 
                  <span>Willie Wallace</span> • 
                  <span>Stevie Chalmers</span> • 
                  <span>Bertie Auld</span> • 
                  <span>Bobby Lennox</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tab 4: Songs & Anthems */}
        {activeTab === 'chants' && (
          <div>
            <div className="card">
              <div className="card-header">
                <div>
                  <h3 className="card-title">
                    <Music className="text-celtic-gold" size={22} />
                    Songs & Anthems of Paradise
                  </h3>
                  <p className="card-subtitle">
                    The legendary soundtrack of Celtic Park — click each song to reveal full lyrics.
                  </p>
                </div>
                <span className="badge badge-celtic">4 Terraces Anthems</span>
              </div>

              {songsData.map((song) => {
                const isExpanded = expandedSong === song.id;
                return (
                  <div key={song.id} className="song-card">
                    <div
                      onClick={() => setExpandedSong(isExpanded ? null : song.id)}
                      className="song-header"
                    >
                      <div>
                        <div className="song-title">
                          <Music size={17} />
                          <span>{song.title}</span>
                        </div>
                        <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '0.2rem' }}>
                          {song.desc}
                        </div>
                      </div>
                      <button className="copy-btn" style={{ padding: '0.4rem 0.6rem' }}>
                        {isExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                      </button>
                    </div>

                    {isExpanded && (
                      <div className="song-lyrics">
                        {song.lyrics}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Tab 5: Azure CI/CD Automation & Matchday API */}
        {activeTab === 'pipeline' && (
          <div>
            <div className="card">
              <div className="card-header">
                <div>
                  <h3 className="card-title">
                    <Cloud className="text-celtic-gold" size={22} />
                    Azure Static Web Apps & GitHub Actions Automation
                  </h3>
                  <p className="card-subtitle">
                    How this Celtic FC Fan Hub is continuously built and deployed to Microsoft Azure.
                  </p>
                </div>
                <div className="pipeline-status-badge">
                  <CheckCircle2 size={16} />
                  <span>CI/CD Pipeline Automated</span>
                </div>
              </div>

              {/* Automation Explainer */}
              <div style={{ background: 'var(--bg-secondary)', padding: '1.25rem', borderRadius: '0.75rem', border: '1px solid var(--border-subtle)', marginBottom: '1.5rem' }}>
                <h4 style={{ fontSize: '1rem', fontWeight: 800, color: 'var(--celtic-gold)', marginBottom: '0.5rem' }}>
                  Automation in Action: Seamless Content Transformation
                </h4>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                  You just requested changing the entire objective of this project to a Celtic FC Fan Hub. 
                  When this commit is pushed to GitHub, the <code>.github/workflows/azure-static-web-apps.yml</code> 
                  workflow automatically triggers:
                </p>
                <ol style={{ paddingLeft: '1.25rem', marginTop: '0.5rem', fontSize: '0.82rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                  <li><strong>Checks out repository:</strong> Pulls latest code from GitHub.</li>
                  <li><strong>Lints & compiles:</strong> Runs <code>npm run lint</code> and <code>npm run build</code> into <code>dist/</code>.</li>
                  <li><strong>Packages serverless API:</strong> Discovers functions in <code>api/</code>.</li>
                  <li><strong>Deploys to Azure SWA:</strong> Uploads assets to Microsoft Anycast Edge CDN nodes globally with zero downtime.</li>
                </ol>
              </div>

              {/* Matchday API Serverless Tester */}
              <div style={{ background: 'var(--bg-secondary)', padding: '1.25rem', borderRadius: '0.75rem', border: '1px solid var(--border-subtle)' }}>
                <h4 style={{ fontSize: '1rem', fontWeight: 800, color: '#38bdf8', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <Zap size={16} /> Serverless Function Probe: /api/status
                </h4>
                <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '1rem' }}>
                  Test the Azure Functions serverless backend that powers dynamic matchday data for the Celtic Fan Hub.
                </p>

                <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center', marginBottom: '1rem' }}>
                  <button
                    onClick={testMatchdayApi}
                    disabled={apiLoading}
                    className="btn btn-celtic"
                    style={{ fontSize: '0.8rem', padding: '0.45rem 1rem' }}
                  >
                    <Zap size={14} />
                    <span>{apiLoading ? 'Invoking Serverless...' : 'Test Matchday API'}</span>
                  </button>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                    Endpoint: <code>/api/status</code> (Zero-CORS SWA Proxy)
                  </span>
                </div>

                {apiResponse && (
                  <div style={{ background: '#030b06', padding: '0.85rem', borderRadius: '0.5rem', border: '1px solid var(--border-subtle)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '0.5rem' }}>
                      <span>Status: <strong style={{ color: '#34d399' }}>{apiResponse.status}</strong></span>
                      <span>Source: {apiResponse.source}</span>
                    </div>
                    <pre style={{ margin: 0, padding: 0, background: 'transparent', fontSize: '0.75rem', color: '#b2dec7' }}>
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
            <div style={{ fontWeight: 800, color: 'var(--celtic-gold)', marginBottom: '0.25rem', fontSize: '1rem' }}>
              The Celtic Way | Celtic FC Fan Hub
            </div>
            <div>A Club Like No Other • Est. 1887 • Celtic Park, Glasgow G40 3RE</div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>
              Deployed with GitHub Actions to Microsoft Azure Static Web Apps
            </div>
          </div>

          <div className="footer-links">
            <a href="https://www.celticfc.com" target="_blank" rel="noreferrer">Official Club Site</a>
            <a href="https://learn.microsoft.com/azure/static-web-apps/" target="_blank" rel="noreferrer">Azure SWA</a>
            <a href="https://github.com/Open-Source-Ciso/my-public-test-site" target="_blank" rel="noreferrer">GitHub Repo</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
