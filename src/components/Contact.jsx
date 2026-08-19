import { useState } from 'react';
import { personal } from '../data/portfolioData';
import './Contact.css';

// =========================================================================
// FORMSPREE CONFIGURATION
// -------------------------------------------------------------------------
// To receive visitor messages in your Gmail (palakverma6007@gmail.com):
// 1. Go to https://formspree.io and create a free account (or log in).
// 2. Click "+ New Form", name it (e.g., "Portfolio Contact Form"), and set the
//    notification email to: palakverma6007@gmail.com
// 3. Copy your Form ID (e.g. "xaygpqro") or full endpoint URL
// 4. Paste it below into FORM_ENDPOINT (or add VITE_FORMSPREE_ENDPOINT in a .env file).
// =========================================================================
export const FORM_ENDPOINT =
  import.meta.env.VITE_FORMSPREE_ENDPOINT || 'https://formspree.io/f/moeapgqz';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [status, setStatus] = useState(null); // null | 'success' | 'error'
  const [loading, setLoading] = useState(false);

  const validateField = (field, value) => {
    const val = value.trim();
    if (field === 'name') {
      if (!val) return 'Name cannot be empty';
    }
    if (field === 'email') {
      if (!val) return 'Email cannot be empty';
      if (!EMAIL_REGEX.test(val)) return 'Please enter a valid email address';
    }
    if (field === 'message') {
      if (!val) return 'Message cannot be empty';
    }
    return '';
  };

  const validateAll = () => {
    const newErrors = {
      name: validateField('name', form.name),
      email: validateField('email', form.email),
      message: validateField('message', form.message),
    };
    // Remove empty error strings
    Object.keys(newErrors).forEach((key) => {
      if (!newErrors[key]) delete newErrors[key];
    });
    return newErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));

    // Real-time validation if field was touched
    if (touched[name]) {
      const fieldError = validateField(name, value);
      setErrors((prev) => {
        const next = { ...prev };
        if (fieldError) {
          next[name] = fieldError;
        } else {
          delete next[name];
        }
        return next;
      });
    }

    if (status) setStatus(null);
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    const fieldError = validateField(name, value);
    setErrors((prev) => {
      const next = { ...prev };
      if (fieldError) {
        next[name] = fieldError;
      } else {
        delete next[name];
      }
      return next;
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Mark all as touched
    setTouched({ name: true, email: true, message: true });

    const validationErrors = validateAll();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      // Focus first error field
      const firstErrorField = Object.keys(validationErrors)[0];
      const elem = document.getElementById(`contact-${firstErrorField}`);
      if (elem) elem.focus();
      return;
    }

    setLoading(true);
    setStatus(null);

    try {
      const response = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: {
          'Accept': 'application/json',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          _replyto: form.email.trim(),
          message: form.message.trim(),
        }),
      });

      if (response.ok) {
        setStatus('success');
        setForm({ name: '', email: '', message: '' });
        setErrors({});
        setTouched({});
      } else {
        setStatus('error');
      }
    } catch (err) {
      console.error('Form submission error:', err);
      setStatus('error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="section contact">
      <div className="container">
        <div className="section-header reveal">
          <p className="section-tag">
            <span aria-hidden="true">💬</span> Contact
          </p>
          <h2 className="section-title">
            Let's <span>Connect</span>
          </h2>
          <p className="section-subtitle">
            Have a project idea, opportunity, or just want to say hello? Send me a message.
          </p>
        </div>

        <div className="contact__grid">
          {/* Left — Social Links */}
          <div className="contact__info reveal">
            <h3 className="contact__info-title">Get in touch</h3>
            <p className="contact__info-text">
              Whether you're a recruiter, fellow developer, or someone with an exciting idea — I'd
              love to hear from you. Connect with me on the platforms below or send a message using
              the form.
            </p>

            <div className="contact__links">
              <a
                href={personal.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="contact__link-card"
                aria-label="Connect on LinkedIn"
              >
                <div className="contact__link-icon contact__link-icon--linkedin">
                  <LinkedInIcon />
                </div>
                <div className="contact__link-content">
                  <span className="contact__link-platform">LinkedIn</span>
                  <span className="contact__link-handle">palak-verma-177978422</span>
                </div>
                <ExternalIcon />
              </a>

              <a
                href={personal.github}
                target="_blank"
                rel="noopener noreferrer"
                className="contact__link-card"
                aria-label="View GitHub profile"
              >
                <div className="contact__link-icon contact__link-icon--github">
                  <GitHubIcon />
                </div>
                <div className="contact__link-content">
                  <span className="contact__link-platform">GitHub</span>
                  <span className="contact__link-handle">palakverma6007-arch</span>
                </div>
                <ExternalIcon />
              </a>
            </div>

            {/* Availability badge */}
            <div className="contact__availability">
              <span className="contact__avail-dot" aria-hidden="true" />
              <div>
                <p className="contact__avail-title">Open to Opportunities</p>
                <p className="contact__avail-text">Internships · Collaborations · Projects</p>
              </div>
            </div>
          </div>

          {/* Right — Form */}
          <div className="contact__form-wrap reveal reveal-delay-2">
            <form
              className="contact__form"
              onSubmit={handleSubmit}
              aria-label="Contact form"
              noValidate
            >
              <div className="contact__form-group">
                <label htmlFor="contact-name" className="contact__label">
                  Name <span aria-hidden="true">*</span>
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  className={`contact__input ${errors.name && touched.name ? 'contact__input--error' : ''}`}
                  placeholder="e.g. Priya Sharma"
                  value={form.name}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  required
                  autoComplete="name"
                  aria-invalid={Boolean(errors.name && touched.name)}
                  aria-describedby={errors.name && touched.name ? 'contact-name-error' : undefined}
                />
                {errors.name && touched.name && (
                  <span id="contact-name-error" className="contact__field-error" role="alert">
                    ⚠️ {errors.name}
                  </span>
                )}
              </div>

              <div className="contact__form-group">
                <label htmlFor="contact-email" className="contact__label">
                  Email <span aria-hidden="true">*</span>
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  className={`contact__input ${errors.email && touched.email ? 'contact__input--error' : ''}`}
                  placeholder="e.g. you@example.com"
                  value={form.email}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  required
                  autoComplete="email"
                  aria-invalid={Boolean(errors.email && touched.email)}
                  aria-describedby={errors.email && touched.email ? 'contact-email-error' : undefined}
                />
                {errors.email && touched.email && (
                  <span id="contact-email-error" className="contact__field-error" role="alert">
                    ⚠️ {errors.email}
                  </span>
                )}
              </div>

              <div className="contact__form-group">
                <label htmlFor="contact-message" className="contact__label">
                  Message <span aria-hidden="true">*</span>
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  className={`contact__textarea ${errors.message && touched.message ? 'contact__textarea--error' : ''}`}
                  placeholder="Tell me about your opportunity, project, or just say hi!"
                  rows={5}
                  value={form.message}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  required
                  aria-invalid={Boolean(errors.message && touched.message)}
                  aria-describedby={errors.message && touched.message ? 'contact-message-error' : undefined}
                />
                {errors.message && touched.message && (
                  <span id="contact-message-error" className="contact__field-error" role="alert">
                    ⚠️ {errors.message}
                  </span>
                )}
              </div>

              {status === 'success' && (
                <div className="contact__success" role="alert">
                  <div className="contact__success-title">
                    <span aria-hidden="true">✅</span> Message sent successfully!
                  </div>
                  <div className="contact__success-desc">
                    Thanks for reaching out. I'll get back to you soon.
                  </div>
                </div>
              )}

              {status === 'error' && (
                <div className="contact__error" role="alert">
                  <div className="contact__error-title">
                    <span aria-hidden="true">⚠️</span> Something went wrong. Please try again.
                  </div>
                  <div className="contact__error-desc">
                    Please verify your connection and details, or feel free to reach out directly via LinkedIn.
                  </div>
                </div>
              )}

              <button
                type="submit"
                className="btn btn-primary contact__submit"
                disabled={loading}
                aria-label="Send message"
              >
                {loading ? (
                  <>
                    <LoadingSpinner /> Sending...
                  </>
                ) : (
                  <>
                    <SendIcon /> Send Message
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

function GitHubIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

function ExternalIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
      <polyline points="15 3 21 3 21 9" />
      <line x1="10" y1="14" x2="21" y2="3" />
    </svg>
  );
}

function SendIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <line x1="22" y1="2" x2="11" y2="13" />
      <polygon points="22 2 15 22 11 13 2 9 22 2" />
    </svg>
  );
}

function LoadingSpinner() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="contact__spinner" aria-hidden="true">
      <line x1="12" y1="2" x2="12" y2="6" />
      <line x1="12" y1="18" x2="12" y2="22" />
      <line x1="4.93" y1="4.93" x2="7.76" y2="7.76" />
      <line x1="16.24" y1="16.24" x2="19.07" y2="19.07" />
      <line x1="2" y1="12" x2="6" y2="12" />
      <line x1="18" y1="12" x2="22" y2="12" />
      <line x1="4.93" y1="19.07" x2="7.76" y2="16.24" />
      <line x1="16.24" y1="7.76" x2="19.07" y2="4.93" />
    </svg>
  );
}
