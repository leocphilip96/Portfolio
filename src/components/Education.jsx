import { IconAward, IconGraduationCap } from './Icons';

export default function Education({ education, certifications }) {
  return (
    <section id="education" className="section experience-section">
      <div className="container">
        <div className="section-header section-header-center">
          <span className="section-eyebrow">Academic Journey</span>
          <h2 className="section-title">Education &amp; Credentials</h2>
          <p className="section-subtitle">
            Degrees, certifications, and workshops shaping my software development foundation.
          </p>
        </div>

        <div className="experience-arc">
          {education.map((item) => (
            <article key={item.id} className="exp-row">
              <div className="exp-icon">
                <IconGraduationCap />
              </div>

              <div>
                <h3 className="exp-title">{item.degree}</h3>
                <p className="exp-org">
                  {item.institution} · {item.university}
                </p>
              </div>

              <div>
                {item.highlight ? (
                  <span className="chip chip-solid-mint">{item.highlight}</span>
                ) : (
                  <span className="chip chip-amber">{item.status}</span>
                )}
              </div>

              <span className="exp-period">{item.period}</span>
            </article>
          ))}
        </div>

        <div className="cert-grid">
          {certifications.map((cert) => (
            <article key={cert.id} className="card cert-card">
              <div className="exp-icon">
                <IconAward />
              </div>
              <div>
                <h3 className="exp-title" style={{ fontSize: '1.25rem' }}>
                  {cert.title}
                </h3>
                <p className="exp-org">
                  {cert.issuer} · {cert.kind}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
