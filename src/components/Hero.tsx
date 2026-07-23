import { useEffect, useRef } from "react";
import { Github, Linkedin, Mail, Download, ArrowDown } from "lucide-react";
import { personalInfo } from "@/data/portfolio";
import resumePdf from "@assets/Raed_s_Resume_(14)_1784657339643.pdf?url";

export default function Hero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animFrame: number;
    const dots: { x: number; y: number; vx: number; vy: number; r: number }[] = [];
    const isDark = document.documentElement.classList.contains("dark");

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const count = 60;
    for (let i = 0; i < count; i++) {
      dots.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        r: Math.random() * 1.5 + 0.5,
      });
    }

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const accentDark = "rgba(0, 212, 212, ";
      const accentLight = "rgba(37, 99, 235, ";
      const accent = document.documentElement.classList.contains("dark") ? accentDark : accentLight;

      dots.forEach((dot) => {
        dot.x += dot.vx;
        dot.y += dot.vy;
        if (dot.x < 0 || dot.x > canvas.width) dot.vx *= -1;
        if (dot.y < 0 || dot.y > canvas.height) dot.vy *= -1;

        ctx.beginPath();
        ctx.arc(dot.x, dot.y, dot.r, 0, Math.PI * 2);
        ctx.fillStyle = accent + "0.4)";
        ctx.fill();
      });

      for (let i = 0; i < dots.length; i++) {
        for (let j = i + 1; j < dots.length; j++) {
          const dx = dots[i].x - dots[j].x;
          const dy = dots[i].y - dots[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 120) {
            ctx.beginPath();
            ctx.moveTo(dots[i].x, dots[i].y);
            ctx.lineTo(dots[j].x, dots[j].y);
            ctx.strokeStyle = accent + (1 - dist / 120) * 0.15 + ")";
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }

      animFrame = requestAnimationFrame(draw);
    };

    draw();
    return () => {
      window.removeEventListener("resize", resize);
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
