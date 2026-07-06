import { useState } from "react";
import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Layout } from "@/components/layout/Layout";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Clock } from "lucide-react";

const defaultCaseStudies = [
  {
    id: "1",
    title: "Tech Entrepreneur Saves $2.5M in Taxes with Caribbean Citizenship",
    slug: "tech-entrepreneur-tax-savings",
    category: "Tax Optimization",
    read_time: 5,
    summary: "How a Silicon Valley founder leveraged a Caribbean passport to legally reduce his tax burden.",
    image_url: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&auto=format",
  },
  {
    id: "2",
    title: "Family Secures EU Residency Through Portugal Golden Visa",
    slug: "family-portugal-golden-visa",
    category: "Residency",
    read_time: 7,
    summary: "A family's journey to European residency and the opportunities it unlocked for their children.",
    image_url: "https://images.unsplash.com/photo-1555881400-74d7acaacd8b?w=800&auto=format",
  },
  {
    id: "3",
    title: "Crypto Investor Diversifies with Multiple Citizenships",
    slug: "crypto-investor-multiple-citizenships",
    category: "Citizenship",
    read_time: 6,
    summary: "Strategic passport portfolio building for ultimate freedom and asset protection.",
    image_url: "https://images.unsplash.com/photo-1518544801976-3e159e50e5bb?w=800&auto=format",
  },
  {
    id: "4",
    title: "Business Owner Relocates to UAE for Tax-Free Living",
    slug: "uae-relocation-success",
    category: "Tax Optimization",
    read_time: 8,
    summary: "From high-tax jurisdiction to 0% income tax - a complete relocation success story.",
    image_url: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=800&auto=format",
  },
  {
    id: "5",
    title: "Retired Couple Finds Paradise with Thailand Elite Visa",
    slug: "thailand-elite-retirement",
    category: "Residency",
    read_time: 5,
    summary: "How a retired couple from the UK found their perfect retirement destination in Thailand.",
    image_url: "https://images.unsplash.com/photo-1528181304800-259b08848526?w=800&auto=format",
  },
  {
    id: "6",
    title: "Entrepreneur Gains EU Market Access Through Malta Citizenship",
    slug: "malta-citizenship-business",
    category: "Citizenship",
    read_time: 7,
    summary: "Strategic use of Malta citizenship for EU business expansion and market access.",
    image_url: "https://images.unsplash.com/photo-1555990538-1e1c0c1c2f6f?w=800&auto=format",
  },
];

const categories = ["All", "Tax Optimization", "Residency", "Citizenship"];

export default function CaseStudies() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const { data: caseStudies, isLoading } = useQuery({
    queryKey: ["case-studies"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("case_studies")
        .select("*")
        .eq("published", true)
        .order("created_at", { ascending: false });

      if (error) throw error;
      return data.length > 0 ? data : null;
    },
  });

  const studies = caseStudies || defaultCaseStudies;
  const filteredStudies = selectedCategory === "All"
    ? studies
    : studies.filter((study) => study.category === selectedCategory);

  return (
    <Layout>
      {/* Hero */}
      <section className="relative py-20 hero-gradient overflow-hidden">
        {/* Animated gradient orbs */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/3 left-1/5 w-[450px] h-[450px] rounded-full bg-primary/12 blur-[110px] animate-float" />
          <div className="absolute -bottom-1/4 -right-1/6 w-[500px] h-[500px] rounded-full bg-accent/10 blur-[120px] animate-float" style={{ animationDelay: "2s" }} />
        </div>

        {/* Grid dot overlay */}
        <div className="absolute inset-0 bg-grid-pattern opacity-[0.03]" />

        <div className="container-tight relative text-center">
          <p className="text-primary font-medium mb-3 animate-fade-in">Case Studies</p>
          <h1 className="text-4xl sm:text-5xl font-bold text-hero-foreground mb-4 animate-fade-in-up">
            Client Success Stories
          </h1>
          <p className="text-hero-foreground/70 text-lg max-w-2xl mx-auto animate-fade-in-up" style={{ animationDelay: "100ms" }}>
            Real results from real clients who trusted us with their journey to global citizenship and financial freedom.
          </p>
        </div>
      </section>

      {/* Filters */}
      <section className="py-6 border-b bg-card/50">
        <div className="container-tight">
          <div className="flex flex-wrap gap-2 justify-center">
            {categories.map((category) => (
              <Button
                key={category}
                variant={selectedCategory === category ? "default" : "ghost"}
                size="sm"
                onClick={() => setSelectedCategory(category)}
                className={selectedCategory === category ? "" : "hover:bg-primary/10 hover:text-primary"}
              >
                {category}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Case Studies Grid */}
      <section className="py-16">
        <div className="container-tight">
          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="space-y-4">
                  <Skeleton className="aspect-[16/10] rounded-xl" />
                  <Skeleton className="h-4 w-20" />
                  <Skeleton className="h-6 w-full" />
                  <Skeleton className="h-4 w-3/4" />
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredStudies.map((study, index) => (
                <Link
                  key={study.id}
                  to={`/case-studies/${study.slug}`}
                  className="group animate-fade-in"
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  <article className="bg-card rounded-2xl overflow-hidden border border-border/50 hover:border-primary/50 transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 h-full flex flex-col">
                    <div className="relative aspect-[16/10] overflow-hidden">
                      <img
                        src={study.image_url || "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&auto=format"}
                        alt={study.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    </div>
                    <div className="p-6 flex flex-col flex-grow">
                      <div className="flex items-center gap-3 mb-3">
                        <Badge variant="secondary" className="font-medium">{study.category}</Badge>
                        <span className="flex items-center gap-1 text-xs text-muted-foreground">
                          <Clock className="h-3 w-3" />
                          {study.read_time} min read
                        </span>
                      </div>
                      <h3 className="font-semibold text-lg mb-2 group-hover:text-primary transition-colors duration-300 line-clamp-2">
                        {study.title}
                      </h3>
                      <p className="text-muted-foreground text-sm line-clamp-2 flex-grow leading-relaxed">
                        {study.summary}
                      </p>
                    </div>
                  </article>
                </Link>
              ))}
            </div>
          )}

          {filteredStudies.length === 0 && (
            <div className="text-center py-16">
              <div className="p-4 rounded-full bg-muted inline-block mb-4">
                <Clock className="h-8 w-8 text-muted-foreground" />
              </div>
              <h3 className="text-lg font-semibold mb-2">No case studies found</h3>
              <p className="text-muted-foreground">
                Check back soon for more success stories in this category.
              </p>
            </div>
          )}
        </div>
      </section>
    </Layout>
  );
}
