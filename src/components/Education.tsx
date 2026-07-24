import { useRef, useEffect } from "react";
import { GraduationCap, BookOpen, Award } from "lucide-react";
import { education, languages } from "@/data/portfolio";

export default function Education() {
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
      id="education"
      ref={sectionRef}
      className="py-24 bg-muted/10 border-y border-border/30"
      data-testid="education-section"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="reveal mb-16">
          <div className="flex items-center gap-3 mb-3">
            <span className="font-mono text-primary text-sm">05.</span>
            <div className="flex-1 h-px bg-border/60" />
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground">Education</h2>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main education card */}
          <div className="lg:col-span-2 reveal reveal-delay-1">
            <div className="gradient-border rounded-xl bg-card p-8 card-glow transition-all">
              <div className="flex items-start gap-4 mb-6">
                <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center flex-shrink-0">
                  <GraduationCap size={22} className="text-primary" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-foreground">{education.degree}</h3>
                  <p className="text-muted-foreground mt-0.5">{education.institution}</p>
                  <p className="text-sm text-muted-foreground/70 font-mono mt-1">{education.period} · {education.location}</p>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4 mb-6">
                <div className="p-4 rounded-lg bg-muted/30 border border-border/40">
                  <span className="text-xs font-mono text-primary uppercase tracking-wider">GPA</span>
                  <p className="text-lg font-bold text-foreground mt-1">{education.gpa}</p>
                </div>
                <div className="p-4 rounded-lg bg-muted/30 border border-border/40">
                  <span className="text-xs font-mono text-primary uppercase tracking-wider">Graduated</span>
                  <p className="text-lg font-bold text-foreground mt-1">June 2026</p>
                </div>
              </div>

              {/* Thesis */}
              <div className="p-5 rounded-xl border border-primary/20 bg-primary/5">
                <div className="flex items-center gap-2 mb-2">
                  <BookOpen size={16} className="text-primary" />
                  <span className="text-xs font-mono text-primary uppercase tracking-wider">Bachelor Thesis</span>
                </div>
                <p className="text-sm font-semibold text-foreground leading-snug mb-2">
                  "{education.thesis.title}"
                </p>
                <div className="flex items-center gap-2">
                  <Award size={14} className="text-chart-4" />
                  <span className="text-sm font-bold text-chart-4">{education.thesis.grade}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Languages */}
          <div className="reveal reveal-delay-2 flex flex-col gap-4">
            <div className="rounded-xl bg-card border border-border/60 p-6 card-glow transition-all">
              <h3 className="text-sm font-mono uppercase tracking-widest text-muted-foreground mb-4">Languages</h3>
              <div className="space-y-3">
                {languages.map((lang) => (
                  <div key={lang.name} className="flex items-center justify-between">
                    <span className="text-foreground font-medium text-sm">{lang.name}</span>
                    <span className="text-xs font-mono px-2 py-1 rounded-md bg-primary/10 text-primary border border-primary/20">
                      {lang.level}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-xl bg-primary/5 border border-primary/20 p-6">
              <p className="text-xs font-mono text-primary uppercase tracking-wider mb-2">Quick Facts</p>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-start gap-2">
                  <span className="w-1 h-1 rounded-full bg-primary mt-2 flex-shrink-0" />
                  German University in Cairo — founded on German academic standards
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-1 h-1 rounded-full bg-primary mt-2 flex-shrink-0" />
                  1.6 GPA on a German scale is approximately 3.6/4.0 U.S. equivalent
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-1 h-1 rounded-full bg-primary mt-2 flex-shrink-0" />
                  Thesis earned a perfect 100% score
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
