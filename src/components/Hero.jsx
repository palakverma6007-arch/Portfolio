import { useEffect, useRef } from 'react';
import { personal } from '../data/portfolioData';
import './Hero.css';

const codeLines = [
  { indent: 0, code: 'const palak = {', color: 'text' },
  { indent: 1, code: 'role: "CS & Engineering Student",', color: 'string' },
  { indent: 1, code: 'stack: ["React", "Flask", "Python", "Java"],', color: 'array' },
  { indent: 1, code: 'passion: "Full-Stack Development",', color: 'string' },
  { indent: 1, code: 'status: "Open to opportunities 🚀",', color: 'string' },
  { indent: 0, code: '};', color: 'text' },
];

export default function Hero() {
  const canvasRef = useRef(null);

  // Particle canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mediaQuery.matches) return;

    let particles = [];
    let animFrameId;

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };

    const createParticles = () => {
      particles = [];
      const count = Math.floor((canvas.width * canvas.height) / 18000);
      for (let i = 0; i < count; i++) {
        particles.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          vx: (Math.random() - 0.5) * 0.3,
          vy: (Math.random() - 0.5) * 0.3,
          radius: Math.random() * 1.5 + 0.5,
          alpha: Math.random() * 0.4 + 0.1,
        });
      }
    };

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(99, 102, 241, ${p.alpha})`;
        ctx.fill();
      });

      // Connections
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 100) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(99, 102, 241, ${0.06 * (1 - dist / 100)})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }

      animFrameId = requestAnimationFrame(draw);
    };

    resize();
    createParticles();
    draw();

    const ro = new ResizeObserver(() => { resize(); createParticles(); });
    ro.observe(canvas);

    return () => {
      cancelAnimationFrame(animFrameId);
      ro.disconnect();
    };
  }, []);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) window.scrollTo({ top: el.offsetTop - 72, behavior: 'smooth' });
  };

  return (
    <section id="home" className="hero" aria-label="Hero">
      {/* Particle Canvas */}
      <canvas ref={canvasRef} className="hero__canvas" aria-hidden="true" />

      {/* Grid Background */}
      <div className="hero__grid" aria-hidden="true" />

      {/* Gradient Orbs */}
      <div className="hero__orb hero__orb--1" aria-hidden="true" />
      <div className="hero__orb hero__orb--2" aria-hidden="true" />

      <div className="container hero__inner">
        {/* Left — Text Content */}
        <div className="hero__content">
          <div className="hero__tag hero__animate hero__animate--delay-1">
            <span className="hero__tag-dot" aria-hidden="true" />
            Available for Internships & Collaborations
          </div>

          <p className="hero__greeting hero__animate hero__animate--delay-2">
            Hi, I'm
          </p>

          <h1 className="hero__name hero__animate hero__animate--delay-2">
            Palak Verma
          </h1>

          <h2 className="hero__subtitle hero__animate hero__animate--delay-3">
            Computer Science &amp; Engineering Student
            <br />
            <span className="hero__subtitle-accent">building full-stack experiences.</span>
          </h2>

          <p className="hero__description hero__animate hero__animate--delay-4">
            Passionate about software development, full-stack technologies, and problem solving.
            Currently pursuing B.Tech in CSE at ABES Engineering College — turning ideas into
            working software one commit at a time.
          </p>

          <div className="hero__actions hero__animate hero__animate--delay-4">
            <button
              className="btn btn-primary"
              onClick={() => scrollTo('projects')}
              aria-label="View my projects"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <polyline points="16 18 22 12 16 6"/>
                <polyline points="8 6 2 12 8 18"/>
              </svg>
              View My Projects
            </button>
            <button
              className="btn btn-outline"
              onClick={() => scrollTo('contact')}
              aria-label="Go to contact section"
            >
              Let's Connect
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <line x1="5" y1="12" x2="19" y2="12"/>
                <polyline points="12 5 19 12 12 19"/>
              </svg>
            </button>
          </div>

          <div className="hero__socials hero__animate hero__animate--delay-4">
            <a
              href={personal.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hero__social-link"
              aria-label="GitHub profile"
            >
              <GitHubIcon />
              <span>GitHub</span>
            </a>
            <span className="hero__social-sep" aria-hidden="true" />
            <a
              href={personal.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hero__social-link"
              aria-label="LinkedIn profile"
            >
              <LinkedInIcon />
              <span>LinkedIn</span>
            </a>
          </div>
        </div>

        {/* Right — Code Snippet */}
        <div className="hero__visual hero__animate hero__animate--delay-3" aria-hidden="true">
          <div className="hero__terminal">
            <div className="hero__terminal-header">
              <div className="hero__terminal-dots">
                <span className="dot dot--red" />
                <span className="dot dot--yellow" />
                <span className="dot dot--green" />
              </div>
              <span className="hero__terminal-title">portfolio.js</span>
            </div>
            <div className="hero__terminal-body">
              {codeLines.map((line, i) => (
                <div key={i} className="hero__code-line" style={{ '--delay': `${0.6 + i * 0.12}s` }}>
                  <span className="hero__line-num">{i + 1}</span>
                  <span style={{ paddingLeft: `${line.indent * 16}px` }}>
                    <CodeLine line={line} />
                  </span>
                </div>
              ))}
              <div className="hero__code-line" style={{ '--delay': '1.4s' }}>
                <span className="hero__line-num">{codeLines.length + 1}</span>
                <span className="hero__cursor" />
              </div>
            </div>
          </div>

          {/* Floating badges */}
          <div className="hero__floating-badge hero__floating-badge--1">
            <span>🏆</span> GUVI Hackathon — 4th
          </div>
          <div className="hero__floating-badge hero__floating-badge--2">
            <span>⚡</span> 100+ Problems Solved
          </div>
          <div className="hero__floating-badge hero__floating-badge--3">
            <span>📦</span> 2K+ Plugin Downloads
          </div>
        </div>
      </div>

      {/* Scroll Hint */}
      <button
        className="hero__scroll-hint"
        onClick={() => scrollTo('about')}
        aria-label="Scroll down to About section"
      >
        <div className="hero__scroll-mouse">
          <div className="hero__scroll-wheel" />
        </div>
        <span>Scroll</span>
      </button>
    </section>
  );
}

function CodeLine({ line }) {
  if (line.color === 'string') {
    const parts = line.code.split(/("[^"]*")/);
    return (
      <>
        {parts.map((part, i) =>
          part.startsWith('"') ? (
            <span key={i} className="code-string">{part}</span>
          ) : (
            <span key={i} className="code-key">{part}</span>
          )
        )}
      </>
    );
  }
  if (line.color === 'array') {
    const colonIdx = line.code.indexOf(':');
    const key = line.code.slice(0, colonIdx + 1);
    const rest = line.code.slice(colonIdx + 1);
    return (
      <>
        <span className="code-key">{key}</span>
        <span className="code-array">{rest}</span>
      </>
    );
  }
  return <span className="code-bracket">{line.code}</span>;
}

function GitHubIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/>
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
    </svg>
  );
}
