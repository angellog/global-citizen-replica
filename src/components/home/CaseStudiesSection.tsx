import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Clock, ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";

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
];

export function CaseStudiesSection() {
  const { data: caseStudies, isLoading } = useQuery({
    queryKey: ["case-studies-featured"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("case_studies")
        .select("*")
        .eq("published", true)
        .order("created_at", { ascending: false })
        .limit(3);
      
      if (error) throw error;
      return data.length > 0 ? data : null;
    },
  });

  const studies = caseStudies || defaultCaseStudies;

  return (
    <section className="py-24 bg-secondary/30">
      <div className="container-tight">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-12">
          <div>
            <h2 className="text-3xl sm:text-4xl font-bold mb-2">
              Client Success Stories
            </h2>
            <p className="text-muted-foreground">
              Real results from real clients who trusted us with their journey.
            </p>
          </div>
          <Button variant="outline" asChild>
            <Link to="/case-studies">
              View All Stories
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="space-y-4">
                <Skeleton className="aspect-[16/10] rounded-xl" />
                <Skeleton className="h-4 w-20" />
                <Skeleton className="h-6 w-full" />
                <Skeleton className="h-4 w-3/4" />
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {studies.map((study) => (
              <Link
                key={study.id}
                to={`/case-studies/${study.slug}`}
                className="group"
              >
                <article className="bg-card rounded-2xl overflow-hidden border border-border hover:border-primary/50 transition-all duration-300 hover:shadow-lg h-full flex flex-col">
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <img
                      src={study.image_url || "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&auto=format"}
                      alt={study.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-6 flex flex-col flex-grow">
                    <div className="flex items-center gap-3 mb-3">
                      <Badge variant="secondary">{study.category}</Badge>
                      <span className="flex items-center gap-1 text-xs text-muted-foreground">
                        <Clock className="h-3 w-3" />
                        {study.read_time} min read
                      </span>
                    </div>
                    <h3 className="font-semibold text-lg mb-2 group-hover:text-primary transition-colors line-clamp-2">
                      {study.title}
                    </h3>
                    <p className="text-muted-foreground text-sm line-clamp-2 flex-grow">
                      {study.summary}
                    </p>
                  </div>
                </article>
              </Link>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
