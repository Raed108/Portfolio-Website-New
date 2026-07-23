import { useRef, useEffect } from "react";
import { Github } from "lucide-react";
import { archiveProjects } from "@/data/portfolio";

export default function ProjectArchive() {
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
      { threshold: 0.04 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="py-24 bg-muted/10 border-y border-border/30"
      data-testid="archive-section"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="reveal mb-6">
          <div className="flex items-center gap-3 mb-3">
            <span className="font-mono text-primary text-sm">03b.</span>
            <div className="flex-1 h-px bg-border/60" />
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground">More Projects</h2>
        </div>
        <p className="reveal text-muted-foreground mb-12 max-w-xl">
          A full archive of everything built — from low-level systems to web apps.
        </p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {archiveProjects.map((project, i) => {
            const cardContent = (
              <>
                <div className="flex items-start justify-between gap-2 mb-3">
                  <h3 className="text-sm font-semibold text-foreground group-hover:text-primary transition-colors leading-snug">
                    {project.title}
                  </h3>
                  {project.github ? (
                    <span className="flex-shrink-0 text-muted-foreground group-hover:text-primary transition-colors">
                      <Github size={16} />
                    </span>
                  ) : (
                    <span className="flex-shrink-0 text-xs text-muted-foreground/50 font-mono italic">no repo</span>
                  )}
                </div>

                <p className="text-xs text-muted-foreground leading-relaxed mb-4 flex-1">
                  {project.description}
                </p>

                <div className="flex items-center justify-between gap-2 mt-auto">
                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.slice(0, 3).map((tag) => (
                      <span
                        key={tag}
                        className="px-1.5 py-0.5 text-xs font-mono text-muted-foreground/70 border border-border/50 bg-muted/20 rounded"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <span className="flex-shrink-0 text-xs font-mono text-muted-foreground/50">
                    {project.date}
                  </span>
                </div>
              </>
            );

            const cls = `reveal reveal-delay-${Math.min((i % 5) + 1, 5)} group rounded-xl border border-border/60 bg-card p-5 hover:border-primary/30 card-glow transition-all flex flex-col`;

            return project.github ? (
              <a
                key={project.id}
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className={`block ${cls} cursor-pointer`}
                data-testid={`archive-project-${project.id}`}
                aria-label={`View ${project.title} on GitHub`}
              >
                {cardContent}
              </a>
            ) : (
              <div
                key={project.id}
                className={cls}
                data-testid={`archive-project-${project.id}`}
              >
                {cardContent}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
