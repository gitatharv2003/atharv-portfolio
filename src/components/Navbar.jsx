import { useEffect, useRef, useState } from "react";
import { m, useReducedMotion } from "framer-motion";
import { Menu, X } from "lucide-react";

const links = [
  { label: "Work", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];
const resumeUrl = `${import.meta.env.BASE_URL}resume.pdf`;

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const reducedMotion = useReducedMotion();
  const buttonRef = useRef(null);
  const headerRef = useRef(null);
  const panelRef = useRef(null);
  const navigationFrame = useRef(0);

  useEffect(() => () => cancelAnimationFrame(navigationFrame.current), []);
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

  function navigateFromMenu(event, href) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)
      return;
    const target = document.getElementById(href.slice(1));
    if (!target) return;
    event.preventDefault();
    // Move focus before making the closing overlay inert. Its absolute
    // positioning lets native anchor scrolling begin without waiting for exit.
    target.focus({ preventScroll: true });
    setOpen(false);
    cancelAnimationFrame(navigationFrame.current);
    navigationFrame.current = requestAnimationFrame(() => {
      if (window.location.hash !== href)
        window.history.pushState(null, "", href);
      target.scrollIntoView({ behavior: reducedMotion ? "instant" : "smooth" });
    });
  }

  return (
    <header className="site-header" ref={headerRef}>
      <nav className="shell nav-row" aria-label="Main navigation">
        <a
          className="wordmark"
          href="#top"
          aria-label="av. — Atharv Verma, back to top"
          onClick={
            open ? (event) => navigateFromMenu(event, "#top") : undefined
          }
        >
          av<span>.</span>
        </a>
        <div className="desktop-navigation">
          {links.map(({ href, label }) => (
            <a key={href} href={href}>
              {label}
            </a>
          ))}
        </div>
        <a
          className="nav-resume"
          href={resumeUrl}
          download="Atharv_Kumar_Verma_Resume.pdf"
        >
          Resume <span aria-hidden="true">+</span>
        </a>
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
                onClick={(event) => navigateFromMenu(event, href)}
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
