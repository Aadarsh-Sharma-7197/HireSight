import { clsx } from "clsx";
import {
  Layers, Monitor, Server, BarChart2, Brain,
  Cloud, Smartphone, Palette, ShieldCheck, Lightbulb,
} from "lucide-react";

const DOMAIN_META = [
  { name: "Full-Stack Development",     icon: Layers,       color: "text-violet-600",  bg: "bg-violet-500/8  hover:bg-violet-500/14  border-violet-500/20" },
  { name: "Frontend Development",       icon: Monitor,      color: "text-blue-600",    bg: "bg-blue-500/8    hover:bg-blue-500/14    border-blue-500/20" },
  { name: "Backend Development",        icon: Server,       color: "text-indigo-600",  bg: "bg-indigo-500/8  hover:bg-indigo-500/14  border-indigo-500/20" },
  { name: "Data Science & Analytics",   icon: BarChart2,    color: "text-amber-600",   bg: "bg-amber-500/8   hover:bg-amber-500/14   border-amber-500/20" },
  { name: "Machine Learning / AI",      icon: Brain,        color: "text-pink-600",    bg: "bg-pink-500/8    hover:bg-pink-500/14    border-pink-500/20" },
  { name: "DevOps & Cloud Engineering", icon: Cloud,        color: "text-sky-600",     bg: "bg-sky-500/8     hover:bg-sky-500/14     border-sky-500/20" },
  { name: "Mobile App Development",     icon: Smartphone,   color: "text-green-600",   bg: "bg-green-500/8   hover:bg-green-500/14   border-green-500/20" },
  { name: "UI/UX Design",               icon: Palette,      color: "text-rose-600",    bg: "bg-rose-500/8    hover:bg-rose-500/14    border-rose-500/20" },
  { name: "Cybersecurity",              icon: ShieldCheck,  color: "text-red-600",     bg: "bg-red-500/8     hover:bg-red-500/14     border-red-500/20" },
  { name: "Product Management",         icon: Lightbulb,    color: "text-orange-600",  bg: "bg-orange-500/8  hover:bg-orange-500/14  border-orange-500/20" },
];

export default function DomainSelector({ selected, onSelect, disabled }) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
      {DOMAIN_META.map(({ name, icon: Icon, color, bg }) => {
        const isSelected = selected === name;
        return (
          <button
            key={name}
            onClick={() => !disabled && onSelect(name)}
            disabled={disabled}
            className={clsx(
              "group relative flex flex-col items-center gap-2.5 px-3 py-4 rounded-[var(--radius-xl)]",
              "border text-center cursor-pointer transition-all duration-200",
              "disabled:opacity-50 disabled:cursor-not-allowed",
              isSelected
                ? "border-accent bg-accent-subtle ring-2 ring-accent/25 scale-[1.02]"
                : clsx("bg-surface border-border", bg)
            )}
          >
            <div className={clsx(
              "w-9 h-9 rounded-[var(--radius-md)] flex items-center justify-center transition-transform duration-200",
              "group-hover:scale-110",
              isSelected ? "bg-accent/15" : "bg-surface-raised"
            )}>
              <Icon className={clsx("w-4.5 h-4.5", isSelected ? "text-accent" : color)} />
            </div>
            <span className={clsx(
              "text-xs font-semibold leading-snug",
              isSelected ? "text-accent" : "text-text-light"
            )}>
              {name}
            </span>
            {isSelected && (
              <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-accent" />
            )}
          </button>
        );
      })}
    </div>
  );
}