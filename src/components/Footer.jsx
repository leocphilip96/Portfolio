import { IconArrowUpRight } from './Icons';

export default function Footer({ personal }) {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer-inner">
        <span>
          © {year} {personal.name} · {personal.location}
        </span>

        <div className="footer-links">
          {personal.links.linkedin && (
            <a
              href={personal.links.linkedin}
              target="_blank"
              rel="noreferrer"
              className="footer-link"
            >
              <span>LinkedIn</span>
              <IconArrowUpRight />
            </a>
          )}
          {personal.links.github && (
            <a
              href={personal.links.github}
              target="_blank"
              rel="noreferrer"
              className="footer-link"
            >
              <span>GitHub</span>
              <IconArrowUpRight />
            </a>
          )}
          <a href={`mailto:${personal.email}`} className="footer-link">
            <span>Email</span>
            <IconArrowUpRight />
          </a>
          <span className="chip" title="Design inspired by PersonalFolio by Sunal Sood & Shashi K.">
            PersonalFolio × React
          </span>
        </div>
      </div>
    </footer>
  );
}
