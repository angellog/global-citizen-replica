import { Link } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import {
  Globe2,
  Home,
  Shield,
  Briefcase,
  ArrowRight,
  Check,
  Building,
  Scale,
  Plane,
  Users,
} from "lucide-react";

const services = [
  {
    id: "citizenship",
    icon: Globe2,
    title: "Citizenship by Investment",
    description:
      "Obtain a second passport through government-approved investment programs. Gain visa-free travel, business opportunities, and security for your family.",
    benefits: [
      "Visa-free travel to 100+ countries",
      "Right to live, work, and study",
      "Pass citizenship to future generations",
      "Business expansion opportunities",
      "Political and economic stability",
    ],
    programs: ["St. Kitts & Nevis", "Dominica", "Grenada", "Malta", "Turkey", "Vanuatu"],
  },
  {
    id: "residency",
    icon: Home,
    title: "Residency Programs",
    description:
      "Secure legal residency in top destinations worldwide. Enjoy the benefits of living abroad while maintaining ties to your home country.",
    benefits: [
      "Legal right to reside long-term",
      "Access to local healthcare & education",
      "Path to permanent residency or citizenship",
      "No need to renounce current citizenship",
      "Tax optimization opportunities",
    ],
    programs: ["Portugal Golden Visa", "UAE Golden Visa", "Greece Golden Visa", "Spain", "Thailand Elite"],
  },
  {
    id: "tax",
    icon: Shield,
    title: "Tax Optimization",
    description:
      "Legally minimize your global tax burden with expert planning. Restructure your affairs to take advantage of favorable tax jurisdictions.",
    benefits: [
      "Legal tax reduction strategies",
      "International tax planning",
      "Territorial tax system access",
      "Capital gains tax optimization",
      "Wealth preservation structures",
    ],
    programs: ["UAE Tax Residency", "Malta Tax Programs", "Portugal NHR", "Paraguay Residency"],
  },
  {
    id: "asset",
    icon: Briefcase,
    title: "Asset Protection",
    description:
      "Protect your wealth with offshore structures and international diversification. Shield your assets from political, economic, and legal risks.",
    benefits: [
      "Political risk mitigation",
      "Asset diversification",
      "Privacy protection",
      "Lawsuit protection",
      "Currency diversification",
    ],
    programs: ["Offshore Banking", "Trust Structures", "International LLCs", "Real Estate Diversification"],
  },
];

const additionalServices = [
  {
    icon: Building,
    title: "Corporate Setup",
    description: "Establish international companies in favorable jurisdictions.",
  },
  {
    icon: Scale,
    title: "Legal Advisory",
    description: "Expert legal guidance throughout your immigration journey.",
  },
  {
    icon: Plane,
    title: "Relocation Support",
    description: "Full-service relocation assistance for you and your family.",
  },
  {
    icon: Users,
    title: "Family Planning",
    description: "Include your entire family in citizenship and residency applications.",
  },
];

export default function Services() {
  return (
    <Layout>
      {/* Hero */}
      <section className="relative py-24 hero-gradient overflow-hidden">
        {/* Animated gradient orbs */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/4 -right-1/6 w-[500px] h-[500px] rounded-full bg-primary/12 blur-[120px] animate-float" />
          <div className="absolute -bottom-1/4 left-1/6 w-[400px] h-[400px] rounded-full bg-accent/10 blur-[100px] animate-float" style={{ animationDelay: "3s" }} />
        </div>

        {/* Grid dot overlay */}
        <div className="absolute inset-0 bg-grid-pattern opacity-[0.03]" />

        <div className="container-tight relative text-center">
          <h1 className="text-4xl sm:text-5xl font-bold text-hero-foreground mb-6 animate-fade-in-up">
            Our Services
          </h1>
          <p className="text-hero-foreground/70 text-lg max-w-2xl mx-auto animate-fade-in-up" style={{ animationDelay: "100ms" }}>
            Comprehensive solutions for global mobility, wealth protection, and international expansion.
          </p>
        </div>
      </section>

      {/* Main Services */}
      <section className="py-24">
        <div className="container-tight space-y-24">
          {services.map((service, index) => (
            <div
              key={service.id}
              id={service.id}
              className={`flex flex-col ${index % 2 === 1 ? "lg:flex-row-reverse" : "lg:flex-row"} gap-12 items-center`}
            >
              <div className="flex-1 space-y-6">
                <div className="inline-flex p-3 rounded-xl bg-primary/10 text-primary">
                  <service.icon className="h-8 w-8" />
                </div>
                <h2 className="text-3xl font-bold">{service.title}</h2>
                <p className="text-muted-foreground text-lg">{service.description}</p>
                <ul className="space-y-3">
                  {service.benefits.map((benefit) => (
                    <li key={benefit} className="flex items-center gap-3">
                      <div className="p-1 rounded-full bg-success/20 text-success">
                        <Check className="h-4 w-4" />
                      </div>
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
                <Button asChild>
                  <Link to="/contact">
                    Get Started
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </div>
              <div className="flex-1">
                <div className="p-6 rounded-2xl bg-secondary/50 border">
                  <h3 className="font-semibold mb-4">Featured Programs</h3>
                  <div className="flex flex-wrap gap-2">
                    {service.programs.map((program) => (
                      <span
                        key={program}
                        className="px-3 py-1.5 rounded-full bg-background border text-sm"
                      >
                        {program}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Additional Services */}
      <section className="py-24 bg-secondary/30">
        <div className="container-tight">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl font-bold mb-4">Additional Services</h2>
            <p className="text-muted-foreground">
              Beyond our core offerings, we provide comprehensive support for all your global needs.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {additionalServices.map((service) => (
              <div
                key={service.title}
                className="p-6 rounded-2xl bg-card border hover:border-primary/50 transition-colors"
              >
                <div className="p-3 rounded-xl bg-primary/10 text-primary w-fit mb-4">
                  <service.icon className="h-6 w-6" />
                </div>
                <h3 className="font-semibold mb-2">{service.title}</h3>
                <p className="text-muted-foreground text-sm">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24">
        <div className="container-tight text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Get Started?</h2>
          <p className="text-muted-foreground text-lg mb-8 max-w-xl mx-auto">
            Book a free strategy call with our expert team to discuss your goals and find the right solution.
          </p>
          <Button size="lg" asChild>
            <Link to="/contact">
              Book a Strategy Call
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </section>
    </Layout>
  );
}
