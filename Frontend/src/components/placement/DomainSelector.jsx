import { clsx } from "clsx";
import {
  Layers, Monitor, Server, BarChart2, Brain,
  Cloud, Smartphone, Palette, ShieldCheck, Lightbulb,
} from "lucide-react";

const DOMAIN_META = [
  { name: "Full-Stack Development",     icon: Layers,      color: "text-violet-600", activeBg: "bg-violet-500/12", hoverBg: "hover:bg-violet-500/6",  border: "border-violet-500/20" },
  { name: "Frontend Development",       icon: Monitor,     color: "text-blue-600",   activeBg: "bg-blue-500/12",   hoverBg: "hover:bg-blue-500/6",    border: "border-blue-500/20"   },
  { name: "Backend Development",        icon: Server,      color: "text-indigo-600", activeBg: "bg-indigo-500/12", hoverBg: "hover:bg-indigo-500/6",  border: "border-indigo-500/20" },
  { name: "Data Science & Analytics",   icon: BarChart2,   color: "text-amber-600",  activeBg: "bg-amber-500/12",  hoverBg: "hover:bg-amber-500/6",   border: "border-amber-500/20"  },
  { name: "Machine Learning / AI",      icon: Brain,       color: "text-pink-600",   activeBg: "bg-pink-500/12",   hoverBg: "hover:bg-pink-500/6",    border: "border-pink-500/20"   },
  { name: "DevOps & Cloud Engineering", icon: Cloud,       color: "text-sky-600",    activeBg: "bg-sky-500/12",    hoverBg: "hover:bg-sky-500/6",     border: "border-sky-500/20"    },
  { name: "Mobile App Development",     icon: Smartphone,  color: "text-green-600",  activeBg: "bg-green-500/12",  hoverBg: "hover:bg-green-500/6",   border: "border-green-500/20"  },
  { name: "UI/UX Design",               icon: Palette,     color: "text-rose-600",   activeBg: "bg-rose-500/12",   hoverBg: "hover:bg-rose-500/6",    border: "border-rose-500/20"   },
  { name: "Cybersecurity",              icon: ShieldCheck, color: "text-red-600",    activeBg: "bg-red-500/12",    hoverBg: "hover:bg-red-500/6",     border: "border-red-500/20"    },
  { name: "Product Management",         icon: Lightbulb,   color: "text-orange-600", activeBg: "bg-orange-500/12", hoverBg: "hover:bg-orange-500/6",  border: "border-orange-500/20" },
];

export default function DomainSelector({ selected, onSelect, disabled }) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5">
      {DOMAIN_META.map(({ name, icon: Icon, color, activeBg, hoverBg, border }) => {
        const isSelected = selected === name;
        return (
          <button
            key={name}
            onClick={() => !disabled && onSelect(name)}
            disabled={disabled}
            className={clsx(
              "group relative flex flex-col items-center gap-2 px-3 py-4 rounded-[var(--radius-xl)]",
              "border text-center cursor-pointer transition-all duration-200",
              "disabled:opacity-40 disabled:cursor-not-allowed",
              isSelected
                ? clsx("scale-[1.02] shadow-[var(--shadow-md)]", activeBg, border)
                : clsx("bg-surface border-border", hoverBg, "hover:border-border-strong hover:scale-[1.01]")
            )}
          >
            {/* Selected indicator */}
            {isSelected && (
              <span className="absolute top-2 right-2 w-1.5 h-1.5 rounded-full bg-current opacity-70" />
            )}

            <div className={clsx(
              "w-9 h-9 rounded-[var(--radius-md)] flex items-center justify-center",
              "transition-transform duration-200 group-hover:scale-110",
              isSelected ? "bg-current/10" : "bg-surface-raised"
            )}>
              <Icon className={clsx("w-4.5 h-4.5", isSelected ? color : "text-text-lighter group-hover:" + color.replace("text-", "text-"))} />
            </div>

            <span className={clsx(
              "text-[11px] font-semibold leading-snug text-center",
              isSelected ? color : "text-text-lighter group-hover:text-text"
            )}>
              {name}
            </span>
          </button>
        );
      })}
    </div>
  );
}