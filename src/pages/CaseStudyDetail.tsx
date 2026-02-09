import { useParams, Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Clock, Share2, Calendar } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

const defaultCaseStudies = [
  {
    id: "1",
    title: "How a Tech Entrepreneur Saved $2M in Taxes",
    slug: "tech-entrepreneur-tax-savings",
    category: "Tax Optimization",
    read_time: 5,
    summary: "A Silicon Valley founder leveraged Portugal's NHR program to legally reduce their tax burden while gaining EU residency.",
    content: `
## The Challenge

A successful tech entrepreneur based in California was facing a significant tax burden after the sale of their startup. With a $10M exit, they were looking at paying over $3M in combined federal and state taxes.

## The Solution

After a comprehensive consultation, we identified Portugal's Non-Habitual Resident (NHR) program as the ideal solution. This program offers:

- 10 years of flat 20% tax on Portuguese-sourced income
- Potential exemption on foreign-sourced income
- No wealth tax
- Full access to the EU

## The Process

1. **Initial Assessment** - We evaluated the client's situation and goals
2. **Program Selection** - Portugal NHR was identified as the best fit
3. **Application Preparation** - All documents were prepared within 4 weeks
4. **Residency Approval** - Golden Visa approved in 3 months
5. **Tax Planning** - Structured their affairs for optimal tax efficiency

## The Results

- **$2.1M** saved in taxes over 5 years
- **EU residency** for the entire family
- **Access to Portuguese banking** and real estate investments
- **Path to EU citizenship** in 5 years

## Client Testimonial

> "Global Citizen made the entire process seamless. Their expertise in both immigration and tax planning was invaluable. I couldn't be happier with the results."

*- Tech Founder, California*
    `,
    image_url: null,
    created_at: "2024-01-15",
  },
  {
    id: "2",
    title: "Family Office Secures Caribbean Citizenship in 90 Days",
    slug: "family-office-caribbean-citizenship",
    category: "Citizenship",
    read_time: 4,
    summary: "A prominent family office obtained St. Kitts citizenship for the entire family, providing visa-free access to 150+ countries.",
    content: `
## The Challenge

A Middle Eastern family office was seeking a reliable Plan B for their family. With geopolitical uncertainties in their region, they wanted a second citizenship that would provide:

- Visa-free travel globally
- A safe haven for the family
- Banking access in stable jurisdictions
- Quick processing time

## The Solution

We recommended the St. Kitts and Nevis Citizenship by Investment Program, one of the oldest and most reputable programs in the world.

## Key Benefits Achieved

- **Visa-free access** to 150+ countries including UK and Schengen
- **90-day processing** - faster than most alternatives
- **No residency requirements** - citizenship without relocation
- **Generational wealth protection** - citizenship passes to future generations

## The Process

The entire process from initial consultation to passport in hand took just 90 days:

1. Week 1-2: Document collection and due diligence
2. Week 3-4: Application submission
3. Week 5-10: Government processing
4. Week 11-13: Approval and passport issuance

## Client Testimonial

> "The peace of mind this provides our family is priceless. We now have options we didn't have before."

*- Family Office Principal*
    `,
    image_url: null,
    created_at: "2024-02-20",
  },
];

