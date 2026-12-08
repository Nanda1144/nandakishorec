import { useEffect, useState } from "react";
import { Download, Menu } from "lucide-react";
import { sectionOrder } from "../../data/navigation";
import { profile } from "../../data/profile";
import { useActiveSection } from "../../hooks/useActiveSection";
import DropdownNavigation from "./DropdownNavigation";
import MobileNavigation from "./MobileNavigation";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const active = useActiveSection(sectionOrder);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.classList.toggle("nav-open", menuOpen);
    return () => document.body.classList.remove("nav-open");
  }, [menuOpen]);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth > 1040) setMenuOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return (
    <>
      <header className={`site-header ${scrolled ? "is-scrolled" : ""}`.trim()}>
        <div className="header-inner">
          <a className="brand" href="#home" aria-label="Nanda Kishore — home">
            <span className="brand-mark" aria-hidden="true">
              {profile.monogram}
            </span>
            <span className="brand-text">
              <span className="brand-name">Nanda Kishore</span>
              <span className="brand-role">Full Stack · AI · Web3</span>
            </span>
          </a>

          <DropdownNavigation active={active} />

          <div className="header-actions">
            <span className="availability">
              <span className="status-dot" aria-hidden="true" />
              {profile.availabilityShort}
            </span>
            <a
              className="btn btn--primary btn--sm"
              href={profile.resume}
              download
              aria-label="Download resume"
            >
              <Download size={15} aria-hidden="true" />
              <span>Resume</span>
            </a>
            <button
              type="button"
              className="mobile-trigger"
              aria-label="Open navigation menu"
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              onClick={() => setMenuOpen(true)}
            >
              <Menu aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <div id="mobile-navigation">
        <MobileNavigation open={menuOpen} onClose={() => setMenuOpen(false)} active={active} />
      </div>
    </>
  );
}
