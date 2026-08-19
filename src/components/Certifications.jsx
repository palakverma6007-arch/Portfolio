import { certifications } from '../data/portfolioData';
import './Certifications.css';

const iconMap = {
  database: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <ellipse cx="12" cy="5" rx="9" ry="3"/>
      <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/>
      <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/>
    </svg>
  ),
  puzzle: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/>
      <line x1="7" y1="7" x2="7.01" y2="7"/>
    </svg>
  ),
  js: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <rect width="24" height="24" rx="4" fill="none"/>
      <text x="3" y="18" fontSize="13" fontWeight="bold" fontFamily="monospace" fill="currentColor">JS</text>
    </svg>
  ),
  ai: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="3"/>
      <path d="M12 1v4M12 19v4M4.22 4.22l2.83 2.83M16.95 16.95l2.83 2.83M1 12h4M19 12h4M4.22 19.78l2.83-2.83M16.95 7.05l2.83-2.83"/>
    </svg>
  ),
};

const iconColors = {
  database: '#38bdf8',
  puzzle: '#6366f1',
  js: '#fbbf24',
  ai: '#a78bfa',
};

export default function Certifications() {
  return (
    <section id="certifications" className="section certifications">
      <div className="container">
        <div className="section-header reveal">
          <p className="section-tag">
            <span aria-hidden="true">🎓</span> Certifications
          </p>
          <h2 className="section-title">
            Learning &amp; <span>Recognition</span>
          </h2>
          <p className="section-subtitle">
            Certified skills and workshops that complement my engineering coursework.
          </p>
        </div>

        <div className="certs__grid">
          {certifications.map((cert, i) => (
            <div
              key={cert.title}
              className={`certs__card card reveal reveal-delay-${(i % 4) + 1}`}
            >
              <div
                className="certs__card-icon"
                style={{
                  color: iconColors[cert.icon],
                  background: `${iconColors[cert.icon]}15`,
                  borderColor: `${iconColors[cert.icon]}30`,
                }}
              >
                {iconMap[cert.icon]}
              </div>
              <div className="certs__card-body">
                <h3 className="certs__card-title">{cert.title}</h3>
                <div className="certs__card-meta">
                  <span className="certs__issuer">{cert.issuer}</span>
                  {cert.date && (
                    <>
                      <span className="certs__sep" aria-hidden="true">·</span>
                      <span className="certs__date">{cert.date}</span>
                    </>
                  )}
                </div>
              </div>
              <div className="certs__card-badge" aria-label="Verified">
                <CheckBadgeIcon />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CheckBadgeIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
      <polyline points="9 12 11 14 15 10"/>
    </svg>
  );
}
