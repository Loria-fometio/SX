"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";

type Props = {
  images: string[];
};

type Box = { left: number; top: number; width: number; height: number };

type Zoom = {
  index: number; // image currently shown
  originIndex: number; // image of the tile that was clicked
  tileKey: number;
  from: Box; // on-screen box of the clicked tile
  phase: "from" | "open" | "closing";
};

// Latitudes of the photo rings (degrees). 15° apart, poles left open.
const LATS = [-75, -60, -45, -30, -15, 0, 15, 30, 45, 60, 75];
const LAT_STEP = 15;
const AUTO_SPEED = 0.06; // deg / frame when idle
const REST_TILT = -6; // slight downward view, like looking at a globe on a desk
const ZOOM_MS = 480;
const EASE = "cubic-bezier(.2,.8,.2,1)";

// Natural image sizes, so the zoomed photo keeps its real proportions
const natCache = new Map<string, { w: number; h: number }>();
function loadNatural(src: string): Promise<{ w: number; h: number }> {
  const cached = natCache.get(src);
  if (cached) return Promise.resolve(cached);
  return new Promise((resolve) => {
    const img = new Image();
    const done = () => {
      const nat = { w: img.naturalWidth || 4, h: img.naturalHeight || 3 };
      natCache.set(src, nat);
      resolve(nat);
    };
    img.onload = done;
    img.onerror = done;
    img.src = src;
  });
}

function fitBox(nat: { w: number; h: number }): Box {
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const maxW = vw * (vw < 640 ? 0.94 : 0.86);
  const maxH = vh * 0.78;
  const s = Math.min(maxW / nat.w, maxH / nat.h);
  const width = nat.w * s;
  const height = nat.h * s;
  return { left: (vw - width) / 2, top: (vh - height) / 2 - 14, width, height };
}

/**
 * True 3D photo sphere: each tile is placed on the surface with
 * rotateY(lon) rotateX(lat) translateZ(R). Tiles on the far side are hidden
 * by backface-visibility, so the edges foreshorten naturally.
 * Drag to rotate (with inertia), auto-rotates when idle.
 * Click a photo: it zooms out of the globe to full screen, and back on close.
 */
