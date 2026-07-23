import { useRef, useEffect } from "react";
import { experience } from "@/data/portfolio";

export default function Experience() {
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
      { threshold: 0.06 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="py-24 bg-muted/10 border-y border-border/30"
      data-testid="experience-section"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="reveal mb-16">
          <div className="flex items-center gap-3 mb-3">
            <span className="font-mono text-primary text-sm">02.</span>
            <div className="flex-1 h-px bg-border/60" />
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground">Experience</h2>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-4 sm:left-6 top-0 bottom-0 w-px bg-border/40 hidden sm:block" />

          <div className="space-y-8">
            {experience.map((job, i) => (
              <div
                key={job.id}
                className={`reveal reveal-delay-${Math.min(i + 1, 5)} relative sm:pl-16`}
                data-testid={`experience-card-${job.id}`}
              >
                {/* Timeline dot */}
                <div className="hidden sm:flex absolute left-3 sm:left-[18px] top-6 w-5 h-5 rounded-full border-2 border-primary bg-background items-center justify-center z-10">
                  <div className="w-2 h-2 rounded-full bg-primary" />
                </div>

                <div className="group rounded-xl border border-border/60 bg-card p-6 hover:border-primary/30 card-glow transition-all">
                  <div className="flex flex-wrap items-start justify-between gap-2 mb-4">
                    <div>
                      <h3 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
                        {job.title}
                      </h3>
                      <p className="text-sm text-muted-foreground mt-0.5">
                        {job.company}
                        {job.location ? ` · ${job.location}` : ""}
                      </p>
                    </div>
                    <span className="flex-shrink-0 px-3 py-1 text-xs font-mono border border-border/60 rounded-full text-muted-foreground bg-muted/30">
                      {job.period}
                    </span>
                  </div>

                  <ul className="space-y-1.5">
                    {job.bullets.map((bullet, bi) => (
                      <li key={bi} className="flex items-start gap-2 text-sm text-muted-foreground leading-relaxed">
                        <span className="mt-1.5 w-1 h-1 rounded-full bg-primary flex-shrink-0" />
                        {bullet}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
