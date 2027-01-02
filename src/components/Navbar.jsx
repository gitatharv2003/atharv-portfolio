import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { Download, Menu, X } from "lucide-react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa6";

import useSectionNavigation, {
  sections as links,
} from "./useSectionNavigation";
const resumeUrl = `${import.meta.env.BASE_URL}resume.pdf`;

export default function Navbar() {
  const [menu, setMenu] = useState("closed");
  const open = menu === "open";
  const reducedMotion = useReducedMotion();
  const onNavigate = useCallback(() => {
    setMenu((state) => (state === "open" ? "selected" : state));
  }, []);
  const { active, scrolled } = useSectionNavigation(onNavigate, reducedMotion);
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
        setMenu("closed");
      }
    }
    function onPointerDown(event) {
      if (!headerRef.current?.contains(event.target)) {
        if (panelRef.current?.contains(document.activeElement))
          buttonRef.current?.focus({ preventScroll: true });
        setMenu("closed");
      }
    }
    const desktop = window.matchMedia("(min-width: 800px)");
    function onResize() {
      if (!desktop.matches) return;
      if (panelRef.current?.contains(document.activeElement))
        headerRef.current
          ?.querySelector(".desktop-navigation a")
          ?.focus({ preventScroll: true });
      setMenu("closed");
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
          onClick={() => setMenu(open ? "closed" : "open")}
          aria-label="Toggle navigation"
          aria-expanded={open}
          aria-controls="mobile-navigation"
        >
          <Menu size={21} aria-hidden="true" />
          <X size={21} aria-hidden="true" />
        </button>
        <div
          ref={panelRef}
          id="mobile-navigation"
          className="mobile-navigation"
          data-menu={menu}
          aria-hidden={!open}
          inert={!open}
        >
          <div className="mobile-navigation-inner">
            <span
              className="nav-highlight"
              aria-hidden="true"
              style={{
                "--active-index": links.findIndex(({ href }) => href === active),
              }}
            />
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
                setMenu("closed");
              }}
            >
              Download resume
              <Download size={17} aria-hidden="true" />
            </a>
          </div>
        </div>
      </nav>
    </header>
  );
}
