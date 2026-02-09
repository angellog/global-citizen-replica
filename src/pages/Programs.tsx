import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { useSearchParams } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Layout } from "@/components/layout/Layout";
import { ProgramCard } from "@/components/programs/ProgramCard";
import { ProgramFilters } from "@/components/programs/ProgramFilters";
import { Skeleton } from "@/components/ui/skeleton";
import { Globe, Shield, Clock, TrendingUp } from "lucide-react";

type FilterCategory = "all" | "citizenship" | "residency" | "coming_soon";

export default function Programs() {
  const [searchParams] = useSearchParams();
  const initialCategory = (searchParams.get("category") as FilterCategory) || "all";
  const [filter, setFilter] = useState<FilterCategory>(initialCategory);
  const [animatedStats, setAnimatedStats] = useState({ total: 0, citizenship: 0, residency: 0 });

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

  // Animate stats on load
  useEffect(() => {
    if (programs) {
      const duration = 1000;
      const steps = 30;
      const interval = duration / steps;
      
      let step = 0;
      const timer = setInterval(() => {
        step++;
        const progress = step / steps;
        setAnimatedStats({
          total: Math.round(totalPrograms * progress),
          citizenship: Math.round(citizenshipCount * progress),
          residency: Math.round(residencyCount * progress),
        });
        if (step >= steps) clearInterval(timer);
      }, interval);
      
      return () => clearInterval(timer);
    }
  }, [programs, totalPrograms, citizenshipCount, residencyCount]);

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative py-20 hero-gradient overflow-hidden">
        {/* Background decoration */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 right-20 w-80 h-80 bg-primary rounded-full blur-3xl" />
          <div className="absolute bottom-20 left-10 w-64 h-64 bg-accent rounded-full blur-3xl" />
        </div>
        
        <div className="container-tight relative">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-hero-foreground/5 border border-hero-foreground/10 text-hero-foreground/70 text-sm mb-6">
              <TrendingUp className="h-4 w-4" />
              <span>Updated for 2026</span>
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-hero-foreground mb-6 leading-tight">
              Citizenship & Residency
              <br />
              <span className="text-primary">Programs</span>
            </h1>
            <p className="text-hero-foreground/70 text-lg max-w-2xl mx-auto">
              Explore our curated selection of government-approved investment programs
              offering fast-track citizenship and residency worldwide.
            </p>
          </div>

          {/* Animated Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-3xl mx-auto">
            <div className="flex items-center justify-center gap-4 p-5 rounded-2xl bg-hero-foreground/5 border border-hero-foreground/10 backdrop-blur-sm transition-transform hover:scale-105">
              <div className="p-3 rounded-xl bg-primary/20">
                <Globe className="h-6 w-6 text-primary" />
              </div>
              <div>
                <p className="text-3xl font-bold text-hero-foreground">{animatedStats.total}</p>
                <p className="text-sm text-hero-foreground/60">Total Programs</p>
              </div>
            </div>
            <div className="flex items-center justify-center gap-4 p-5 rounded-2xl bg-hero-foreground/5 border border-hero-foreground/10 backdrop-blur-sm transition-transform hover:scale-105">
              <div className="p-3 rounded-xl bg-primary/20">
                <Shield className="h-6 w-6 text-primary" />
              </div>
              <div>
                <p className="text-3xl font-bold text-hero-foreground">{animatedStats.citizenship}</p>
                <p className="text-sm text-hero-foreground/60">Citizenship</p>
              </div>
            </div>
            <div className="flex items-center justify-center gap-4 p-5 rounded-2xl bg-hero-foreground/5 border border-hero-foreground/10 backdrop-blur-sm transition-transform hover:scale-105">
              <div className="p-3 rounded-xl bg-primary/20">
                <Clock className="h-6 w-6 text-primary" />
              </div>
              <div>
                <p className="text-3xl font-bold text-hero-foreground">{animatedStats.residency}</p>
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
