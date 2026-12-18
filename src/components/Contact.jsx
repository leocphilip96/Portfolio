import { useState } from 'react';
import {
  IconArrowUpRight,
  IconCheck,
  IconCopy,
  IconMail,
  IconMapPin,
} from './Icons';

export default function Contact({ personal }) {
  const [copiedField, setCopiedField] = useState(null);
  const [formState, setFormState] = useState({
    name: '',
    senderEmail: '',
    message: '',
  });
  const [submittedNotice, setSubmittedNotice] = useState(false);

  const handleCopy = async (value, field) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2000);
    } catch {
      // Clipboard API may be unavailable in restricted contexts; ignore silently.
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const subject = encodeURIComponent(
      `Portfolio Inquiry from ${formState.name || 'Visitor'}`
    );
    const body = encodeURIComponent(
      `Name: ${formState.name}\nEmail: ${formState.senderEmail}\n\n${formState.message}`
    );
    window.location.href = `mailto:${personal.email}?subject=${subject}&body=${body}`;
    setSubmittedNotice(true);
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        <div className="mint-banner">
          <div>
            <h2 className="mint-banner-title">
              Let&apos;s Connect and Build Something Meaningful!
            </h2>
            <p className="mint-banner-sub">
              Seeking an entry-level Software Developer position to apply technical knowledge and grow as a software professional.
            </p>

            <div className="mint-contact-list">
              <div className="mint-contact-row">
                <a href={`mailto:${personal.email}`} className="mint-contact-main">
                  <IconMail />
                  <span>{personal.email}</span>
                </a>
                <button
                  type="button"
                  className="btn btn-dark btn-sm"
                  onClick={() => handleCopy(personal.email, 'email')}
                >
                  {copiedField === 'email' ? <IconCheck /> : <IconCopy />}
                  <span>{copiedField === 'email' ? 'Copied' : 'Copy'}</span>
                </button>
              </div>

              <div className="mint-contact-row">
                <span className="mint-contact-main">
                  <IconMapPin />
                  <span>{personal.location}</span>
                </span>
              </div>
            </div>

            <div className="chip-list">
              {personal.links.linkedin && (
                <a
                  href={personal.links.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-dark btn-sm"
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
                  className="btn btn-dark btn-sm"
                >
                  <span>GitHub</span>
                  <IconArrowUpRight />
                </a>
              )}
            </div>
          </div>

          <div className="mint-form-card">
            <h3 className="subsection-label" style={{ marginBottom: '14px' }}>
              Send a Quick Message
            </h3>
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="field">
                <label htmlFor="contact-name">Your Name</label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  placeholder="Recruiter or collaborator name"
                  value={formState.name}
                  onChange={(e) =>
                    setFormState((prev) => ({ ...prev, name: e.target.value }))
                  }
                />
              </div>

              <div className="field">
                <label htmlFor="contact-email">Your Email</label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  placeholder="you@company.com"
                  value={formState.senderEmail}
                  onChange={(e) =>
                    setFormState((prev) => ({ ...prev, senderEmail: e.target.value }))
                  }
                />
              </div>

              <div className="field">
                <label htmlFor="contact-message">Message</label>
                <textarea
                  id="contact-message"
                  rows="3"
                  required
                  placeholder="Share details about a role or project..."
                  value={formState.message}
                  onChange={(e) =>
                    setFormState((prev) => ({ ...prev, message: e.target.value }))
                  }
                />
              </div>

              <button type="submit" className="btn btn-white">
                <span>Connect with Me</span>
                <IconArrowUpRight />
              </button>

              <p className="form-hint">
                {submittedNotice
                  ? `Opening your mail client to email ${personal.email}.`
                  : `Opens your default mail app addressed to ${personal.email}.`}
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
