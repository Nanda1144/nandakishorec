import { useEffect, useRef, useState } from "react";
import { ChevronDown, Download, X } from "lucide-react";
import { navigation } from "../../data/navigation";
import { profile } from "../../data/profile";
import TechIcon from "../common/TechIcon";

export default function MobileNavigation({ open, onClose, active }) {
  const [openGroup, setOpenGroup] = useState(null);
  const closeRef = useRef(null);
  const drawerRef = useRef(null);

  useEffect(() => {
    const drawer = drawerRef.current;
    if (drawer) drawer.inert = !open;
  }, [open]);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };

    document.addEventListener("keydown", onKeyDown);
    const timer = window.setTimeout(() => closeRef.current?.focus(), 320);

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      window.clearTimeout(timer);
    };
  }, [open, onClose]);

  return (
    <>
      <div
        className={`mobile-overlay ${open ? "is-open" : ""}`.trim()}
        onClick={onClose}
        aria-hidden="true"
      />
      <aside
        className={`mobile-drawer ${open ? "is-open" : ""}`.trim()}
        ref={drawerRef}
        aria-label="Mobile navigation"
        aria-hidden={!open}
      >
        <div className="drawer-head">
          <a className="brand" href="#home" onClick={onClose} aria-label="Nanda Kishore — home">
            <span className="brand-mark">NK</span>
            <span className="brand-text">
              <span className="brand-name">Nanda Kishore</span>
              <span className="brand-role">Full Stack · AI · Web3</span>
            </span>
          </a>
          <button
            type="button"
            className="drawer-close"
            onClick={onClose}
            ref={closeRef}
            aria-label="Close navigation menu"
          >
            <X aria-hidden="true" />
          </button>
        </div>

        <div className="drawer-body">
          {navigation.map((item) => {
            if (!item.children) {
              const isActive = active === item.id;
              return (
                <div className="drawer-section" key={item.label}>
                  <a
                    className={`drawer-link ${isActive ? "is-active" : ""}`.trim()}
                    href={`#${item.id}`}
                    onClick={onClose}
                    aria-current={isActive ? "page" : undefined}
                    style={isActive ? { color: "var(--orange)" } : undefined}
                  >
                    {item.label}
                  </a>
                </div>
              );
            }

            const isOpen = openGroup === item.label;
            return (
              <div className={`drawer-section drawer-accordion ${isOpen ? "is-open" : ""}`.trim()} key={item.label}>
                <button
                  type="button"
                  className="drawer-accordion-trigger"
                  aria-expanded={isOpen}
                  onClick={() => setOpenGroup((current) => (current === item.label ? null : item.label))}
                >
                  {item.label}
                  <ChevronDown aria-hidden="true" />
                </button>
                {isOpen ? (
                  <div className="drawer-sub">
                    {item.children.map((child) => (
                      <a
                        key={child.id}
                        href={`#${child.id}`}
                        className={active === child.id ? "is-active" : ""}
                        onClick={onClose}
                      >
                        <TechIcon name={child.icon} />
                        {child.label}
                      </a>
                    ))}
                  </div>
                ) : null}
              </div>
            );
          })}

          <div className="drawer-foot">
            <span className="drawer-availability">
              <span className="status-dot" aria-hidden="true" />
              {profile.availability}
            </span>
            <a className="btn btn--primary btn--block" href={profile.resume} download>
              <Download size={16} aria-hidden="true" /> Download Resume
            </a>
            <a className="btn btn--ghost btn--block" href={`mailto:${profile.email}`}>
              {profile.email}
            </a>
          </div>
        </div>
      </aside>
    </>
  );
}
