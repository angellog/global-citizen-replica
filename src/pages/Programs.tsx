import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Layout } from "@/components/layout/Layout";
import { ProgramCard } from "@/components/programs/ProgramCard";
import { ProgramFilters } from "@/components/programs/ProgramFilters";
import { Skeleton } from "@/components/ui/skeleton";
import { Globe, Shield, Clock } from "lucide-react";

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

  const citizenshipCount = programs?.filter(p => p.category === "citizenship").length || 0;
  const residencyCount = programs?.filter(p => p.category === "residency").length || 0;

  return (
    <Layout>
      {/* Hero Section */}
      <section className="py-20 hero-gradient">
        <div className="container-tight">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h1 className="text-4xl sm:text-5xl font-bold text-hero-foreground mb-4">
              Citizenship & Residency Programs
            </h1>
            <p className="text-hero-foreground/70 text-lg">
              Explore our curated selection of government-approved investment programs
              offering fast-track citizenship and residency worldwide.
            </p>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-2xl mx-auto">
            <div className="flex items-center justify-center gap-3 p-4 rounded-xl bg-hero-foreground/5 border border-hero-foreground/10">
              <Globe className="h-5 w-5 text-primary" />
              <div>
                <p className="text-2xl font-bold text-hero-foreground">{programs?.length || 0}</p>
                <p className="text-sm text-hero-foreground/60">Total Programs</p>
              </div>
            </div>
            <div className="flex items-center justify-center gap-3 p-4 rounded-xl bg-hero-foreground/5 border border-hero-foreground/10">
              <Shield className="h-5 w-5 text-primary" />
              <div>
                <p className="text-2xl font-bold text-hero-foreground">{citizenshipCount}</p>
                <p className="text-sm text-hero-foreground/60">Citizenship</p>
              </div>
            </div>
            <div className="flex items-center justify-center gap-3 p-4 rounded-xl bg-hero-foreground/5 border border-hero-foreground/10">
              <Clock className="h-5 w-5 text-primary" />
              <div>
                <p className="text-2xl font-bold text-hero-foreground">{residencyCount}</p>
                <p className="text-sm text-hero-foreground/60">Residency</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Programs Grid */}
      <section className="py-16">
        <div className="container-tight">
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
            <div className="text-center py-16">
              <div className="p-4 rounded-full bg-muted inline-block mb-4">
                <Globe className="h-8 w-8 text-muted-foreground" />
              </div>
              <h3 className="text-lg font-semibold mb-2">No programs found</h3>
              <p className="text-muted-foreground">
                Check back soon for new opportunities!
              </p>
            </div>
          )}
        </div>
      </section>
    </Layout>
  );
}
