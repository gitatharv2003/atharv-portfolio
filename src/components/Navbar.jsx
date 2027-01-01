import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { m, useReducedMotion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa6";

import useSectionNavigation, {
  sections as links,
} from "./useSectionNavigation";
const resumeUrl = `${import.meta.env.BASE_URL}resume.pdf`;

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const reducedMotion = useReducedMotion();
  const { active, scrolled } = useSectionNavigation(setOpen, reducedMotion);
  const buttonRef = useRef(null);
  const headerRef = useRef(null);
  const panelRef = useRef(null);
  const desktopRef = useRef(null);

  useLayoutEffect(() => {
    const nav = desktopRef.current;
    const selected = nav.querySelector("[aria-current]");
    function positionHighlight() {
      if (!selected.offsetWidth) return;
      nav.style.setProperty("--active-x", selected.offsetLeft + "px");
      nav.style.setProperty("--active-width", selected.offsetWidth + "px");
    }
    positionHighlight();
    const observer = new ResizeObserver(positionHighlight);
    observer.observe(nav);
    return () => observer.disconnect();
  }, [active]);

  useEffect(() => {
    function onKeyDown(event) {
      if (event.key === "Escape") {
        buttonRef.current?.focus({ preventScroll: true });
        setOpen(false);
      }
    }
    function onPointerDown(event) {
      if (!headerRef.current?.contains(event.target)) {
        if (panelRef.current?.contains(document.activeElement))
          buttonRef.current?.focus({ preventScroll: true });
        setOpen(false);
      }
    }
    const desktop = window.matchMedia("(min-width: 800px)");
    function onResize() {
      if (!desktop.matches) return;
      if (panelRef.current?.contains(document.activeElement))
        headerRef.current
          ?.querySelector(".desktop-navigation a")
          ?.focus({ preventScroll: true });
      setOpen(false);
    }
    if (open) {
      document.addEventListener("keydown", onKeyDown);
      document.addEventListener("pointerdown", onPointerDown);
    }
    desktop.addEventListener("change", onResize);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
      desktop.removeEventListener("change", onResize);
    };
  }, [open]);

  return (
    <header className="site-header" ref={headerRef} data-scrolled={scrolled}>
      <nav className="shell nav-row" aria-label="Main navigation">
        <a
          className="wordmark"
          href="#top"
          aria-label="av. — Atharv Verma, back to top"
        >
          av<span>.</span>
        </a>
        <div className="desktop-navigation" ref={desktopRef}>
          <span className="nav-highlight" aria-hidden="true" />
          {links.map(({ href, label }) => (
            <a
              key={href}
              href={href}
              aria-current={active === href ? "location" : undefined}
            >
              {label}
            </a>
          ))}
        </div>
        <div className="nav-socials">
          <a
            href="https://github.com/gitatharv2003"
            aria-label="GitHub"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaGithub aria-hidden="true" size={19} />
          </a>
          <a
            href="https://www.linkedin.com/in/atharv-kumar-verma"
            aria-label="LinkedIn"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaLinkedinIn aria-hidden="true" size={17} />
          </a>
        </div>
        <button
          ref={buttonRef}
          className="menu-toggle"
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-label="Toggle navigation"
          aria-expanded={open}
          aria-controls="mobile-navigation"
        >
          {open ? (
            <X size={21} aria-hidden="true" />
          ) : (
            <Menu size={21} aria-hidden="true" />
          )}
        </button>
        <m.div
          ref={panelRef}
          id="mobile-navigation"
          className="mobile-navigation"
          initial={false}
          animate={{ height: open ? "auto" : 0, opacity: open ? 1 : 0 }}
          transition={{
            duration: reducedMotion ? 0 : 0.24,
            ease: [0.22, 1, 0.36, 1],
          }}
          aria-hidden={!open}
          inert={!open}
        >
          <div className="mobile-navigation-inner">
            {links.map(({ href, label }) => (
              <a
                key={href}
                href={href}
                aria-current={active === href ? "location" : undefined}
              >
                {label}
              </a>
            ))}
            <a
              href={resumeUrl}
              download="Atharv_Kumar_Verma_Resume.pdf"
              onClick={() => {
                buttonRef.current?.focus({ preventScroll: true });
                setOpen(false);
              }}
            >
              Download resume
            </a>
          </div>
        </m.div>
      </nav>
    </header>
  );
}
