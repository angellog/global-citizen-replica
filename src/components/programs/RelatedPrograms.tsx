import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { ProgramCard } from "./ProgramCard";
import { Skeleton } from "@/components/ui/skeleton";

interface RelatedProgramsProps {
  currentProgramId: string;
  category: "citizenship" | "residency";
  region: string;
}

export function RelatedPrograms({ currentProgramId, category, region }: RelatedProgramsProps) {
  const { data: programs, isLoading } = useQuery({
    queryKey: ["related-programs", currentProgramId, category, region],
    queryFn: async () => {
      // First try to get programs in the same region and category
      const { data: regionPrograms, error: regionError } = await supabase
        .from("programs")
        .select("*")
        .neq("id", currentProgramId)
        .eq("category", category)
        .eq("region", region)
        .eq("status", "active")
        .limit(3);

      if (regionError) throw regionError;

      // If we don't have enough, get more from the same category
      if (regionPrograms && regionPrograms.length < 3) {
        const { data: categoryPrograms, error: categoryError } = await supabase
          .from("programs")
          .select("*")
          .neq("id", currentProgramId)
          .eq("category", category)
          .eq("status", "active")
          .not("id", "in", `(${regionPrograms.map(p => p.id).join(",")})`)
          .limit(3 - regionPrograms.length);

        if (categoryError) throw categoryError;
        
        return [...regionPrograms, ...(categoryPrograms || [])];
      }

      return regionPrograms;
    },
  });

  if (isLoading) {
    return (
      <div className="space-y-6">
        <h2 className="text-2xl font-bold">Similar Programs</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="space-y-4">
              <Skeleton className="aspect-[16/10] rounded-lg" />
              <Skeleton className="h-6 w-3/4" />
              <Skeleton className="h-4 w-full" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (!programs || programs.length === 0) return null;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">Similar Programs</h2>
        <span className="text-sm text-muted-foreground">
          Explore more {category} programs
        </span>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {programs.map((program) => (
          <ProgramCard
            key={program.id}
            id={program.id}
            title={program.title}
            slug={program.slug}
            category={program.category}
            region={program.region}
            shortDescription={program.short_description}
            investmentAmount={program.investment_amount}
            timeline={program.timeline}
            imageUrl={program.image_url}
            status={program.status}
            isNew={program.is_new ?? false}
          />
        ))}
      </div>
    </div>
  );
}
