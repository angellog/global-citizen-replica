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
        {/* Animated gradient orbs */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/4 right-1/4 w-[500px] h-[500px] rounded-full bg-primary/15 blur-[120px] animate-float" />
          <div className="absolute bottom-1/4 left-1/6 w-[400px] h-[400px] rounded-full bg-accent/10 blur-[100px] animate-float" style={{ animationDelay: "2s" }} />
          <div className="absolute top-1/2 left-1/2 w-[300px] h-[300px] rounded-full bg-primary/8 blur-[80px] animate-float" style={{ animationDelay: "4s" }} />
        </div>
        
        {/* Grid dot overlay */}
        <div className="absolute inset-0 bg-grid-pattern opacity-[0.03]" />
        
        <div className="container-tight relative">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm mb-6 animate-shimmer bg-[length:200%_100%] bg-gradient-to-r from-primary/10 via-primary/20 to-primary/10">
              <TrendingUp className="h-4 w-4" />
              <span className="font-medium">Updated for 2026</span>
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-hero-foreground mb-6 leading-tight animate-fade-in">
              Citizenship & Residency
              <br />
              <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Programs</span>
            </h1>
            <p className="text-hero-foreground/70 text-lg max-w-2xl mx-auto animate-fade-in" style={{ animationDelay: "0.2s" }}>
              Explore our curated selection of government-approved investment programs
              offering fast-track citizenship and residency worldwide.
            </p>
          </div>

          {/* Animated Stats with glassmorphism */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-3xl mx-auto">
            {[
              { icon: Globe, value: animatedStats.total, label: "Total Programs", delay: "0.3s" },
              { icon: Shield, value: animatedStats.citizenship, label: "Citizenship", delay: "0.4s" },
              { icon: Clock, value: animatedStats.residency, label: "Residency", delay: "0.5s" },
            ].map((stat) => (
              <div 
                key={stat.label}
                className="group flex items-center justify-center gap-4 p-5 rounded-2xl bg-hero-foreground/5 border border-hero-foreground/10 backdrop-blur-md transition-all duration-300 hover:scale-105 hover:bg-hero-foreground/10 hover:border-primary/30 hover:shadow-lg hover:shadow-primary/10 animate-fade-in"
                style={{ animationDelay: stat.delay }}
              >
                <div className="p-3 rounded-xl bg-primary/20 group-hover:bg-primary/30 transition-colors group-hover:shadow-lg group-hover:shadow-primary/20">
                  <stat.icon className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <p className="text-3xl font-bold text-hero-foreground glow-primary">{stat.value}</p>
                  <p className="text-sm text-hero-foreground/60">{stat.label}</p>
                </div>
              </div>
            ))}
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
              {filteredPrograms.map((program, index) => (
                <div 
                  key={program.id} 
                  className="animate-fade-in"
                  style={{ animationDelay: `${index * 0.08}s` }}
                >
                  <ProgramCard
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
                </div>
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