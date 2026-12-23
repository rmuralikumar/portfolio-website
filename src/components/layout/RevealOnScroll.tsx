"use client";

import { useEffect } from "react";

const UNWATCHED = ".reveal-on-scroll:not([data-revealed]):not([data-reveal-pending])";

/**
 * Fades in every `.reveal-on-scroll` element the first time it scrolls into view.
 * `data-delay` (milliseconds) staggers neighbouring cards.
 *
 * Revealed elements get a `data-revealed` attribute rather than a class: React never touches
 * attributes it didn't render, so a re-render can't hide content again. Elements mounted later
 * (by client components) are picked up through a MutationObserver.
 */
export default function RevealOnScroll() {
  useEffect(() => {
    if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const timers = new Set<number>();
    const reveal = (element: HTMLElement) => {
      delete element.dataset.revealPending;
      element.dataset.revealed = "";
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const element = entry.target as HTMLElement;
          observer.unobserve(element);
          const delay = Number.parseInt(element.dataset.delay ?? "0", 10);
          if (delay > 0) {
            const timer = window.setTimeout(() => {
              timers.delete(timer);
              reveal(element);
            }, delay);
            timers.add(timer);
          } else {
            reveal(element);
          }
        });
      },
      { threshold: 0, rootMargin: "0px 0px -12% 0px" },
    );

    const watch = (elements: Iterable<HTMLElement>) => {
      const viewportHeight = window.innerHeight;
      // Read layout before changing attributes that affect styles.
      const pending = Array.from(elements, (element) => ({
        element,
        belowViewport: element.getBoundingClientRect().top >= viewportHeight,
      }));
      for (const { element, belowViewport } of pending) {
        if (belowViewport) {
          element.dataset.revealPending = "";
          observer.observe(element);
        } else {
          reveal(element);
        }
      }
    };

    watch(document.querySelectorAll<HTMLElement>(UNWATCHED));

    const mutations = new MutationObserver((records) => {
      const added = new Set<HTMLElement>();
      for (const record of records) {
        for (const node of record.addedNodes) {
          if (!(node instanceof HTMLElement)) continue;
          if (node.matches(UNWATCHED)) added.add(node);
          node.querySelectorAll<HTMLElement>(UNWATCHED).forEach((element) => added.add(element));
        }
      }
      if (added.size) watch(added);
    });
    mutations.observe(document.body, { childList: true, subtree: true });

    return () => {
      observer.disconnect();
      document.querySelectorAll<HTMLElement>("[data-reveal-pending]").forEach(reveal);
      mutations.disconnect();
      timers.forEach((timer) => window.clearTimeout(timer));
    };
  }, []);

  return null;
}
