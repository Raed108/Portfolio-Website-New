import { useRef, useEffect } from "react";
import { Trophy, Star, Badge, Heart } from "lucide-react";
import { achievements } from "@/data/portfolio";

const iconMap = {
  trophy: Trophy,
  star: Star,
  badge: Badge,
  heart: Heart,
};

export default function Achievements() {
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

  const highlights = achievements.filter((a) => a.highlight);
  const others = achievements.filter((a) => !a.highlight);

  return (
    <section
      id="achievements"
      ref={sectionRef}
      className="py-24 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8"
      data-testid="achievements-section"
    >
      {/* Header */}
      <div className="reveal mb-16">
        <div className="flex items-center gap-3 mb-3">
          <span className="font-mono text-primary text-sm">04.</span>
          <div className="flex-1 h-px bg-border/60" />
        </div>
        <h2 className="text-3xl sm:text-4xl font-bold text-foreground">Achievements</h2>
      </div>

      {/* Highlight cards */}
      <div className="grid sm:grid-cols-3 gap-5 mb-10">
        {highlights.map((item, i) => {
          const Icon = iconMap[item.icon as keyof typeof iconMap] ?? Badge;
          return (
            <div
              key={item.id}
              className={`reveal reveal-delay-${i + 1} group gradient-border rounded-xl bg-card p-6 card-glow transition-all`}
              data-testid={`achievement-highlight-${item.id}`}
            >
              <div className="w-10 h-10 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                <Icon size={20} className="text-primary" />
              </div>
              <span className="text-xs font-mono text-primary/70 mb-2 block">{item.year}</span>
              <h3 className="text-sm font-bold text-foreground mb-2 leading-snug group-hover:text-primary transition-colors">
                {item.title}
              </h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                {item.description}
              </p>
            </div>
          );
        })}
      </div>

      {/* Secondary items */}
      <div className="reveal reveal-delay-4 grid sm:grid-cols-3 gap-3">
        {others.map((item) => {
          const Icon = iconMap[item.icon as keyof typeof iconMap] ?? Badge;
          return (
            <div
              key={item.id}
              className="group flex items-start gap-3 p-4 rounded-xl border border-border/50 bg-muted/10 hover:border-primary/20 hover:bg-muted/20 transition-all"
              data-testid={`achievement-item-${item.id}`}
            >
              <Icon size={16} className="text-muted-foreground group-hover:text-primary transition-colors mt-0.5 flex-shrink-0" />
              <div>
                <p className="text-sm font-medium text-foreground leading-snug">{item.title}</p>
                <span className="text-xs font-mono text-muted-foreground">{item.year}</span>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
