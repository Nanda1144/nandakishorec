import { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  Mail,
  Phone,
  Send,
} from "lucide-react";
import { SiGithub } from "react-icons/si";
import { FaLinkedin } from "react-icons/fa6";
import { profile } from "../data/profile";
import { useMagnetic } from "../hooks/useMagnetic";

const initialForm = { name: "", email: "", subject: "", message: "" };
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function Contact() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState("");
  const [copied, setCopied] = useState(false);
  const copyTimer = useRef(0);
  const sendRef = useMagnetic(0.14);

  useEffect(() => () => window.clearTimeout(copyTimer.current), []);

  const updateField = (field) => (event) => {
    const value = event.target.value;
    setForm((current) => ({ ...current, [field]: value }));
    setErrors((current) => {
      if (!current[field]) return current;
      const next = { ...current };
      delete next[field];
      return next;
    });
    if (sent) setSent("");
  };

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = "Please enter your name.";
    if (!form.email.trim()) {
      next.email = "Please enter your email address.";
    } else if (!emailPattern.test(form.email.trim())) {
      next.email = "Please enter a valid email address.";
    }
    if (!form.message.trim()) {
      next.message = "Please add a short message.";
    } else if (form.message.trim().length < 10) {
      next.message = "A little more detail helps — at least 10 characters.";
    }
    return next;
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setSent("");
      return;
    }

    const subject = form.subject.trim() || `Portfolio enquiry from ${form.name.trim()}`;
    const body = `Name: ${form.name.trim()}\nEmail: ${form.email.trim()}\n\n${form.message.trim()}`;
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;

    setSent(
      "Your email app should open with the message ready to send. If it doesn't, email me directly."
    );
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.clearTimeout(copyTimer.current);
      copyTimer.current = window.setTimeout(() => setCopied(false), 2400);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <section
      id="contact"
      className="section section--solid contact-section"
      aria-labelledby="contact-title"
    >
      <div className="container">
        <div className="contact-panel" data-reveal>
          <div className="contact-inner">
            <div className="contact-left">
              <span className="eyebrow contact-eyebrow">Contact</span>
              <h2 className="contact-title" id="contact-title">
                Have an idea? <em>Let&apos;s build something meaningful.</em>
              </h2>
              <p className="contact-desc">
                I&apos;m always interested in connecting with developers, founders, recruiters and
                people working on innovative technology. Let&apos;s discuss opportunities,
                collaborations and interesting ideas.
              </p>

              <p className="contact-availability">
                <span className="status-dot" aria-hidden="true" />
                {profile.availability}
              </p>

              <div className="contact-links">
                <div className="contact-link">
                  <span className="contact-link-icon">
                    <Mail aria-hidden="true" />
                  </span>
                  <a className="contact-link-copy" href={`mailto:${profile.email}`}>
                    <span>Email</span>
                    <strong>{profile.email}</strong>
                  </a>
                  <button
                    type="button"
                    className="copy-btn"
                    onClick={copyEmail}
                    aria-label="Copy email address to clipboard"
                    title="Copy email"
                  >
                    {copied ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}
                  </button>
                </div>

                {copied ? (
                  <span className="copy-toast" role="status">
                    <CheckCircle2 size={13} aria-hidden="true" /> Email copied to clipboard
                  </span>
                ) : null}

                <a className="contact-link" href={`tel:${profile.phoneHref}`}>
                  <span className="contact-link-icon">
                    <Phone aria-hidden="true" />
                  </span>
                  <span className="contact-link-copy">
                    <span>Phone</span>
                    <strong>{profile.phone}</strong>
                  </span>
                  <ArrowUpRight className="link-arrow" aria-hidden="true" />
                </a>

                <a
                  className="contact-link"
                  href={profile.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span className="contact-link-icon">
                    <SiGithub aria-hidden="true" />
                  </span>
                  <span className="contact-link-copy">
                    <span>GitHub</span>
                    <strong>github.com/Nanda1144</strong>
                  </span>
                  <ArrowUpRight className="link-arrow" aria-hidden="true" />
                </a>

                <a
                  className="contact-link"
                  href={profile.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span className="contact-link-icon">
                    <FaLinkedin aria-hidden="true" />
                  </span>
                  <span className="contact-link-copy">
                    <span>LinkedIn</span>
                    <strong>nanda-kishore-c-394221318</strong>
                  </span>
                  <ArrowUpRight className="link-arrow" aria-hidden="true" />
                </a>
              </div>
            </div>

            <form className="contact-form" onSubmit={handleSubmit} noValidate>
              <h3>Send a message</h3>
              <p className="form-sub">
                This form opens your email client — nothing is sent to a server.
              </p>

              <div className="form-grid">
                <div className={`form-field ${errors.name ? "has-error" : ""}`.trim()}>
                  <label htmlFor="contact-name">Name</label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    placeholder="Your name"
                    value={form.name}
                    onChange={updateField("name")}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? "error-name" : undefined}
                  />
                  {errors.name ? (
                    <span className="field-error" id="error-name">
                      {errors.name}
                    </span>
                  ) : null}
                </div>

                <div className={`form-field ${errors.email ? "has-error" : ""}`.trim()}>
                  <label htmlFor="contact-email">Email</label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@example.com"
                    value={form.email}
                    onChange={updateField("email")}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? "error-email" : undefined}
                  />
                  {errors.email ? (
                    <span className="field-error" id="error-email">
                      {errors.email}
                    </span>
                  ) : null}
                </div>

                <div className="form-field form-field--full">
                  <label htmlFor="contact-subject">Subject</label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    placeholder="What would you like to talk about?"
                    value={form.subject}
                    onChange={updateField("subject")}
                  />
                </div>

                <div
                  className={`form-field form-field--full ${errors.message ? "has-error" : ""}`.trim()}
                >
                  <label htmlFor="contact-message">Message</label>
                  <textarea
                    id="contact-message"
                    name="message"
                    placeholder="Tell me a little about the idea, role or collaboration."
                    value={form.message}
                    onChange={updateField("message")}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? "error-message" : undefined}
                  />
                  {errors.message ? (
                    <span className="field-error" id="error-message">
                      {errors.message}
                    </span>
                  ) : null}
                </div>
              </div>

              <div className="form-footer">
                <button type="submit" className="btn btn--primary btn--sm" ref={sendRef}>
                  Send message <Send size={15} aria-hidden="true" />
                </button>
                <span className="form-hint">
                  Prefer email? Write to {profile.email}
                </span>
              </div>

              {sent ? (
                <p className="form-success" role="status">
                  <CheckCircle2 aria-hidden="true" />
                  {sent}
                </p>
              ) : null}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
