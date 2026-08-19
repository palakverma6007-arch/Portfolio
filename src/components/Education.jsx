import { education } from '../data/portfolioData';
import './Education.css';

export default function Education() {
  return (
    <section id="education" className="section education">
      <div className="container">
        <div className="section-header reveal">
          <p className="section-tag">
            <span aria-hidden="true">🎓</span> Education
          </p>
          <h2 className="section-title">
            Academic <span>Journey</span>
          </h2>
          <p className="section-subtitle">
            My educational background in Computer Science and Engineering.
          </p>
        </div>

        <div className="education__timeline">
          {education.map((edu, i) => (
            <div
              key={edu.institution}
              className={`education__item reveal reveal-delay-${i + 1}`}
            >
              {/* Timeline Connector */}
              <div className="education__connector" aria-hidden="true">
                <div className={`education__dot ${edu.current ? 'education__dot--current' : ''}`} />
                {i < education.length - 1 && <div className="education__line" />}
              </div>

              {/* Card */}
              <div className={`education__card card ${edu.current ? 'education__card--current' : ''}`}>
                {/* Duration badge */}
                <div className="education__duration">
                  <CalendarIcon />
                  <span>{edu.duration}</span>
                  {edu.current && <span className="education__current-badge">Current</span>}
                </div>

                <h3 className="education__degree">{edu.degree}</h3>
                <div className="education__institution">
                  <BuildingIcon />
                  <span>{edu.institution}</span>
                </div>
                <div className="education__location">
                  <LocationIcon />
                  <span>{edu.location}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CalendarIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
      <line x1="16" y1="2" x2="16" y2="6"/>
      <line x1="8" y1="2" x2="8" y2="6"/>
      <line x1="3" y1="10" x2="21" y2="10"/>
    </svg>
  );
}

function BuildingIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2" y="3" width="8" height="18" rx="1"/>
      <rect x="14" y="8" width="8" height="13" rx="1"/>
      <path d="M6 8h.01M6 12h.01M6 16h.01M18 12h.01M18 16h.01"/>
    </svg>
  );
}

function LocationIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
      <circle cx="12" cy="10" r="3"/>
    </svg>
  );
}
