import {
  IconArrowUpRight,
  IconGitHub,
  IconLinkedIn,
  IconMail,
  IconMapPin,
} from './Icons';

export default function Hero({ personal, summary }) {
  return (
    <section id="top" className="hero">
      <div className="hero-rings" aria-hidden="true">
        <span className="hero-ring hero-ring-1" />
        <span className="hero-ring hero-ring-2" />
        <span className="hero-ring hero-ring-3" />
        <span className="hero-sparkle" style={{ top: '20%', left: '18%' }}>✦</span>
        <span className="hero-sparkle" style={{ top: '28%', right: '16%' }}>✦</span>
        <span className="hero-sparkle" style={{ bottom: '24%', left: '24%' }}>✦</span>
      </div>

      <div className="container hero-inner">
        <div className="hero-avatar" aria-hidden="true">
          {personal.initials}
        </div>

        <div className="status-pill">
          <span className="status-dot" aria-hidden="true" />
          <span>{personal.availability}</span>
        </div>

        <h1 className="hero-title">
          {personal.name} — <em>Software Developer</em>
        </h1>

        <p className="hero-subtitle">{summary}</p>

        <div className="hero-cta">
          <a href="#contact" className="btn btn-white">
            <span>Let&apos;s talk</span>
          </a>
          <a href="#projects" className="btn btn-ghost">
            <span>View Project</span>
            <IconArrowUpRight />
          </a>
        </div>

        <div className="hero-dock" aria-label="Quick contact and social links">
          <span className="dock-item">
            <IconMapPin />
            <span>{personal.location}</span>
          </span>
          <a href={`mailto:${personal.email}`} className="dock-item">
            <IconMail />
            <span>{personal.email}</span>
          </a>
          {personal.links.linkedin && (
            <a
              href={personal.links.linkedin}
              target="_blank"
              rel="noreferrer"
              className="dock-item"
            >
              <IconLinkedIn />
              <span>LinkedIn</span>
            </a>
          )}
          {personal.links.github && (
            <a
              href={personal.links.github}
              target="_blank"
              rel="noreferrer"
              className="dock-item"
            >
              <IconGitHub />
              <span>GitHub</span>
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
