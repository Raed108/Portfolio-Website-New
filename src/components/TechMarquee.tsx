import { useRef, useEffect } from "react";
import { techMarqueeItems } from "@/data/portfolio";

export default function TechMarquee() {
  const doubled = [...techMarqueeItems, ...techMarqueeItems];
  const trackRef = useRef<HTMLDivElement>(null);

  // All mutable scroll state lives here — no re-renders needed
  const state = useRef({
    offset: 0,
    speed: 0.6,       // px per rAF tick (base speed)
    dragging: false,
    dragStartX: 0,
    dragStartOffset: 0,
    velX: 0,          // px per ms during drag
    lastX: 0,
    lastT: 0,
    halfWidth: 0,
    raf: 0,
    decayTimer: 0,
  });

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const s = state.current;

    const measureHalf = () => {
      s.halfWidth = track.scrollWidth / 2;
    };
    measureHalf();
    window.addEventListener("resize", measureHalf);

    // rAF loop — runs always; drag just freezes auto-advance
    const tick = () => {
      if (!s.dragging) {
        s.offset += s.speed;
        if (s.halfWidth > 0 && s.offset >= s.halfWidth) {
          s.offset -= s.halfWidth;
        }
      }
      track.style.transform = `translateX(-${s.offset}px)`;
      s.raf = requestAnimationFrame(tick);
    };
    s.raf = requestAnimationFrame(tick);

    // ── Drag handlers ──────────────────────────────────────────
    const onDown = (e: PointerEvent) => {
      clearInterval(s.decayTimer);
      s.dragging = true;
      s.dragStartX = e.clientX;
      s.dragStartOffset = s.offset;
      s.velX = 0;
      s.lastX = e.clientX;
      s.lastT = performance.now();
      track.setPointerCapture(e.pointerId);
      e.preventDefault();
    };

    const onMove = (e: PointerEvent) => {
      if (!s.dragging) return;
      const dx = s.dragStartX - e.clientX;
      let next = s.dragStartOffset + dx;
      // keep in [0, halfWidth)
      if (s.halfWidth > 0) {
        next = ((next % s.halfWidth) + s.halfWidth) % s.halfWidth;
      }
      s.offset = next;

      const now = performance.now();
      const dt = now - s.lastT;
      if (dt > 0) s.velX = (s.lastX - e.clientX) / dt; // px/ms; positive = scrolling right
      s.lastX = e.clientX;
      s.lastT = now;
    };

    const onUp = () => {
      if (!s.dragging) return;
      s.dragging = false;

      // Convert drag velocity (px/ms) → speed (px/frame at ~60fps ≈ 16ms)
      const thrown = s.velX * 16;
      if (thrown > 0) {
        // User was scrolling right — keep direction, apply momentum
        s.speed = Math.min(Math.max(0.6, thrown), 6);
      } else {
        // User scrolled left (against auto-scroll) — snap back to base
        s.speed = 0.6;
      }

      // Decay back to 0.6
      s.decayTimer = window.setInterval(() => {
        s.speed = s.speed * 0.94;
        if (s.speed < 0.65) {
          s.speed = 0.6;
          clearInterval(s.decayTimer);
        }
      }, 16);
    };

    track.addEventListener("pointerdown", onDown, { passive: false });
    track.addEventListener("pointermove", onMove, { passive: true });
    track.addEventListener("pointerup", onUp);
    track.addEventListener("pointercancel", onUp);

    return () => {
      cancelAnimationFrame(s.raf);
      clearInterval(s.decayTimer);
      window.removeEventListener("resize", measureHalf);
      track.removeEventListener("pointerdown", onDown);
      track.removeEventListener("pointermove", onMove);
      track.removeEventListener("pointerup", onUp);
      track.removeEventListener("pointercancel", onUp);
    };
  }, []);

  return (
    <section
      id="marquee"
      className="py-12 border-y border-border/40 overflow-hidden bg-muted/20"
      data-testid="marquee-section"
      aria-label="Technology stack"
    >
      <div className="relative">
        {/* Fade edges */}
        <div className="absolute left-0 top-0 bottom-0 w-24 z-10 bg-gradient-to-r from-background to-transparent pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-24 z-10 bg-gradient-to-l from-background to-transparent pointer-events-none" />

        <div
          ref={trackRef}
          className="flex gap-6 will-change-transform cursor-grab active:cursor-grabbing select-none"
          style={{ width: "max-content" }}
          aria-hidden="true"
        >
          {doubled.map((tech, i) => (
            <div
              key={i}
              className="flex-shrink-0 flex items-center gap-2 px-4 py-2 rounded-lg border border-border/60 bg-card/40 text-sm font-mono text-muted-foreground hover:text-primary hover:border-primary/40 hover:bg-primary/5 transition-colors"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-primary/60 flex-shrink-0" />
              {tech}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