export default function MomentsGlobe({ images }: Props) {
  const stageRef = useRef<HTMLDivElement>(null);
  const sphereRef = useRef<HTMLDivElement>(null);
  const [radius, setRadius] = useState(520);
  const rot = useRef({ x: REST_TILT, y: 0, vx: 0, vy: AUTO_SPEED, dragging: false });
  const drag = useRef({ startX: 0, startY: 0, lastX: 0, lastY: 0, moved: false });
  const paused = useRef(false);

  const [zoom, setZoom] = useState<Zoom | null>(null);
  const [target, setTarget] = useState<Box | null>(null);
  const swipe = useRef<number | null>(null);

  // Radius follows the available width
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const ro = new ResizeObserver(([entry]) => {
      const w = entry.contentRect.width;
      setRadius(Math.round(Math.max(170, Math.min(560, w * 0.45))));
    });
    ro.observe(stage);
    return () => ro.disconnect();
  }, []);

  // Tile layout on the sphere surface
  const tiles = useMemo(() => {
    const ringArc = (2 * Math.PI * radius * LAT_STEP) / 360;
    const tileH = ringArc * 0.86;
    const targetArc = ringArc * 1.05;
    const out: { lat: number; lon: number; w: number; h: number; imageIndex: number }[] = [];
    let k = 0;
    LATS.forEach((lat, row) => {
      const circ = 2 * Math.PI * radius * Math.cos((lat * Math.PI) / 180);
      const count = Math.max(6, Math.round(circ / targetArc));
      const arcW = circ / count;
      const w = Math.min(arcW * 0.88, tileH * 1.1);
      const offset = row % 2 ? 180 / count : 0;
      for (let i = 0; i < count; i++) {
        out.push({
          lat,
          lon: (360 / count) * i + offset,
          w,
          h: tileH,
          // golden-ratio scatter: uses every photo, neighbours rarely repeat
          imageIndex: Math.floor(((k * 0.6180339887) % 1) * images.length),
        });
        k++;
      }
    });
    return out;
  }, [radius, images.length]);

  // Animation loop (writes transform directly, no re-render)
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const auto = reduce ? 0 : AUTO_SPEED;
    let raf = 0;
    let visible = true;

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && !raf) raf = requestAnimationFrame(tick);
    });
    if (stageRef.current) io.observe(stageRef.current);

    function tick() {
      const r = rot.current;
      if (!r.dragging && !paused.current) {
        r.y += r.vy;
        r.x += r.vx;
        r.vx *= 0.92;
        r.vy = r.vy * 0.96 + auto * 0.04; // inertia eases back to auto speed
        r.x += (REST_TILT - r.x) * 0.02; // tilt eases back to rest
      }
      if (sphereRef.current) {
        sphereRef.current.style.transform = `rotateX(${r.x}deg) rotateY(${r.y}deg)`;
      }
      raf = visible ? requestAnimationFrame(tick) : 0;
    }
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
    };
  }, [radius]);

  // Drag handling
  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      const r = rot.current;
      if (!r.dragging) return;
      const d = drag.current;
      const dx = e.clientX - d.lastX;
      const dy = e.clientY - d.lastY;
      d.lastX = e.clientX;
      d.lastY = e.clientY;
      if (Math.abs(e.clientX - d.startX) + Math.abs(e.clientY - d.startY) > 6) d.moved = true;
      const k = 0.28;
      r.y += dx * k;
      r.x = Math.max(-35, Math.min(35, r.x - dy * k));
      r.vy = dx * k;
      r.vx = -dy * k;
    };
    const onUp = () => {
      rot.current.dragging = false;
    };
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onUp);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
    };
  }, []);

  const onPointerDown = (e: React.PointerEvent) => {
    if (zoom) return;
    rot.current.dragging = true;
    drag.current = { startX: e.clientX, startY: e.clientY, lastX: e.clientX, lastY: e.clientY, moved: false };
  };

  /* ---------------- Zoom ---------------- */

  const openZoom = async (tileKey: number, imageIndex: number, el: HTMLElement) => {
    if (drag.current.moved || zoom) return;
    paused.current = true;
    rot.current.vx = 0;
    rot.current.vy = 0;
    const r = el.getBoundingClientRect();
    const from = { left: r.left, top: r.top, width: r.width, height: r.height };
    const nat = await loadNatural(images[imageIndex]);
    setTarget(fitBox(nat));
    setZoom({ index: imageIndex, originIndex: imageIndex, tileKey, from, phase: "from" });
    // next frames: let the photo render at the tile position, then grow
    requestAnimationFrame(() =>
      requestAnimationFrame(() => setZoom((z) => (z ? { ...z, phase: "open" } : z)))
    );
  };

  const closeZoom = useCallback(() => {
    setZoom((z) => (z && z.phase !== "closing" ? { ...z, phase: "closing" } : z));
    window.setTimeout(() => {
      setZoom(null);
      setTarget(null);
      paused.current = false;
    }, ZOOM_MS);
  }, []);

  const go = useCallback(
    async (step: number) => {
      if (!zoom || zoom.phase !== "open") return;
      const next = (zoom.index + step + images.length) % images.length;
      const nat = await loadNatural(images[next]);
      setTarget(fitBox(nat));
      setZoom((z) => (z ? { ...z, index: next } : z));
    },
    [zoom, images]
  );

  // Keyboard, scroll lock, resize while zoomed
  useEffect(() => {
    if (!zoom) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeZoom();
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    const onResize = () => {
      const nat = natCache.get(images[zoom.index]);
      if (nat) setTarget(fitBox(nat));
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [zoom, closeZoom, go, images]);

  // Where the photo is drawn for the current phase
  let box: Box | null = null;
  let photoOpacity = 1;
  if (zoom && target) {
    if (zoom.phase === "from") box = zoom.from;
    else if (zoom.phase === "open") box = target;
    else if (zoom.index === zoom.originIndex) box = zoom.from; // fly back into its tile
    else {
      // navigated to another photo: shrink and fade instead
      box = {
        left: target.left + target.width * 0.15,
        top: target.top + target.height * 0.15,
        width: target.width * 0.7,
        height: target.height * 0.7,
      };
      photoOpacity = 0;
    }
  }
  const shown = zoom?.phase === "open";

  return (
    <>
      <div
        ref={stageRef}
        className="moments-globe"
        style={{ height: radius * 2.15, perspective: radius * 4.6 }}
        onPointerDown={onPointerDown}
      >
        <div ref={sphereRef} className="moments-globe-sphere">
          {tiles.map((tile, index) => (
            <button
              type="button"
              key={index}
              className="moment-photo"
              aria-label={`Agrandir la photo ${tile.imageIndex + 1}`}
              onClick={(e) => openZoom(index, tile.imageIndex, e.currentTarget)}
              style={{
                width: tile.w,
                height: tile.h,
                marginLeft: -tile.w / 2,
                marginTop: -tile.h / 2,
                backgroundImage: `url("${images[tile.imageIndex]}")`,
                transform: `rotateY(${tile.lon}deg) rotateX(${tile.lat}deg) translateZ(${radius}px)`,
                // the clicked tile "leaves" the globe while its photo is zoomed
                opacity: zoom && zoom.tileKey === index ? 0 : 1,
              }}
            />
          ))}
        </div>
      </div>

      {zoom &&
        box &&
        createPortal(
          <div
            className="moment-zoom"
            role="dialog"
            aria-modal="true"
            aria-label="Photo agrandie"
            onClick={closeZoom}
          >
            <div className="moment-zoom-backdrop" style={{ opacity: shown ? 1 : 0, transitionDuration: `${ZOOM_MS}ms` }} />

            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={images[zoom.index]}
              alt={`Photo ${zoom.index + 1} — Strategix Africa`}
              className="moment-zoom-photo"
              draggable={false}
              onClick={(e) => e.stopPropagation()}
              onPointerDown={(e) => (swipe.current = e.clientX)}
              onPointerUp={(e) => {
                if (swipe.current === null) return;
                const dx = e.clientX - swipe.current;
                swipe.current = null;
                if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
              }}
              style={{
                left: box.left,
                top: box.top,
                width: box.width,
                height: box.height,
                opacity: photoOpacity,
                borderRadius: shown ? 10 : 14,
                transition:
                  zoom.phase === "from"
                    ? "none"
                    : `left ${ZOOM_MS}ms ${EASE}, top ${ZOOM_MS}ms ${EASE}, width ${ZOOM_MS}ms ${EASE}, height ${ZOOM_MS}ms ${EASE}, border-radius ${ZOOM_MS}ms ${EASE}, opacity ${ZOOM_MS}ms ease`,
              }}
            />

            <div className="moment-zoom-controls" style={{ opacity: shown ? 1 : 0 }}>
              <button
                type="button"
                className="moment-zoom-close"
                aria-label="Fermer"
                onClick={(e) => {
                  e.stopPropagation();
                  closeZoom();
                }}
              >
                ×
              </button>
              <button
                type="button"
                className="moment-zoom-nav moment-zoom-prev"
                aria-label="Photo précédente"
                onClick={(e) => {
                  e.stopPropagation();
                  go(-1);
                }}
              >
                ‹
              </button>
              <button
                type="button"
                className="moment-zoom-nav moment-zoom-next"
                aria-label="Photo suivante"
                onClick={(e) => {
                  e.stopPropagation();
                  go(1);
                }}
              >
                ›
              </button>
              <p className="moment-zoom-counter">
                {zoom.index + 1} / {images.length}
              </p>
            </div>
          </div>,
          document.body
        )}
    </>
  );
}
