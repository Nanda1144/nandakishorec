import { useEffect, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";
import { navigation } from "../../data/navigation";
import TechIcon from "../common/TechIcon";

export default function DropdownNavigation({ active }) {
  const [openMenu, setOpenMenu] = useState(null);
  const navRef = useRef(null);

  useEffect(() => {
    if (!openMenu) return;

    const onPointerDown = (event) => {
      if (navRef.current && !navRef.current.contains(event.target)) {
        setOpenMenu(null);
      }
    };

    const onKeyDown = (event) => {
      if (event.key === "Escape") setOpenMenu(null);
    };

    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [openMenu]);

  return (
    <nav className="desktop-nav" ref={navRef} aria-label="Primary navigation">
      {navigation.map((item) => {
        if (!item.children) {
          const isActive = active === item.id;
          return (
            <div className="nav-item" key={item.label}>
              <a
                href={`#${item.id}`}
                className={`nav-link ${isActive ? "is-active" : ""}`.trim()}
                aria-current={isActive ? "page" : undefined}
              >
                {item.label}
              </a>
            </div>
          );
        }

        const isOpen = openMenu === item.label;
        const hasActiveChild = item.children.some((child) => child.id === active);

        return (
          <div
            className={`nav-item ${isOpen ? "is-open" : ""}`.trim()}
            key={item.label}
            onMouseEnter={() => setOpenMenu(item.label)}
            onMouseLeave={() => setOpenMenu((current) => (current === item.label ? null : current))}
          >
            <button
              type="button"
              className={`nav-link ${hasActiveChild ? "is-active" : ""}`.trim()}
              aria-expanded={isOpen}
              aria-haspopup="true"
              onClick={() => setOpenMenu(item.label)}
            >
              {item.label}
              <ChevronDown className="chev" aria-hidden="true" />
            </button>

            {isOpen ? (
              <div className="dropdown-panel">
                <span className="dropdown-label">{item.label} sections</span>
                {item.children.map((child) => (
                  <a
                    key={child.id}
                    href={`#${child.id}`}
                    className={`dropdown-link ${active === child.id ? "is-active" : ""}`.trim()}
                    onClick={() => setOpenMenu(null)}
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
    </nav>
  );
}
