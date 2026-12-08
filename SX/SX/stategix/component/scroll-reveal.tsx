"use client";

import { useEffect } from "react";

const REVEAL_SELECTOR = ".reveal-up, [data-scroll-reveal], main section, main article";

export default function ScrollReveal() {
  useEffect(() => {
    const revealAll = () => {
      document.querySelectorAll(REVEAL_SELECTOR).forEach((element) => {
        element.classList.add("is-visible");
      });
    };

    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
      || !("IntersectionObserver" in window)
    ) {
      revealAll();
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
    );

    const observe = (node: Node) => {
      if (!(node instanceof Element)) return;
      const candidates = [
        ...(node.matches(REVEAL_SELECTOR) ? [node] : []),
        ...node.querySelectorAll(REVEAL_SELECTOR),
      ];
      candidates.forEach((element) => {
        element.classList.add("reveal-up");
        if (!element.classList.contains("is-visible")) observer.observe(element);
      });
    };

    document.documentElement.classList.add("has-scroll-reveal");
    observe(document.body);

    const mutations = new MutationObserver((records) => {
      records.forEach((record) => record.addedNodes.forEach(observe));
    });
    mutations.observe(document.body, { childList: true, subtree: true });

    return () => {
      mutations.disconnect();
      observer.disconnect();
      document.documentElement.classList.remove("has-scroll-reveal");
    };
  }, []);

  return null;
}