export default function CaseStudyDetail() {
  const { slug } = useParams<{ slug: string }>();

  const { data: caseStudy, isLoading } = useQuery({
    queryKey: ["case-study", slug],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("case_studies")
        .select("*")
        .eq("slug", slug)
        .eq("published", true)
        .single();
      
      if (error) {
        // Fall back to default data
        return defaultCaseStudies.find(cs => cs.slug === slug) || null;
      }
      return data;
    },
  });

  if (isLoading) {
    return (
      <Layout>
        <div className="py-24">
          <div className="container-tight max-w-3xl">
            <Skeleton className="h-8 w-32 mb-8" />
            <Skeleton className="h-12 w-3/4 mb-4" />
            <Skeleton className="h-6 w-1/2 mb-12" />
            <Skeleton className="h-64 w-full" />
          </div>
        </div>
      </Layout>
    );
  }

  if (!caseStudy) {
    return (
      <Layout>
        <div className="py-24 text-center">
          <div className="container-tight">
            <h1 className="text-2xl font-bold mb-4">Case Study Not Found</h1>
            <p className="text-muted-foreground mb-8">
              The case study you're looking for doesn't exist.
            </p>
            <Button asChild>
              <Link to="/case-studies">View All Case Studies</Link>
            </Button>
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <article className="py-24">
        <div className="container-tight max-w-3xl">
          {/* Back Link */}
          <Link
            to="/case-studies"
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors mb-8"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Case Studies
          </Link>

          {/* Header */}
          <header className="mb-12">
            <div className="flex items-center gap-4 mb-4">
              <span className="px-3 py-1 bg-primary/10 text-primary text-sm font-medium rounded-full">
                {caseStudy.category}
              </span>
              <div className="flex items-center gap-1 text-sm text-muted-foreground">
                <Clock className="h-4 w-4" />
                {caseStudy.read_time} min read
              </div>
            </div>

            <h1 className="text-3xl md:text-4xl font-bold mb-4">
              {caseStudy.title}
            </h1>

            <p className="text-lg text-muted-foreground mb-6">
              {caseStudy.summary}
            </p>

            <div className="flex items-center justify-between border-y border-border py-4">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Calendar className="h-4 w-4" />
                {new Date(caseStudy.created_at || "").toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => {
                  if (navigator.share) {
                    navigator.share({
                      title: caseStudy.title,
                      url: window.location.href,
                    });
                  } else {
                    navigator.clipboard.writeText(window.location.href);
                    // Simple feedback
                    const btn = document.activeElement as HTMLButtonElement;
                    if (btn) btn.textContent = "Link copied!";
                  }
                }}
              >
                <Share2 className="h-4 w-4 mr-2" />
                Share
              </Button>
            </div>
          </header>

          {/* Content */}
          <div className="prose prose-lg max-w-none">
            {caseStudy.content?.split("\n").map((paragraph, index) => {
              // Helper to render inline bold (**text**)
              const renderInline = (text: string) => {
                const parts = text.split(/(\*\*[^*]+\*\*)/g);
                return parts.map((part, i) => {
                  if (part.startsWith("**") && part.endsWith("**")) {
                    return <strong key={i}>{part.slice(2, -2)}</strong>;
                  }
                  return <span key={i}>{part}</span>;
                });
              };

              if (paragraph.startsWith("## ")) {
                return (
                  <h2 key={index} className="text-2xl font-bold mt-8 mb-4">
                    {paragraph.replace("## ", "")}
                  </h2>
                );
              }
              if (paragraph.startsWith("> ")) {
                return (
                  <blockquote
                    key={index}
                    className="border-l-4 border-primary pl-6 my-6 italic text-muted-foreground"
                  >
                    {renderInline(paragraph.replace("> ", ""))}
                  </blockquote>
                );
              }
              if (paragraph.startsWith("- ")) {
                return (
                  <li key={index} className="ml-6">
                    {renderInline(paragraph.replace("- ", ""))}
                  </li>
                );
              }
              if (paragraph.startsWith("*") && paragraph.endsWith("*") && !paragraph.startsWith("**")) {
                return (
                  <p key={index} className="text-sm text-muted-foreground italic">
                    {paragraph.replace(/^\*|\*$/g, "")}
                  </p>
                );
              }
              if (paragraph.match(/^\d+\./)) {
                return (
                  <li key={index} className="ml-6 list-decimal">
                    {renderInline(paragraph.replace(/^\d+\.\s*/, ""))}
                  </li>
                );
              }
              if (paragraph.trim()) {
                return (
                  <p key={index} className="mb-4 text-foreground/80">
                    {renderInline(paragraph)}
                  </p>
                );
              }
              return null;
            })}
          </div>

          {/* CTA */}
          <div className="mt-16 p-8 rounded-2xl bg-primary/5 border border-primary/20 text-center">
            <h3 className="text-xl font-bold mb-2">
              Ready to Write Your Success Story?
            </h3>
            <p className="text-muted-foreground mb-6">
              Book a free consultation to explore your options.
            </p>
            <Button size="lg" asChild>
              <Link to="/contact">Book a Strategy Call</Link>
            </Button>
          </div>
        </div>
      </article>
    </Layout>
  );
}
