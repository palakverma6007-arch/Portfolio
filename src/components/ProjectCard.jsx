import './ProjectCard.css';

export default function ProjectCard({ project, featured = false }) {
  return (
    <article
      className={`project-card ${featured ? 'project-card--featured' : ''}`}
      aria-label={`Project: ${project.title}`}
    >
      {/* Featured badge */}
      {featured && (
        <div className="project-card__featured-badge" aria-label="Featured Project">
          ⭐ Featured Project
        </div>
      )}

      <div className="project-card__inner">
        {/* Header */}
        <div className="project-card__header">
          <div className="project-card__title-row">
            <div className="project-card__icon" aria-hidden="true">
              <CodeIcon />
            </div>
            <h3 className="project-card__title">{project.title}</h3>
          </div>
          <div className="project-card__links" aria-label="Project links">
            {project.githubUrl ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline btn-sm"
                aria-label={`View ${project.title} on GitHub`}
              >
                <GitHubIcon /> GitHub
              </a>
            ) : (
              <span className="project-card__no-link" title="Repository not public">
                <GitHubIcon /> GitHub
              </span>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary btn-sm"
                aria-label={`View ${project.title} live demo`}
              >
                <ExternalLinkIcon /> Live Demo
              </a>
            )}
          </div>
        </div>

        {/* Description */}
        <p className="project-card__description">{project.shortDescription}</p>

        {/* Features */}
        <ul className="project-card__features" aria-label="Key features">
          {project.features.map((feat, i) => (
            <li key={i} className="project-card__feature">
              <CheckIcon />
              <span>{feat}</span>
            </li>
          ))}
        </ul>

        {/* Tech Badges */}
        <div className="project-card__tech" aria-label="Technologies used">
          {project.technologies.map((tech) => (
            <span key={tech} className="tech-badge">{tech}</span>
          ))}
        </div>
      </div>
    </article>
  );
}

function CodeIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="16 18 22 12 16 6"/>
      <polyline points="8 6 2 12 8 18"/>
    </svg>
  );
}

function GitHubIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/>
    </svg>
  );
}

function ExternalLinkIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
      <polyline points="15 3 21 3 21 9"/>
      <line x1="10" y1="14" x2="21" y2="3"/>
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="project-card__check-icon" aria-hidden="true">
      <polyline points="20 6 9 17 4 12"/>
    </svg>
  );
}
