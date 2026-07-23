import { useRef, useEffect } from "react";
import { Github } from "lucide-react";
import { featuredProjects } from "@/data/portfolio";

const badgeColors: Record<string, string> = {
  Latest: "bg-primary/15 text-primary border-primary/30",
  Flagship: "bg-chart-4/15 text-chart-4 border-chart-4/30",
  Thesis: "bg-chart-2/15 text-chart-2 border-chart-2/30",
};

export default function FeaturedProjects() {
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
      id="projects"
      ref={sectionRef}
      className="py-24 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8"
      data-testid="featured-projects-section"
    >
      {/* Header */}
      <div className="reveal mb-6">
        <div className="flex items-center gap-3 mb-3">
          <span className="font-mono text-primary text-sm">03.</span>
          <div className="flex-1 h-px bg-border/60" />
        </div>
        <h2 className="text-3xl sm:text-4xl font-bold text-foreground">Featured Projects</h2>
      </div>
      <p className="reveal text-muted-foreground mb-14 max-w-xl">
        Systems built to production standards — not demos.
      </p>

      <div className="space-y-6">
        {featuredProjects.map((project, i) => {
          const cardContent = (
            <div className="p-6 sm:p-8">
              <div className="flex flex-wrap items-start justify-between gap-3 mb-5">
                <div className="flex items-center gap-3 flex-wrap">
                  <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  {project.badge && (
                    <span
                      className={`px-2.5 py-0.5 text-xs font-semibold border rounded-full ${
                        badgeColors[project.badge] ?? "bg-muted text-muted-foreground border-border"
                      }`}
                    >
                      {project.badge}
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-2 flex-shrink-0">
                  <span className="text-xs font-mono text-muted-foreground">{project.date}</span>
                  {project.github ? (
                    <span className="p-2 text-muted-foreground group-hover:text-primary group-hover:bg-primary/10 rounded-lg transition-all">
                      <Github size={18} />
                    </span>
                  ) : (
                    <span className="px-2 py-1 text-xs font-mono text-muted-foreground/50 italic">
                      no repo
                    </span>
                  )}
                </div>
              </div>

              {/* Bullets */}
              <ul className="space-y-2 mb-6">
                {project.bullets.map((bullet, bi) => (
                  <li key={bi} className="flex items-start gap-2.5 text-sm text-muted-foreground leading-relaxed">
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary/70 flex-shrink-0" />
                    {bullet}
                  </li>
                ))}
              </ul>

              {/* Tags */}
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-1 text-xs font-mono text-muted-foreground border border-border/60 bg-muted/30 rounded-md"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          );

          const cls = `reveal reveal-delay-${Math.min(i + 1, 5)} group gradient-border rounded-xl bg-card hover:bg-card/80 transition-all card-glow`;

          return project.github ? (
            <a
              key={project.id}
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className={`block ${cls} cursor-pointer`}
              data-testid={`featured-project-${project.id}`}
              aria-label={`View ${project.title} on GitHub`}
            >
              {cardContent}
            </a>
          ) : (
            <div
              key={project.id}
              className={cls}
              data-testid={`featured-project-${project.id}`}
            >
              {cardContent}
            </div>
          );
        })}
      </div>
    </section>
  );
}
