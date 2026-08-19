import { achievements } from '../data/portfolioData';
import './Achievements.css';

const icons = {
  trophy: (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M6 9H2V5h4M18 9h4V5h-4"/>
      <path d="M6 5h12v7a6 6 0 0 1-12 0V5z"/>
      <path d="M9 21h6M12 18v3"/>
    </svg>
  ),
  code: (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polyline points="16 18 22 12 16 6"/>
      <polyline points="8 6 2 12 8 18"/>
    </svg>
  ),
  download: (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
      <polyline points="7 10 12 15 17 10"/>
      <line x1="12" y1="15" x2="12" y2="3"/>
    </svg>
  ),
  star: (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
    </svg>
  ),
};

const iconColors = {
  trophy: '#fbbf24',
  code: '#6366f1',
  download: '#38bdf8',
  star: '#a78bfa',
};

export default function Achievements() {
  return (
    <section id="achievements" className="section achievements">
      <div className="container">
        <div className="section-header reveal">
          <p className="section-tag">
            <span aria-hidden="true">🏆</span> Achievements
          </p>
          <h2 className="section-title">
            Milestones &amp; <span>Impact</span>
          </h2>
          <p className="section-subtitle">
            Key highlights from hackathons, open-source contributions, and competitive coding.
          </p>
        </div>

        {/* Stats Row */}
        <div className="achievements__stats">
          {achievements.map((a, i) => (
            <div
              key={a.label}
              className={`achievements__stat-card reveal reveal-delay-${i + 1}`}
            >
              <div
                className="achievements__stat-icon"
                style={{ color: iconColors[a.icon], background: `${iconColors[a.icon]}18`, borderColor: `${iconColors[a.icon]}30` }}
              >
                {icons[a.icon]}
              </div>
              <div className="achievements__stat-number" style={{ color: iconColors[a.icon] }}>
                {a.stat}
              </div>
              <div className="achievements__stat-label">{a.label}</div>
              <p className="achievements__stat-desc">{a.description}</p>
            </div>
          ))}
        </div>

        {/* Hackathon Highlight */}
        <div className="achievements__highlight reveal">
          <div className="achievements__highlight-inner">
            <div className="achievements__highlight-icon" aria-hidden="true">🏆</div>
            <div className="achievements__highlight-content">
              <h3 className="achievements__highlight-title">GUVI Hackathon — 4th Position</h3>
              <p className="achievements__highlight-desc">
                Competed in the GUVI Hackathon and secured <strong>4th place</strong> out of all participants by developing a functional <strong>Resume Skill Extractor</strong> — a tool that intelligently parses resumes and identifies key technical and soft skills.
              </p>
            </div>
          </div>
        </div>

        {/* Coding Platforms */}
        <div className="achievements__platforms reveal">
          <h3 className="achievements__platforms-title">Competitive Coding Platforms</h3>
          <div className="achievements__platforms-grid">
            {['LeetCode', 'CodeChef', 'HackerRank'].map((platform) => (
              <div key={platform} className="achievements__platform-card">
                <span className="achievements__platform-dot" aria-hidden="true" />
                <span>{platform}</span>
              </div>
            ))}
          </div>
          <p className="achievements__platforms-note">
            100+ problems solved across all three platforms combined.
          </p>
        </div>
      </div>
    </section>
  );
}
