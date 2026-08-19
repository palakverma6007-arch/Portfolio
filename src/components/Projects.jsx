import ProjectCard from './ProjectCard';
import { projects } from '../data/portfolioData';
import './Projects.css';

export default function Projects() {
  const featured = projects.find((p) => p.featured);
  const others = projects.filter((p) => !p.featured);

  return (
    <section id="projects" className="section projects">
      <div className="container">
        <div className="section-header reveal">
          <p className="section-tag">
            <span aria-hidden="true">🚀</span> Projects
          </p>
          <h2 className="section-title">
            What I've <span>Built</span>
          </h2>
          <p className="section-subtitle">
            Hands-on projects that demonstrate full-stack development, system design, and problem-solving.
          </p>
        </div>

        {/* Featured Project */}
        {featured && (
          <div className="projects__featured reveal">
            <ProjectCard project={featured} featured />
          </div>
        )}

        {/* Other Projects */}
        {others.length > 0 && (
          <div className="projects__grid">
            {others.map((project, i) => (
              <div key={project.id} className={`reveal reveal-delay-${i + 1}`}>
                <ProjectCard project={project} />
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
