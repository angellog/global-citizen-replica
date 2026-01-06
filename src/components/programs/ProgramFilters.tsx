import { cn } from "@/lib/utils";

type FilterCategory = "all" | "citizenship" | "residency";

interface ProgramFiltersProps {
  activeFilter: FilterCategory;
  onFilterChange: (filter: FilterCategory) => void;
}

const filters: { value: FilterCategory; label: string }[] = [
  { value: "all", label: "All Programs" },
  { value: "citizenship", label: "Citizenship" },
  { value: "residency", label: "Residency" },
];

export function ProgramFilters({ activeFilter, onFilterChange }: ProgramFiltersProps) {
  return (
    <div className="flex flex-wrap gap-2 justify-center">
      {filters.map((filter) => (
        <button
          key={filter.value}
          onClick={() => onFilterChange(filter.value)}
          className={cn(
            "px-6 py-2 rounded-full text-sm font-medium transition-all",
            activeFilter === filter.value
              ? "bg-primary text-primary-foreground shadow-lg shadow-primary/25"
              : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
          )}
        >
          {filter.label}
        </button>
      ))}
    </div>
  );
}