import { personal } from '../data/portfolioData';
import './About.css';

const quickFacts = [
  { label: 'Institution', value: 'ABES Engineering College' },
  { label: 'Degree', value: 'B.Tech — CSE (2025–2029)' },
  { label: 'Location', value: 'Ghaziabad, UP, India' },
  { label: 'Focus', value: 'Full-Stack Development' },
];

export default function About() {
  const paragraphs = personal.about.split('\n\n');

  return (
    <section id="about" className="section about">
      <div className="container">
        <div className="section-header reveal">
          <p className="section-tag">
            <span aria-hidden="true">👋</span> About Me
          </p>
          <h2 className="section-title">
            Crafting software, <span>one line at a time.</span>
          </h2>
        </div>

        <div className="about__grid">
          {/* Left — Avatar & Quick Facts */}
          <div className="about__left reveal">
            {/* Profile Avatar & Status */}
            <div className="about__profile" aria-hidden="true">
              <div className="about__avatar-wrap">
                <div className="about__avatar">
                  <div className="about__avatar-initials">PV</div>
                </div>
                <div className="about__avatar-ring" />
                <div className="about__avatar-glow" />
              </div>
              {/* Status badge */}
              <div className="about__status">
                <span className="about__status-dot" />
                Open to Opportunities
              </div>
            </div>

            {/* Quick facts */}
            <div className="about__facts card">
              <h3 className="about__facts-title">Quick Info</h3>
              <ul className="about__facts-list">
                {quickFacts.map((f) => (
                  <li key={f.label} className="about__fact-item">
                    <span className="about__fact-label">{f.label}</span>
                    <span className="about__fact-value">{f.value}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right — Text */}
          <div className="about__right">
            {paragraphs.map((para, i) => (
              <p key={i} className={`about__para reveal reveal-delay-${i + 1}`}>
                {para}
              </p>
            ))}

            {/* Tech highlights */}
            <div className="about__tech-wrap reveal reveal-delay-3">
              <p className="about__tech-label">Core Technologies</p>
              <div className="about__tech-badges">
                {['React', 'Flask', 'Python', 'Java', 'Node.js', 'SQL', 'PostgreSQL', 'Docker'].map((t) => (
                  <span key={t} className="tech-badge">{t}</span>
                ))}
              </div>
            </div>

            {/* CTA */}
            <div className="about__cta reveal reveal-delay-4">
              <a
                href={personal.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline"
                aria-label="View Palak's GitHub"
              >
                <GitHubIcon /> View GitHub
              </a>
              <a
                href={personal.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
                aria-label="Connect on LinkedIn"
              >
                <LinkedInIcon /> Connect on LinkedIn
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function GitHubIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/>
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
    </svg>
  );
}
