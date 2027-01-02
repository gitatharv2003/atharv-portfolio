import { useEffect, useState } from "react";

export const sections = [
  { label: "Home", href: "#top" },
  { label: "Work", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "About", href: "#about" },
  { label: "Apps", href: "#builds" },
  { label: "Contact", href: "#contact" },
];

const scrollKeys = new Set([
  "ArrowDown",
  "ArrowUp",
  "PageDown",
  "PageUp",
  "Home",
  "End",
  " ",
  "Escape",
  "Tab",
]);

export default function useSectionNavigation(onNavigate, reducedMotion) {
  const [active, setActive] = useState("#top");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const targets = sections.map(({ href }) => document.querySelector(href));
    let frame = 0;

    function syncNavigation() {
      setScrolled(window.scrollY > 32);
      // Keep the destination selected while passing other sections.
      if (frame) return;
      const atBottom =
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 2;
      const current = atBottom
        ? targets.at(-1)
        : targets.findLast(
            (section) =>
              section.getBoundingClientRect().top <= window.innerHeight * 0.35,
          );
      setActive(current ? `#${current.id}` : "#top");
    }

    function cancelScroll() {
      cancelAnimationFrame(frame);
      frame = 0;
      syncNavigation();
    }

    function onKeyDown(event) {
      if (frame && scrollKeys.has(event.key)) cancelScroll();
    }

    // The header, hero and footer all use the same in-page destinations.
    function navigate(event) {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      )
        return;
      const link = event.target.closest('a[href^="#"]');
      if (!link || link.target || link.hasAttribute("download")) return;
      const target = targets.find((section) => `#${section.id}` === link.hash);
      if (!target) return;

      event.preventDefault();
      cancelAnimationFrame(frame);
      target.focus({ preventScroll: true });
      onNavigate();
      setActive(link.hash);
      if (window.location.hash !== link.hash) {
        window.history.pushState(null, "", link.hash);
      }

      const root = document.documentElement;
      const offset = parseFloat(getComputedStyle(root).scrollPaddingTop);
      const start = window.scrollY;
      const end = Math.max(
        0,
        Math.min(
          start + target.getBoundingClientRect().top - offset,
          root.scrollHeight - window.innerHeight,
        ),
      );
      const delta = end - start;
      const duration = Math.min(1350, 460 + Math.sqrt(Math.abs(delta)) * 15);
      const started = performance.now();

      function tick(now) {
        const t = Math.max(0, Math.min(1, (now - started) / duration));
        // Quintic smootherstep starts and finishes at rest.
        const eased = t * t * t * (t * (t * 6 - 15) + 10);
        window.scrollTo({ top: start + delta * eased, behavior: "instant" });
        frame = t < 1 ? requestAnimationFrame(tick) : 0;
      }

      if (reducedMotion || Math.abs(delta) < 2) {
        frame = 0;
        window.scrollTo({ top: end, behavior: "instant" });
      } else {
        frame = requestAnimationFrame(tick);
      }
    }

    syncNavigation();
    const listeners = new AbortController();
    const { signal } = listeners;
    document.addEventListener("click", navigate, { signal });
    window.addEventListener("scroll", syncNavigation, {
      passive: true,
      signal,
    });
    window.addEventListener("keydown", onKeyDown, { signal });
    for (const type of ["wheel", "touchstart", "popstate", "resize"]) {
      window.addEventListener(type, cancelScroll, { passive: true, signal });
    }
    return () => {
      listeners.abort();
      cancelAnimationFrame(frame);
    };
  }, [onNavigate, reducedMotion]);

  return { active, scrolled };
}
