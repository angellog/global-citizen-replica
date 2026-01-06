import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Layout } from "@/components/layout/Layout";
import { ProgramCard } from "@/components/programs/ProgramCard";
import { ProgramFilters } from "@/components/programs/ProgramFilters";
import { Skeleton } from "@/components/ui/skeleton";

type FilterCategory = "all" | "citizenship" | "residency";

export default function Programs() {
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
    return program.category === filter;
  });

  return (
    <Layout>
      <section className="py-24">
        <div className="container-tight">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h1 className="text-4xl font-bold mb-4">
              Citizenship & Residency Programs
            </h1>
            <p className="text-muted-foreground text-lg">
              Explore our curated selection of government-approved investment programs
              offering fast-track citizenship and residency.
            </p>
          </div>

          <div className="mb-10">
            <ProgramFilters activeFilter={filter} onFilterChange={setFilter} />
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
    </Layout>
  );
}
