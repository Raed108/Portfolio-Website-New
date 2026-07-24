import { useState, useRef, useEffect } from "react";
import { Download, ChevronDown, FileText } from "lucide-react";

interface ResumeOption {
  label: string;
  filename: string;
  href: string;
}

type Direction = "down" | "up" | "right" | "left";

interface ResumeDropdownProps {
  options: ResumeOption[];
  variant?: "primary" | "ghost";
  direction?: Direction;
}

export default function ResumeDropdown({
  options,
  variant = "primary",
  direction = "down",
}: ResumeDropdownProps) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  const primaryButton =
    variant === "primary"
      ? "inline-flex items-center gap-2 px-5 py-2.5 bg-primary text-primary-foreground rounded-lg font-semibold text-sm hover:bg-primary/90 transition-all hover:scale-[1.02] active:scale-[0.98]"
      : "inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors";

  const positionClasses = {
    down: "top-full left-0 mt-2",
    up: "bottom-full left-0 mb-2",
    right: "top-0 left-full ml-2",
    left: "top-0 translate-y-0 lg:-translate-y-8 right-full mr-2 sm:top-0 sm:right-full sm:mr-2 sm:bottom-auto sm:mt-0 max-sm:bottom-full max-sm:top-auto max-sm:right-auto max-sm:left-0 max-sm:mb-2",
  };

  return (
    <div ref={containerRef} className="relative inline-flex" data-testid="resume-dropdown">
      <button
        onClick={() => setOpen((o) => !o)}
        className={`${primaryButton} cursor-pointer`}
        aria-haspopup="true"
        aria-expanded={open}
        aria-label="Download resume"
      >
        <Download size={variant === "primary" ? 16 : 14} />
        <span>Resume</span>
        <ChevronDown
          size={14}
          className={`transition-transform ${open ? "rotate-180" : ""}`}
        />
      </button>

      {open && (
        <div
          className={`absolute ${positionClasses[direction]} w-56 rounded-xl border border-border/80 bg-background/95 backdrop-blur-md shadow-2xl shadow-black/30 z-[100] overflow-hidden`}
        >
          <div className="px-3 py-2 border-b border-border/40 bg-muted/30">
            <p className="text-xs font-medium text-muted-foreground">Choose a resume</p>
          </div>
          <div className="p-1.5">
            {options.map((option) => (
              <a
                key={option.label}
                href={option.href}
                download={option.filename}
                onClick={() => setOpen(false)}
                className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-foreground hover:bg-primary/10 hover:text-primary transition-colors group cursor-pointer"
              >
                <FileText size={16} className="text-muted-foreground group-hover:text-primary transition-colors" />
                <span className="font-medium">{option.label}</span>
              </a>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
