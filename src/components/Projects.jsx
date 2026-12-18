import { IconArrowUpRight, IconCode } from './Icons';

export default function Projects({ projects }) {
  return (
    <section id="projects" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Featured Work</span>
          <h2 className="section-title">Featured Case Study</h2>
          <p className="section-subtitle">
            Applying Python, Django, and OpenCV to build accessible real-world software.
          </p>
        </div>

        <div className="timeline">
          {projects.map((project) => (
            <article key={project.id} className="card case-study-card">
              <div>
                <div className="chip-list" style={{ marginBottom: '12px' }}>
                  <span className="chip chip-mint">{project.type}</span>
                  <span className="chip chip-amber">{project.status}</span>
                </div>

                <h3 className="case-title">{project.title}</h3>
                <p className="case-summary">{project.summary}</p>

                <ul className="case-points">
                  {project.highlights.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>

                <div className="chip-list" style={{ marginBottom: '20px' }}>
                  {project.stack.map((tech) => (
                    <span key={tech} className="chip chip-mint">
                      <IconCode />
                      <span>{tech}</span>
                    </span>
                  ))}
                </div>

                <a href="#contact" className="btn btn-white btn-sm">
                  <span>Discuss Project</span>
                  <IconArrowUpRight />
                </a>
              </div>

              <div className="case-mockup" aria-label="Sign Link architecture preview">
                <div className="mockup-topbar">
                  <span>SIGN_LINK // PREVIEW</span>
                  <span>PYTHON · DJANGO · OPENCV</span>
                </div>

                <div className="mockup-video-stage">
                  <div className="mockup-flow">
                    <div className="mockup-node">
                      <strong>01. Video</strong>
                      <span>Live Call Stream</span>
                    </div>
                    <div className="mockup-node">
                      <strong>02. OpenCV</strong>
                      <span>Sign Detection</span>
                    </div>
                    <div className="mockup-node">
                      <strong>03. Django</strong>
                      <span>Text Delivery</span>
                    </div>
                  </div>

                  <div className="mockup-caption-bar">
                    <span>Sign Language → Live Text Translation</span>
                    <span>{project.status}</span>
                  </div>
                </div>

                <div className="chip-list">
                  {project.focusAreas.map((area) => (
                    <span key={area} className="chip">
                      {area}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
