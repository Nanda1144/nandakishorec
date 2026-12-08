import { useEffect, useState } from "react";
import { ArrowUpRight, Download, Mail, MousePointer2 } from "lucide-react";
import { SiGithub } from "react-icons/si";
import { FaLinkedin } from "react-icons/fa6";
import { profile } from "../data/profile";
import AnimatedCounter from "../components/common/AnimatedCounter";
import MagneticLink from "../components/common/MagneticLink";
import TechIcon from "../components/common/TechIcon";

function RoleRotator({ roles }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % roles.length);
    }, 2800);

    return () => window.clearInterval(timer);
  }, [roles.length]);

  return (
    <span className="role-rotator">
      <span className="role-text" key={index}>
        {roles[index]}
      </span>
      <span className="role-caret" aria-hidden="true" />
    </span>
  );
}

const chips = [
  { icon: "react", label: "React.js", className: "chip-icon-react", position: "floating-chip--1" },
  { icon: "python", label: "Python", className: "chip-icon-python", position: "floating-chip--2" },
  { icon: "genai", label: "Generative AI", className: "chip-icon-ai", position: "floating-chip--3" },
  { icon: "node", label: "Node.js", className: "chip-icon-node", position: "floating-chip--4" },
];

export default function Home() {
  const [showFluidHint, setShowFluidHint] = useState(true);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setShowFluidHint(false);
      return;
    }

    const events = ["pointermove", "wheel", "touchstart", "keydown"];
    const dismiss = () => {
      setShowFluidHint(false);
      events.forEach((event) => window.removeEventListener(event, dismiss));
    };
    const timer = window.setTimeout(dismiss, 7000);

    events.forEach((event) => window.addEventListener(event, dismiss, { passive: true }));
    return () => {
      window.clearTimeout(timer);
      events.forEach((event) => window.removeEventListener(event, dismiss));
    };
  }, []);

  return (
    <section id="home" className="hero" aria-labelledby="hero-title">
      <div className="container hero-grid">
        <div className="hero-copy">
          <span className="hero-kicker hero-enter" style={{ "--d": "0ms" }}>
            <span className="status-dot" aria-hidden="true" />
            {profile.availabilityShort}
          </span>

          <h1 className="hero-name hero-enter" id="hero-title" style={{ "--d": "80ms" }}>
            <span>Nanda Kishore</span>
            <span className="name-line-2">Chowdam</span>
          </h1>

          <div className="hero-role hero-enter" style={{ "--d": "160ms" }}>
            <span className="role-label">Focus</span>
            <RoleRotator roles={profile.roles} />
          </div>

          <p className="hero-headline hero-enter" style={{ "--d": "220ms" }}>
            Building intelligent digital experiences through{" "}
            <em>full stack engineering, AI &amp; blockchain</em>.
          </p>

          <p className="hero-desc hero-enter" style={{ "--d": "280ms" }}>
            {profile.description}
          </p>

          <div className="hero-cta hero-enter" style={{ "--d": "340ms" }}>
            <MagneticLink href="#projects" className="btn btn--primary">
              View projects <ArrowUpRight size={16} aria-hidden="true" />
            </MagneticLink>
            <MagneticLink href="#contact" className="btn btn--ghost">
              <Mail size={16} aria-hidden="true" /> Contact me
            </MagneticLink>
            <MagneticLink
              href={profile.resume}
              className="btn btn--ghost"
              download
              ariaLabel="Download Nanda Kishore's resume"
            >
              <Download size={16} aria-hidden="true" /> Resume
            </MagneticLink>
          </div>

          <div className="hero-socials hero-enter" style={{ "--d": "400ms" }}>
            <a
              className="social-btn"
              href={profile.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
            >
              <SiGithub aria-hidden="true" />
            </a>
            <a
              className="social-btn"
              href={profile.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
            >
              <FaLinkedin aria-hidden="true" />
            </a>
            <a className="social-btn" href={`mailto:${profile.email}`} aria-label="Email Nanda Kishore">
              <Mail aria-hidden="true" />
            </a>
            <span className="social-divider" aria-hidden="true" />
            <span className="social-note">Based in Andhra Pradesh · Open to remote</span>
          </div>

          <div className="hero-stats" data-reveal style={{ "--delay": "120ms" }}>
            {profile.stats.map((stat) => (
              <div className="stat" key={stat.label}>
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                <div className="stat-label">{stat.label}</div>
                <div className="stat-detail">{stat.detail}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="hero-visual hero-enter-portrait">
          <div className="portrait-stage">
            <div className="portrait-aura" aria-hidden="true" />
            <div className="portrait-grid" aria-hidden="true" />
            <div className="portrait-rings" aria-hidden="true">
              <span />
              <span />
              <span />
            </div>
            <div className="portrait-orbit" aria-hidden="true">
              <span />
              <span />
            </div>

            <picture className="portrait-picture">
              <source
                type="image/webp"
                srcSet="/images/nanda-kishore-hero-600.webp 600w, /images/nanda-kishore-hero-900.webp 900w, /images/nanda-kishore-hero-1200.webp 1200w"
                sizes="(max-width: 720px) 72vw, 32vw"
              />
              <img
                src="/images/nanda-kishore-hero-fallback.png"
                alt="Nanda Kishore Chowdam, full stack developer and AI engineer"
                width="600"
                height="750"
                fetchPriority="high"
              />
            </picture>

            <span className="portrait-label portrait-label--left" aria-hidden="true">
              Full Stack
            </span>
            <span className="portrait-label portrait-label--right" aria-hidden="true">
              AI Engineer
            </span>

            <div className="portrait-meta">
              <strong>Nanda Kishore Chowdam</strong>
              <span>Full Stack · AI &amp; LLM · Web3</span>
            </div>

            <span className="portrait-badge">
              <span className="status-dot" aria-hidden="true" /> {profile.availabilityShort}
            </span>
          </div>

          {chips.map((chip) => (
            <span
              className={`floating-chip ${chip.position}`}
              key={chip.label}
              aria-hidden="true"
            >
              <TechIcon name={chip.icon} className={chip.className} />
              {chip.label}
            </span>
          ))}
        </div>
      </div>

      {showFluidHint ? (
        <div className="fluid-hint" aria-hidden="true">
          <span className="fluid-hint-icon">
            <MousePointer2 />
          </span>
          <span className="fluid-hint-text">Move to stir the current</span>
        </div>
      ) : null}

      <a className="hero-scroll" href="#about" aria-label="Scroll to about section">
        Scroll <span aria-hidden="true" />
      </a>
    </section>
  );
}
