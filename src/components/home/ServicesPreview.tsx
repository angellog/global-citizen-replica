import { Link } from "react-router-dom";
import { Globe2, Home, Shield, Briefcase, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const services = [
  {
    icon: Globe2,
    title: "Citizenship by Investment",
    description: "Obtain a second passport through government-approved investment programs.",
    link: "/services#citizenship",
  },
  {
    icon: Home,
    title: "Residency Programs",
    description: "Secure legal residency in top destinations worldwide.",
    link: "/services#residency",
  },
  {
    icon: Shield,
    title: "Tax Optimization",
    description: "Legally minimize your global tax burden with expert planning.",
    link: "/services#tax",
  },
  {
    icon: Briefcase,
    title: "Asset Protection",
    description: "Protect your wealth with offshore structures and diversification.",
    link: "/services#asset",
  },
];

export function ServicesPreview() {
  return (
    <section className="py-24 hero-gradient relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-primary/5 blur-[100px]" />
      </div>

      <div className="container-tight relative">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-primary font-medium mb-2 tracking-wide uppercase text-sm">What We Do</p>
          <h2 className="text-3xl sm:text-4xl font-bold text-hero-foreground mb-4">
            Our Services
          </h2>
          <p className="text-hero-foreground/70 text-lg">
            Comprehensive solutions for global mobility, wealth protection, and international expansion.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service) => (
            <Link
              key={service.title}
              to={service.link}
              className="group p-6 rounded-2xl glass-card-dark hover:border-primary/40 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-primary/10"
            >
              <div className="p-3 rounded-xl bg-gradient-to-br from-primary/25 to-primary/10 text-primary w-fit mb-4 group-hover:from-primary/40 group-hover:to-primary/20 transition-all duration-300">
                <service.icon className="h-6 w-6" />
              </div>
              <h3 className="font-semibold text-lg text-hero-foreground mb-2 group-hover:text-primary transition-colors">
                {service.title}
              </h3>
              <p className="text-hero-foreground/50 text-sm mb-4">
                {service.description}
              </p>
              <span className="flex items-center gap-1 text-primary text-sm font-medium">
                Learn more
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button size="lg" variant="outline" asChild className="border-hero-foreground/20 text-hero-foreground hover:bg-hero-foreground/10">
            <Link to="/services">
              View All Services
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
