"use client";

import type { FocusEvent, ReactNode } from "react";
import { useEffect, useRef, useState } from "react";

function moveCarousel(track: HTMLDivElement, direction: -1 | 1, itemCount: number) {
  const card = track.querySelector<HTMLElement>("[data-carousel-card]");
  if (!card || itemCount < 2) return;

  const gap = Number.parseFloat(getComputedStyle(track).columnGap || "0");
  const step = card.offsetWidth + gap;
  const loopWidth = itemCount * (card.offsetWidth + gap);
  let target = track.scrollLeft + direction * step;

  if (target < loopWidth) target += loopWidth;
  if (target >= loopWidth * 2) target -= loopWidth;

  track.scrollTo({ left: target, behavior: "smooth" });
}

export default function AutoCarousel({
  items,
  label,
  cardClassName = "",
}: {
  items: ReactNode[];
  label: string;
  cardClassName?: string;
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const track = trackRef.current;
    const card = track?.querySelector<HTMLElement>("[data-carousel-card]");
    if (track && card) {
      const gap = Number.parseFloat(getComputedStyle(track).columnGap || "0");
      track.scrollLeft = items.length * (card.offsetWidth + gap);
    }
  }, [items.length]);

  useEffect(() => {
    if (paused || items.length < 2) return;

    const timer = window.setInterval(() => {
      const track = trackRef.current;
      if (track) moveCarousel(track, 1, items.length);
    }, 5000);

    return () => window.clearInterval(timer);
  }, [items.length, paused]);

  if (items.length === 0) return null;

  const handleBlur = (event: FocusEvent<HTMLDivElement>) => {
    if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false);
  };

  return (
    <div
      className="auto-carousel"
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={handleBlur}
    >
      <div className="auto-carousel-track" ref={trackRef}>
        {[0, 1, 2].flatMap((copy) =>
          items.map((item, index) => (
            <div
              className={`auto-carousel-card ${cardClassName}`.trim()}
              data-carousel-card
              aria-hidden={copy !== 1 || undefined}
              inert={copy !== 1}
              key={`${copy}-${index}`}
            >
              {item}
            </div>
          )),
        )}
      </div>
      <div className="auto-carousel-controls">
        <button type="button" onClick={() => trackRef.current && moveCarousel(trackRef.current, -1, items.length)} aria-label={`${label} précédents`}>
          <span aria-hidden="true">←</span>
        </button>
        <button type="button" onClick={() => trackRef.current && moveCarousel(trackRef.current, 1, items.length)} aria-label={`${label} suivants`}>
          <span aria-hidden="true">→</span>
        </button>
      </div>
    </div>
  );
}