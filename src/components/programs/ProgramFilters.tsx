import { cn } from "@/lib/utils";
import { Globe, Shield, Home, Clock } from "lucide-react";

type FilterCategory = "all" | "citizenship" | "residency" | "coming_soon";

interface ProgramFiltersProps {
  activeFilter: FilterCategory;
  onFilterChange: (filter: FilterCategory) => void;
  counts?: {
    all: number;
    citizenship: number;
    residency: number;
    coming_soon: number;
  };
}

const filters: { value: FilterCategory; label: string; icon: typeof Globe }[] = [
  { value: "all", label: "All Programs", icon: Globe },
  { value: "citizenship", label: "Citizenship", icon: Shield },
  { value: "residency", label: "Residency", icon: Home },
  { value: "coming_soon", label: "Coming Soon", icon: Clock },
];

export function ProgramFilters({ activeFilter, onFilterChange, counts }: ProgramFiltersProps) {
  return (
    <div className="p-2 rounded-2xl bg-muted/50 border border-border/50 backdrop-blur-sm inline-flex flex-wrap gap-2 mx-auto w-full justify-center">
      {filters.map((filter) => {
        const count = counts?.[filter.value];
        const isActive = activeFilter === filter.value;
        return (
          <button
            key={filter.value}
            onClick={() => onFilterChange(filter.value)}
            className={cn(
              "relative flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium transition-all duration-300",
              isActive
                ? "bg-primary text-primary-foreground shadow-lg shadow-primary/25 scale-105"
                : "bg-transparent text-muted-foreground hover:bg-secondary hover:text-foreground hover:scale-105"
            )}
          >
            <filter.icon className="h-4 w-4" />
            <span>{filter.label}</span>
            {count !== undefined && count > 0 && (
              <span className={cn(
                "ml-1 px-2 py-0.5 rounded-full text-xs transition-colors",
                isActive
                  ? "bg-primary-foreground/20"
                  : "bg-muted"
              )}>
                {count}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}