import { useParams, Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Skeleton } from "@/components/ui/skeleton";
import { ContactForm } from "@/components/forms/ContactForm";
import {
  ArrowLeft,
  MapPin,
  Clock,
  DollarSign,
  Globe,
  Check,
  Building,
  Landmark,
  Coins,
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
            <Link to="/#programs">View All Programs</Link>
          </Button>
        </div>
      </Layout>
    );
  }

  const investmentOptions = program.investment_options as Array<{
    type: string;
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

  const getInvestmentIcon = (type: string) => {
    switch (type.toLowerCase()) {
      case "real estate":
        return Building;
      case "government fund":
      case "donation":
        return Landmark;
      default:
        return Coins;
    }
  };

  return (
    <Layout>
      {/* Hero Section */}
      <section className="pt-24 pb-12 hero-gradient">
        <div className="container-tight">
          <Button variant="ghost" asChild className="text-hero-foreground/70 hover:text-hero-foreground mb-6">
            <Link to="/#programs">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Programs
            </Link>
          </Button>

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <Badge variant={program.category === "citizenship" ? "default" : "secondary"} className="capitalize">
                  {program.category}
                </Badge>
                {program.is_new && (
                  <Badge className="bg-success text-success-foreground">New</Badge>
                )}
              </div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-hero-foreground mb-4">
                {program.title}
              </h1>
              <div className="flex items-center gap-2 text-hero-foreground/70">
                <MapPin className="h-5 w-5" />
                <span>{program.country}, {program.region}</span>
              </div>
            </div>
            <Button size="lg" asChild>
              <a href="#contact-form">Start Your Application</a>
            </Button>
          </div>
        </div>
      </section>

      {/* Key Info Bar */}
      <section className="bg-card border-b">
        <div className="container-tight py-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-primary/10">
                <DollarSign className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Min. Investment</p>
                <p className="font-semibold">{program.investment_amount}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-primary/10">
                <Clock className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Processing Time</p>
                <p className="font-semibold">{program.timeline}</p>
              </div>
            </div>
            {program.visa_free_countries && (
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-primary/10">
                  <Globe className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Visa-Free Access</p>
                  <p className="font-semibold">{program.visa_free_countries}+ Countries</p>
                </div>
              </div>
            )}
            {program.capital && (
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-primary/10">
                  <MapPin className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Capital</p>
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
                <div className="aspect-[16/9] rounded-2xl overflow-hidden">
                  <img
                    src={program.image_url}
                    alt={program.title}
                    className="w-full h-full object-cover"
                  />
                </div>
              )}

              {/* Description */}
              <div>
                <h2 className="text-2xl font-bold mb-4">About This Program</h2>
                <p className="text-muted-foreground leading-relaxed">
                  {program.description}
                </p>
              </div>

              {/* Investment Options */}
              {investmentOptions && investmentOptions.length > 0 && (
                <div>
                  <h2 className="text-2xl font-bold mb-6">Investment Options</h2>
                  <Tabs defaultValue={investmentOptions[0].type} className="w-full">
                    <TabsList className="w-full justify-start flex-wrap h-auto gap-2 bg-transparent p-0">
                      {investmentOptions.map((option) => (
                        <TabsTrigger
                          key={option.type}
                          value={option.type}
                          className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
                        >
                          {option.type}
                        </TabsTrigger>
                      ))}
                    </TabsList>
                    {investmentOptions.map((option) => {
                      const Icon = getInvestmentIcon(option.type);
                      return (
                        <TabsContent key={option.type} value={option.type} className="mt-6">
                          <div className="p-6 rounded-xl border bg-card">
                            <div className="flex items-start gap-4">
                              <div className="p-3 rounded-lg bg-primary/10">
                                <Icon className="h-6 w-6 text-primary" />
                              </div>
                              <div className="flex-1">
                                <h3 className="font-semibold text-lg mb-1">{option.type}</h3>
                                <p className="text-2xl font-bold text-primary mb-3">
                                  {option.amount}
                                </p>
                                <p className="text-muted-foreground">{option.description}</p>
                              </div>
                            </div>
                          </div>
                        </TabsContent>
                      );
                    })}
                  </Tabs>
                </div>
              )}

              {/* Benefits */}
              {benefits && benefits.length > 0 && (
                <div>
                  <h2 className="text-2xl font-bold mb-6">Key Benefits</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {benefits.map((benefit, index) => (
                      <div
                        key={index}
                        className="flex items-start gap-3 p-4 rounded-xl bg-success/5 border border-success/20"
                      >
                        <div className="p-1 rounded-full bg-success/20 text-success shrink-0">
                          <Check className="h-4 w-4" />
                        </div>
                        <span className="text-sm">{benefit}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Requirements */}
              {requirements && requirements.length > 0 && (
                <div>
                  <h2 className="text-2xl font-bold mb-6">Requirements</h2>
                  <ul className="space-y-3">
                    {requirements.map((req, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <span className="flex items-center justify-center w-6 h-6 rounded-full bg-primary/10 text-primary text-sm font-medium shrink-0">
                          {index + 1}
                        </span>
                        <span className="text-muted-foreground">{req}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Process Steps */}
              {processSteps && processSteps.length > 0 && (
                <div>
                  <h2 className="text-2xl font-bold mb-6">Application Process</h2>
                  <div className="relative">
                    <div className="absolute left-4 top-8 bottom-8 w-0.5 bg-border" />
                    <div className="space-y-6">
                      {processSteps.map((step, index) => (
                        <div key={index} className="relative flex items-start gap-6 pl-12">
                          <div className="absolute left-0 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">
                            {index + 1}
                          </div>
                          <p className="text-foreground pt-1">{step}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* FAQs */}
              {faqs && faqs.length > 0 && (
                <div>
                  <h2 className="text-2xl font-bold mb-6">Frequently Asked Questions</h2>
                  <Accordion type="single" collapsible className="w-full">
                    {faqs.map((faq, index) => (
                      <AccordionItem key={index} value={`faq-${index}`}>
                        <AccordionTrigger className="text-left">
                          {faq.question}
                        </AccordionTrigger>
                        <AccordionContent className="text-muted-foreground">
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
              <div id="contact-form" className="sticky top-24 p-6 rounded-2xl border bg-card">
                <h3 className="text-xl font-bold mb-2">Interested in {program.title}?</h3>
                <p className="text-muted-foreground text-sm mb-6">
                  Fill out the form below and our team will reach out to discuss your options.
                </p>
                <ContactForm programId={program.id} programTitle={program.title} />
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
