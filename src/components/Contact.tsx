import { useRef, useEffect } from "react";
import { Github, Linkedin, Mail, MapPin, Download } from "lucide-react";
import { personalInfo } from "@/data/portfolio";
import resumePdf from "@assets/Raed_s_Resume_(14)_1784657339643.pdf?url";

export default function Contact() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.querySelectorAll(".reveal").forEach((el) => el.classList.add("visible"));
          observer.disconnect();
        }
      },
      { threshold: 0.08 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="py-24 bg-muted/10 border-t border-border/30"
      data-testid="contact-section"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="reveal mb-16">
          <div className="flex items-center gap-3 mb-3">
            <span className="font-mono text-primary text-sm">07.</span>
            <div className="flex-1 h-px bg-border/60" />
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground">Get in Touch</h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Left side */}
          <div className="reveal reveal-delay-1">
            <p className="text-xl text-foreground font-medium mb-4 leading-relaxed">
              Open to Software engineering and AI/ML roles, interesting collaborations, and
              conversations with people building real systems.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-8">
              The best way to reach me is email. I read everything and respond within a day.
            </p>

            <a
              href={`mailto:${personalInfo.email}`}
              className="inline-flex items-center gap-3 px-6 py-3 bg-primary text-primary-foreground rounded-xl font-semibold hover:bg-primary/90 transition-all hover:scale-[1.02] active:scale-[0.98] text-lg"
              data-testid="contact-email-button"
            >
              <Mail size={20} />
              {personalInfo.email}
            </a>
          </div>

          {/* Right side — links */}
          <div className="reveal reveal-delay-2 flex flex-col gap-5">
            {[
              {
                icon: Github,
                label: "GitHub",
                value: "github.com/Raed108",
                href: personalInfo.github,
                description: "Projects, code, and contributions",
              },
              {
                icon: Linkedin,
                label: "LinkedIn",
                value: "linkedin.com/in/raed-joumaa-aa4b1b249",
                href: personalInfo.linkedin,
                description: "Professional network and updates",
              },
              {
                icon: MapPin,
                label: "Location",
                value: personalInfo.location,
                href: null,
                description: "Open to remote, Cairo-based and worldwide roles",
              },
            ].map((item, i) => {
              const Icon = item.icon;
              const inner = (
                <div className="flex items-center gap-4 p-5 rounded-xl border border-border/60 bg-card hover:border-primary/30 card-glow transition-all group">
                  <div className="w-10 h-10 rounded-lg bg-muted/50 border border-border/50 flex items-center justify-center flex-shrink-0 group-hover:bg-primary/10 group-hover:border-primary/30 transition-all">
                    <Icon size={18} className="text-muted-foreground group-hover:text-primary transition-colors" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-mono text-muted-foreground uppercase tracking-wider">{item.label}</p>
                    <p className="text-sm font-medium text-foreground group-hover:text-primary transition-colors truncate">
                      {item.value}
                    </p>
                    <p className="text-xs text-muted-foreground/60">{item.description}</p>
                  </div>
                </div>
              );

              const Link = item.href ? "a" : "div";

              return (
                <div key={item.label} className="flex flex-col gap-4">
                  <Link
                    {...(item.href
                      ? { href: item.href, target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                    className={`block ${item.href ? "cursor-pointer" : ""}`}
                    data-testid={`${item.href ? "contact-link" : "contact-info"}-${item.label.toLowerCase()}`}
                  >
                    {inner}
                  </Link>
                  {i !== 2 && <div className="h-px bg-border/60 w-full" />}
                </div>
              );
            })}
          </div>
        </div>

        {/* Footer */}
        <div className="reveal reveal-delay-3 mt-20 pt-8 border-t border-border/30 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground font-mono">
            Raed Joumaa — Software / AI Engineer
          </p>
          <div className="flex items-center gap-4">
            <a
              href={resumePdf}
              download="Raed_Joumaa_Resume.pdf"
              className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
              data-testid="footer-resume-download"
            >
              <Download size={14} />
              Resume PDF
            </a>
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-primary transition-colors"
              aria-label="GitHub"
              data-testid="footer-github-link"
            >
              <Github size={16} />
            </a>
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-primary transition-colors"
              aria-label="LinkedIn"
              data-testid="footer-linkedin-link"
            >
              <Linkedin size={16} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
