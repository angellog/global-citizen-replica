import { useParams, Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Skeleton } from "@/components/ui/skeleton";
import { ContactForm } from "@/components/forms/ContactForm";
import { CountryOverview } from "@/components/programs/CountryOverview";
import { RelatedPrograms } from "@/components/programs/RelatedPrograms";
import { ProcessTimeline } from "@/components/programs/ProcessTimeline";
import { InvestmentOptionCard } from "@/components/programs/InvestmentOptionCard";
import { BenefitsGrid } from "@/components/programs/BenefitsGrid";
import {
  ArrowLeft,
  MapPin,
  Clock,
  DollarSign,
  Globe,
  Shield,
  CheckCircle,
  HelpCircle,
} from "lucide-react";

export default function ProgramDetail() {
  const { slug } = useParams<{ slug: string }>();

  const { data: program, isLoading, error } = useQuery({
    queryKey: ["program", slug],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("programs")
        .select("*")
        .eq("slug", slug)
        .single();

      if (error) throw error;
      return data;
    },
  });

  if (isLoading) {
    return (
      <Layout>
        <div className="py-24 container-tight">
          <Skeleton className="h-8 w-32 mb-6" />
          <Skeleton className="h-12 w-2/3 mb-4" />
          <Skeleton className="h-6 w-1/2 mb-8" />
          <Skeleton className="aspect-[21/9] rounded-2xl mb-12" />
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
              <Skeleton className="h-48" />
              <Skeleton className="h-48" />
            </div>
            <Skeleton className="h-96" />
          </div>
        </div>
      </Layout>
    );
  }

  if (error || !program) {
    return (
      <Layout>
        <div className="py-24 container-tight text-center">
          <h1 className="text-3xl font-bold mb-4">Program Not Found</h1>
          <p className="text-muted-foreground mb-8">
            The program you're looking for doesn't exist or has been removed.
          </p>
          <Button asChild>
            <Link to="/programs">View All Programs</Link>
          </Button>
        </div>
      </Layout>
    );
  }

  const investmentOptions = program.investment_options as Array<{
    name: string;
    amount: string;
    description: string;
  }> | null;

  const faqs = program.faqs as Array<{
    question: string;
    answer: string;
  }> | null;

  const processSteps = program.process_steps as string[] | null;
  const benefits = program.benefits as string[] | null;
  const requirements = program.requirements as string[] | null;

  return (
    <Layout>
      {/* Enhanced Hero Section */}
      <section className="relative pt-20 pb-16 hero-gradient overflow-hidden">
        {/* Background decoration */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 right-20 w-96 h-96 bg-primary rounded-full blur-3xl" />
          <div className="absolute bottom-10 left-10 w-64 h-64 bg-accent rounded-full blur-3xl" />
        </div>
        
        <div className="container-tight relative">
          <Button variant="ghost" asChild className="text-hero-foreground/70 hover:text-hero-foreground mb-8 -ml-4">
            <Link to="/programs">
              <ArrowLeft className="mr-2 h-4 w-4" />
              All Programs
            </Link>
          </Button>

          <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-8">
            <div className="flex-1">
              {/* Badges */}
              <div className="flex flex-wrap items-center gap-3 mb-6">
                <Badge 
                  variant={program.category === "citizenship" ? "default" : "secondary"} 
                  className="capitalize text-sm px-4 py-1.5"
                >
                  {program.category}
                </Badge>
                {program.is_new && (
                  <Badge className="bg-success text-success-foreground text-sm px-4 py-1.5">
                    New Program
                  </Badge>
                )}
                <Badge variant="outline" className="text-hero-foreground/70 border-hero-foreground/20 text-sm px-4 py-1.5">
                  <Shield className="h-3.5 w-3.5 mr-1.5" />
                  Government Approved
                </Badge>
              </div>
              
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-hero-foreground mb-6 leading-tight">
                {program.title}
              </h1>
              
              <div className="flex items-center gap-2 text-hero-foreground/70 text-lg mb-8">
                <MapPin className="h-5 w-5" />
                <span>{program.country}, {program.region}</span>
              </div>

              {program.short_description && (
                <p className="text-hero-foreground/70 text-lg max-w-2xl leading-relaxed">
                  {program.short_description}
                </p>
              )}
            </div>
            
            {/* CTA Card */}
            <div className="lg:w-80 shrink-0">
              <div className="p-6 rounded-2xl bg-hero-foreground/5 border border-hero-foreground/10 backdrop-blur-sm">
                <div className="text-center mb-4">
                  <p className="text-hero-foreground/60 text-sm mb-1">Starting from</p>
                  <p className="text-3xl font-bold text-hero-foreground">{program.investment_amount}</p>
                </div>
                <Button size="lg" className="w-full" asChild>
                  <a href="#contact-form">Start Your Application</a>
                </Button>
                <p className="text-hero-foreground/50 text-xs text-center mt-3">
                  Free consultation • No commitment
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Key Stats Bar */}
      <section className="bg-card border-b sticky top-16 z-40">
        <div className="container-tight py-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-gradient-to-br from-primary/10 to-primary/5">
                <DollarSign className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground uppercase tracking-wide">Investment</p>
                <p className="font-semibold">{program.investment_amount}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-gradient-to-br from-primary/10 to-primary/5">
                <Clock className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground uppercase tracking-wide">Timeline</p>
                <p className="font-semibold">{program.timeline}</p>
              </div>
            </div>
            {program.visa_free_countries && (
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-gradient-to-br from-primary/10 to-primary/5">
                  <Globe className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground uppercase tracking-wide">Visa-Free</p>
                  <p className="font-semibold">{program.visa_free_countries}+ Countries</p>
                </div>
              </div>
            )}
            {program.capital && (
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-gradient-to-br from-primary/10 to-primary/5">
                  <MapPin className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground uppercase tracking-wide">Capital</p>
                  <p className="font-semibold">{program.capital}</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16">
        <div className="container-tight">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Left Column - Details */}
            <div className="lg:col-span-2 space-y-12">
              {/* Program Image */}
              {program.image_url && (
                <div className="aspect-[16/9] rounded-2xl overflow-hidden shadow-2xl">
                  <img
                    src={program.image_url}
                    alt={program.title}
                    className="w-full h-full object-cover"
                  />
                </div>
              )}

              {/* Country Overview */}
              <CountryOverview
                country={program.country}
                capital={program.capital}
                currency={program.currency}
                languages={program.languages}
                visaFreeCountries={program.visa_free_countries}
                region={program.region}
              />

              {/* Description */}
              <div className="space-y-4">
                <h2 className="text-2xl font-bold">About This Program</h2>
                <p className="text-muted-foreground leading-relaxed text-lg">
                  {program.description}
                </p>
              </div>

              {/* Investment Options */}
              {investmentOptions && investmentOptions.length > 0 && (
                <div className="space-y-6">
                  <h2 className="text-2xl font-bold">Investment Options</h2>
                  <div className="grid grid-cols-1 gap-6">
                    {investmentOptions.map((option, index) => (
                      <InvestmentOptionCard 
                        key={option.name}
                        option={option}
                        isPopular={index === 0}
                        index={index}
                      />
                    ))}
                  </div>
                </div>
              )}

              {/* Benefits Grid */}
              {benefits && benefits.length > 0 && (
                <BenefitsGrid benefits={benefits} />
              )}

              {/* Requirements */}
              {requirements && requirements.length > 0 && (
                <div className="space-y-6">
                  <h2 className="text-2xl font-bold">Requirements</h2>
                  <div className="space-y-3">
                    {requirements.map((req, index) => (
                      <div 
                        key={index} 
                        className="flex items-start gap-4 p-4 rounded-xl bg-muted/50 border border-border/50"
                      >
                        <span className="flex items-center justify-center w-7 h-7 rounded-lg bg-primary/10 text-primary text-sm font-bold shrink-0">
                          {index + 1}
                        </span>
                        <span className="text-foreground pt-0.5">{req}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Process Timeline */}
              {processSteps && processSteps.length > 0 && (
                <ProcessTimeline steps={processSteps} />
              )}

              {/* FAQs */}
              {faqs && faqs.length > 0 && (
                <div className="space-y-6">
                  <div className="flex items-center gap-3">
                    <HelpCircle className="h-6 w-6 text-primary" />
                    <h2 className="text-2xl font-bold">Frequently Asked Questions</h2>
                  </div>
                  <Accordion type="single" collapsible className="w-full space-y-3">
                    {faqs.map((faq, index) => (
                      <AccordionItem 
                        key={index} 
                        value={`faq-${index}`}
                        className="border border-border/50 rounded-xl px-4 data-[state=open]:bg-muted/50"
                      >
                        <AccordionTrigger className="text-left hover:no-underline py-4">
                          <span className="font-medium">{faq.question}</span>
                        </AccordionTrigger>
                        <AccordionContent className="text-muted-foreground pb-4">
                          {faq.answer}
                        </AccordionContent>
                      </AccordionItem>
                    ))}
                  </Accordion>
                </div>
              )}
            </div>

            {/* Right Column - Contact Form */}
            <div className="lg:col-span-1">
              <div id="contact-form" className="sticky top-36 space-y-6">
                <div className="p-6 rounded-2xl border bg-card shadow-lg">
                  <div className="flex items-center gap-3 mb-4">
                    <CheckCircle className="h-6 w-6 text-success" />
                    <h3 className="text-xl font-bold">Get Started Today</h3>
                  </div>
                  <p className="text-muted-foreground text-sm mb-6">
                    Fill out the form below and our team will reach out to discuss your options for {program.title}.
                  </p>
                  <ContactForm programId={program.id} />
                </div>
                
                {/* Trust indicators */}
                <div className="p-4 rounded-xl bg-muted/50 border border-border/50">
                  <div className="flex items-center gap-3 text-sm text-muted-foreground">
                    <Shield className="h-5 w-5 text-success shrink-0" />
                    <span>Your information is secure and confidential</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Programs */}
      <section className="py-16 bg-muted/30 border-t">
        <div className="container-tight">
          <RelatedPrograms 
            currentProgramId={program.id}
            category={program.category}
            region={program.region}
          />
        </div>
      </section>
    </Layout>
  );
}
