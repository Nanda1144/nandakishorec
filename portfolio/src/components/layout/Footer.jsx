import { ArrowUp, Download, Mail } from "lucide-react";
import { SiGithub } from "react-icons/si";
import { FaLinkedin } from "react-icons/fa6";
import { profile } from "../../data/profile";

const columns = [
  {
    title: "Explore",
    links: [
      { label: "Home", href: "#home" },
      { label: "About", href: "#about" },
      { label: "Projects", href: "#projects" },
      { label: "Contact", href: "#contact" },
    ],
  },
  {
    title: "Research",
    links: [
      { label: "Research & Interests", href: "#research" },
      { label: "Publications", href: "#publications" },
      { label: "Achievements", href: "#achievements" },
      { label: "Certifications", href: "#certifications" },
    ],
  },
  {
    title: "Profile",
    links: [
      { label: "Education", href: "#education" },
      { label: "Skills", href: "#skills" },
      { label: "Experience", href: "#experience" },
      { label: "Leadership", href: "#leadership" },
    ],
  },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <a className="brand" href="#home" aria-label="Back to top of portfolio">
              <span className="brand-mark" aria-hidden="true">
                {profile.monogram}
              </span>
              <span className="brand-text">
                <span className="brand-name">Nanda Kishore Chowdam</span>
                <span className="brand-role">Full Stack Developer · AI &amp; LLM Engineer</span>
              </span>
            </a>
            <p className="footer-blurb">
              Building intelligent digital experiences across full stack engineering, AI and
              blockchain. Open to internships, freelance collaborations and software engineering
              roles.
            </p>
            <div className="footer-socials" style={{ marginTop: "1.3rem" }}>
              <a
                href={profile.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
              >
                <SiGithub size={16} aria-hidden="true" />
              </a>
              <a
                href={profile.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
              >
                <FaLinkedin size={16} aria-hidden="true" />
              </a>
              <a href={`mailto:${profile.email}`} aria-label="Send an email">
                <Mail size={16} aria-hidden="true" />
              </a>
              <a href={profile.resume} download aria-label="Download resume">
                <Download size={16} aria-hidden="true" />
              </a>
            </div>
          </div>

          {columns.map((column) => (
            <div className="footer-col" key={column.title}>
              <h4>{column.title}</h4>
              <ul>
                {column.links.map((link) => (
                  <li key={link.href}>
                    <a href={link.href}>{link.label}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="footer-bottom">
          <span>© {year} Nanda Kishore Chowdam. All rights reserved.</span>
          <span className="mono">Designed &amp; built with React, CSS &amp; WebGL</span>
          <a
            href="#home"
            style={{ display: "inline-flex", alignItems: "center", gap: "0.35rem" }}
            aria-label="Back to top"
          >
            Back to top <ArrowUp size={13} />
          </a>
        </div>
      </div>
    </footer>
  );
}
