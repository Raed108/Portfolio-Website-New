import { useRef, useEffect } from "react";
import { skills } from "@/data/portfolio";

const skillCategories = [
  { label: "Languages", items: skills.languages, color: "text-chart-1 border-chart-1/30 bg-chart-1/5" },
  { label: "Frameworks", items: skills.frameworks, color: "text-chart-2 border-chart-2/30 bg-chart-2/5" },
  { label: "AI / ML", items: skills.aiMl, color: "text-primary border-primary/30 bg-primary/5" },
  { label: "Databases", items: skills.databases, color: "text-chart-3 border-chart-3/30 bg-chart-3/5" },
  { label: "Cloud & DevOps", items: skills.cloudDevOps, color: "text-chart-4 border-chart-4/30 bg-chart-4/5" },
  { label: "Tools", items: skills.tools, color: "text-muted-foreground border-border bg-muted/30" },
];

export default function About() {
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
      id="about"
      ref={sectionRef}
      className="py-24 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8"
      data-testid="about-section"
    >
      {/* Section header */}
      <div className="reveal mb-16">
        <div className="flex items-center gap-3 mb-3">
          <span className="font-mono text-primary text-sm">01.</span>
          <div className="flex-1 h-px bg-border/60" />
        </div>
        <h2 className="text-3xl sm:text-4xl font-bold text-foreground">About</h2>
      </div>

      <div className="grid lg:grid-cols-5 gap-12 lg:gap-16">
        {/* Bio */}
        <div className="lg:col-span-2 reveal reveal-delay-1">
          <div className="space-y-4 text-muted-foreground leading-relaxed">
            <p>
              I build distributed software systems and agentic AI pipelines that go to production. My work spans
              Java/Spring Boot microservices with Kubernetes orchestration, Python-based RAG and GraphRAG systems,
              and end-to-end ML pipelines.
            </p>
            <p>
              I'm drawn to the hard problems: multi-database consistency, constraint-based AI output validation,
              real-time observability. Not tutorials — shipped, working systems.
            </p>
            <p>
              Currently finishing my BSc at the German University in Cairo, where my thesis on multimodal AI
              assistant constraint integration earned an A+ (100%).
            </p>
          </div>

          <div className="mt-8 pt-8 border-t border-border/40">
            <div className="grid grid-cols-2 gap-4">
              {[
                { label: "Degree", value: "BSc CS&E" },
                { label: "GPA", value: "1.6/5.0 (approximately 3.6/4.0 U.S. equivalent)" },
                { label: "Focus", value: "Software / AI" },
                { label: "Location", value: "Cairo, Egypt" },
              ].map((item) => (
                <div key={item.label}>
                  <span className="text-xs font-mono text-primary uppercase tracking-wider">{item.label}</span>
                  <p className="text-sm text-foreground font-medium mt-0.5">{item.value}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Skills */}
        <div className="lg:col-span-3 space-y-6">
          {skillCategories.map((cat, i) => (
            <div
              key={cat.label}
              className={`reveal reveal-delay-${Math.min(i + 1, 5)}`}
            >
              <h3 className="text-xs font-mono uppercase tracking-widest text-muted-foreground mb-3">
                {cat.label}
              </h3>
              <div className="flex flex-wrap gap-2">
                {cat.items.map((skill) => (
                  <span
                    key={skill}
                    className={`px-2.5 py-1 rounded-md text-xs font-medium border ${cat.color} transition-transform hover:scale-[1.03]`}
                    data-testid={`skill-${skill.toLowerCase().replace(/\s+/g, "-")}`}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
