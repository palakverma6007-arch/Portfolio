import { useState } from 'react';
import { skills } from '../data/portfolioData';
import './Skills.css';

const categoryIcons = {
  Languages: '{ }',
  Frameworks: '⚡',
  'Developer Tools': '🛠',
  Libraries: '📦',
};

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState(null);

  const displayed = activeCategory
    ? skills.filter((s) => s.category === activeCategory)
    : skills;

  return (
    <section id="skills" className="section skills">
      <div className="container">
        <div className="section-header reveal">
          <p className="section-tag">
            <span aria-hidden="true">⚙️</span> Technical Skills
          </p>
          <h2 className="section-title">
            Tools &amp; <span>Technologies</span>
          </h2>
          <p className="section-subtitle">
            A curated set of languages, frameworks, and tools I work with regularly.
          </p>
        </div>

        {/* Category Filter */}
        <div className="skills__filters reveal" role="group" aria-label="Filter skills by category">
          <button
            className={`skills__filter-btn ${activeCategory === null ? 'skills__filter-btn--active' : ''}`}
            onClick={() => setActiveCategory(null)}
            aria-pressed={activeCategory === null}
          >
            All
          </button>
          {skills.map((s) => (
            <button
              key={s.category}
              className={`skills__filter-btn ${activeCategory === s.category ? 'skills__filter-btn--active' : ''}`}
              onClick={() => setActiveCategory(activeCategory === s.category ? null : s.category)}
              aria-pressed={activeCategory === s.category}
            >
              <span aria-hidden="true">{categoryIcons[s.category]}</span>
              {s.category}
            </button>
          ))}
        </div>

        {/* Skills Grid */}
        <div className="skills__grid">
          {displayed.map((group, i) => (
            <div key={group.category} className={`skills__card card reveal reveal-delay-${(i % 4) + 1}`}>
              <div className="skills__card-header">
                <span className="skills__card-icon" aria-hidden="true">
                  {categoryIcons[group.category]}
                </span>
                <h3 className="skills__card-title">{group.category}</h3>
                <span className="skills__card-count">{group.items.length}</span>
              </div>
              <div className="skills__badges">
                {group.items.map((item) => (
                  <span key={item} className="tech-badge">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Bottom note */}
        <p className="skills__note reveal">
          <span aria-hidden="true">📚</span> Continuously expanding my skill set through hands-on projects and coursework.
        </p>
      </div>
    </section>
  );
}
