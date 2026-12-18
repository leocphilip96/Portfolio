import { IconMapPin } from './Icons';

export default function About({ summary, softSkills, interests, location }) {
  return (
    <section id="about" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Beyond Portfolio</span>
          <h2 className="section-title">Let&apos;s know more about me</h2>
          <p className="section-subtitle">
            Combining foundational computer science studies with continuous hands-on learning.
          </p>
        </div>

        <div className="beyond-grid">
          <article className="card span-7">
            <h3 className="subsection-label">The Story &amp; Summary</h3>
            <p className="about-text">{summary}</p>
          </article>

          <article className="card span-5 location-card">
            <div>
              <h3 className="subsection-label">My Location</h3>
              <div className="location-badge">
                <IconMapPin />
                <span>{location}</span>
              </div>
            </div>
            <p className="about-text" style={{ fontSize: '0.92rem' }}>
              Based in Kerala, India and currently pursuing my Master of Computer Applications (MCA) at Rajagiri College of Social Sciences.
            </p>
          </article>

          <article className="card span-5">
            <h3 className="subsection-label">My Persona &amp; Soft Skills</h3>
            <div className="persona-tags">
              {softSkills.map((skill) => (
                <span key={skill} className="persona-pill">
                  {skill}
                </span>
              ))}
            </div>
          </article>

          <article className="card span-7">
            <h3 className="subsection-label">Areas of Interest</h3>
            <p className="about-text" style={{ marginBottom: '16px' }}>
              Focused on building practical software applications and expanding my engineering fundamentals.
            </p>
            <div className="chip-list">
              {interests.map((interest) => (
                <span key={interest} className="chip chip-mint">
                  {interest}
                </span>
              ))}
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
