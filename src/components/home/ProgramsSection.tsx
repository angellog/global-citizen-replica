import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { ProgramCard } from "@/components/programs/ProgramCard";
import { ProgramFilters } from "@/components/programs/ProgramFilters";
import { Skeleton } from "@/components/ui/skeleton";

type FilterCategory = "all" | "citizenship" | "residency" | "coming_soon";

export function ProgramsSection() {
  const [filter, setFilter] = useState<FilterCategory>("all");

  const { data: programs, isLoading } = useQuery({
    queryKey: ["programs"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("programs")
        .select("*")
        .order("created_at", { ascending: false });
      
      if (error) throw error;
      return data;
    },
  });

  const filteredPrograms = programs?.filter((program) => {
    if (filter === "all") return true;
    if (filter === "coming_soon") return program.status === "coming_soon";
    return program.category === filter && program.status !== "coming_soon";
  });

  const citizenshipCount = programs?.filter(p => p.category === "citizenship").length || 0;
  const residencyCount = programs?.filter(p => p.category === "residency").length || 0;
  const comingSoonCount = programs?.filter(p => p.status === "coming_soon").length || 0;
  const totalPrograms = programs?.length || 0;

  return (
    <section id="programs" className="py-24 scroll-mt-20">
      <div className="container-tight">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Citizenship & Residency Programs
          </h2>
          <p className="text-muted-foreground text-lg">
            Explore our curated selection of government-approved investment programs
            offering fast-track citizenship and residency.
          </p>
        </div>

        <div className="mb-10">
          <ProgramFilters 
            activeFilter={filter} 
            onFilterChange={setFilter}
            counts={{
              all: totalPrograms,
              citizenship: citizenshipCount,
              residency: residencyCount,
              coming_soon: comingSoonCount,
            }}
          />
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="space-y-4">
                <Skeleton className="aspect-[16/10] rounded-lg" />
                <Skeleton className="h-6 w-3/4" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-1/2" />
              </div>
            ))}
          </div>
        ) : filteredPrograms && filteredPrograms.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPrograms.map((program) => (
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
                visaFreeCountries={program.visa_free_countries}
                benefits={program.benefits}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-muted-foreground">
              No programs found. Check back soon for new opportunities!
            </p>
          </div>
        )}
      </div>
    </section>
  );
}