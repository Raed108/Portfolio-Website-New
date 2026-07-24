import { useEffect, useRef } from "react";
import { Github, Linkedin, Mail, Download, ArrowDown } from "lucide-react";
import { personalInfo } from "@/data/portfolio";
import resumePdf from "@assets/Raed_Joumaa_Resume.pdf?url";

export default function Hero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    let animFrame: number;
    let resizeTimer: number;
    const dots: { x: number; y: number; vx: number; vy: number; r: number }[] = [];

    // Mobile / touch detection: reduce work for weaker GPUs
    const isTouch = window.matchMedia("(pointer: coarse)").matches;
    const dpr = Math.min(window.devicePixelRatio || 1, isTouch ? 2 : 3);
    const count = isTouch ? 30 : 55;
    const linkDist = isTouch ? 80 : 120;
    const maxLinksPerDot = isTouch ? 3 : 5;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const width = Math.max(1, Math.floor(rect.width));
      const height = Math.max(1, Math.floor(rect.height));
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Keep dots inside the new logical bounds
      dots.forEach((dot) => {
        dot.x = Math.min(dot.x, width);
        dot.y = Math.min(dot.y, height);
      });
    };

    const initDots = () => {
      const width = canvas.width / dpr;
      const height = canvas.height / dpr;
      dots.length = 0;
      for (let i = 0; i < count; i++) {
        dots.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * (isTouch ? 0.4 : 0.3),
          vy: (Math.random() - 0.5) * (isTouch ? 0.4 : 0.3),
          r: Math.random() * 1.5 + 0.5,
        });
      }
    };

    resize();
    initDots();

    const handleResize = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        resize();
      }, 100);
    };
    window.addEventListener("resize", handleResize);

    const accentDark = "rgba(0, 212, 212, ";
    const accentLight = "rgba(37, 99, 235, ";

    const draw = () => {
      const width = canvas.width / dpr;
      const height = canvas.height / dpr;
      const accent = document.documentElement.classList.contains("dark") ? accentDark : accentLight;

      ctx.clearRect(0, 0, width, height);

      // Update dots
      for (const dot of dots) {
        dot.x += dot.vx;
        dot.y += dot.vy;
        if (dot.x < 0 || dot.x > width) dot.vx *= -1;
        if (dot.y < 0 || dot.y > height) dot.vy *= -1;
      }

      // Draw links with a capped number of checks per dot to avoid O(n²) cost
      for (let i = 0; i < dots.length; i++) {
        let linksDrawn = 0;
        for (let j = i + 1; j < dots.length && linksDrawn < maxLinksPerDot; j++) {
          const dx = dots[i].x - dots[j].x;
          const dy = dots[i].y - dots[j].y;
          const distSq = dx * dx + dy * dy;
          if (distSq < linkDist * linkDist) {
            const dist = Math.sqrt(distSq);
            ctx.beginPath();
            ctx.moveTo(dots[i].x, dots[i].y);
            ctx.lineTo(dots[j].x, dots[j].y);
            ctx.strokeStyle = accent + (1 - dist / linkDist) * 0.15 + ")";
            ctx.lineWidth = 0.5;
            ctx.stroke();
            linksDrawn++;
          }
        }
      }

      // Draw dots on top
      for (const dot of dots) {
        ctx.beginPath();
        ctx.arc(dot.x, dot.y, dot.r, 0, Math.PI * 2);
        ctx.fillStyle = accent + "0.4)";
        ctx.fill();
      }

      animFrame = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.removeEventListener("resize", handleResize);
      window.clearTimeout(resizeTimer);
      cancelAnimationFrame(animFrame);
    };
  }, []);

  const scrollToContact = () => {
    document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden"
      data-testid="hero-section"
    >
      {/* Animated canvas background */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none"
        aria-hidden="true"
      />

      {/* Gradient orbs */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div className="orb-1 absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-primary/5 blur-3xl" />
        <div className="orb-2 absolute bottom-1/3 right-1/4 w-80 h-80 rounded-full bg-chart-2/5 blur-3xl" />
        <div className="orb-3 absolute top-2/3 left-1/2 w-64 h-64 rounded-full bg-primary/4 blur-2xl" />
      </div>

      {/* Grid overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(hsl(var(--border) / 0.08) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--border) / 0.08) 1px, transparent 1px)`,
          backgroundSize: "64px 64px",
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16">
        <div className="max-w-3xl">
          {/* Status badge */}
          <div className="animate-fade-in-up inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-primary/30 bg-primary/5 text-primary text-sm font-medium mb-8">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            Available for Software / AI Engineering roles
          </div>

          {/* Name */}
          <h1
            className="animate-fade-in-up text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-foreground leading-none mb-4"
            style={{ animationDelay: "0.1s" }}
          >
            <span className="block">Raed</span>
            <span className="block accent-glow">Joumaa</span>
          </h1>

          {/* Tagline */}
          <p
            className="animate-fade-in-up text-lg sm:text-xl text-muted-foreground leading-relaxed max-w-2xl mb-10 font-mono"
            style={{ animationDelay: "0.2s" }}
          >
            {personalInfo.tagline}
          </p>

          {/* CTAs */}
          <div
            className="animate-fade-in-up flex flex-wrap items-center gap-3 mb-10"
            style={{ animationDelay: "0.3s" }}
          >
            <a
              href={resumePdf}
              download="Raed_Joumaa_Resume.pdf"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary text-primary-foreground rounded-lg font-semibold text-sm hover:bg-primary/90 transition-all hover:scale-[1.02] active:scale-[0.98]"
              data-testid="hero-resume-download"
            >
              <Download size={16} />
              Download Resume
            </a>
            <button
              onClick={scrollToContact}
              className="inline-flex items-center gap-2 px-5 py-2.5 border border-border bg-card/50 text-foreground rounded-lg font-semibold text-sm hover:bg-muted/60 hover:border-primary/40 transition-all hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
              data-testid="hero-contact-button"
            >
              Get in Touch
            </button>
          </div>

          {/* Social links */}
          <div
            className="animate-fade-in-up flex items-center gap-3"
            style={{ animationDelay: "0.4s" }}
          >
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 text-muted-foreground hover:text-primary hover:bg-primary/10 border border-border/60 hover:border-primary/40 rounded-lg transition-all"
              aria-label="GitHub"
              data-testid="hero-github-link"
            >
              <Github size={20} />
            </a>
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 text-muted-foreground hover:text-primary hover:bg-primary/10 border border-border/60 hover:border-primary/40 rounded-lg transition-all"
              aria-label="LinkedIn"
              data-testid="hero-linkedin-link"
            >
              <Linkedin size={20} />
            </a>
            <a
              href={`mailto:${personalInfo.email}`}
              className="p-2.5 text-muted-foreground hover:text-primary hover:bg-primary/10 border border-border/60 hover:border-primary/40 rounded-lg transition-all"
              aria-label="Email"
              data-testid="hero-email-link"
            >
              <Mail size={20} />
            </a>
            <span className="text-border mx-1">|</span>
            <span className="text-sm text-muted-foreground font-mono">{personalInfo.location}</span>
          </div>
        </div>
      </div>

      {/* Scroll hint */}
      <button
        onClick={() => document.querySelector("#marquee")?.scrollIntoView({ behavior: "smooth" })}
        className="absolute bottom-2 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted-foreground/60 hover:text-primary transition-colors cursor-pointer"
        aria-label="Scroll down"
        data-testid="hero-scroll-hint"
      >
        <span className="text-xs font-mono tracking-widest uppercase">Scroll</span>
        <ArrowDown size={16} className="animate-bounce" />
      </button>
    </section>
  );
}
