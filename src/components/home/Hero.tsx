import { Link } from "react-router-dom";
import { ArrowRight, Shield, Clock, Award, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CalendlyButton } from "@/components/common/CalendlyButton";
import { StatsTicker } from "./StatsTicker";

export function Hero() {
  return (
    <section className="relative flex flex-col hero-gradient overflow-hidden">
      {/* Animated gradient orbs */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-1/4 -right-1/4 w-[600px] h-[600px] rounded-full bg-primary/10 blur-[120px] animate-float" />
        <div className="absolute -bottom-1/4 -left-1/4 w-[500px] h-[500px] rounded-full bg-accent/10 blur-[100px] animate-float" style={{ animationDelay: "3s" }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full bg-primary/5 blur-[80px] animate-float" style={{ animationDelay: "1.5s" }} />
      </div>

      {/* Grid dot pattern overlay */}
      <div className="absolute inset-0 bg-grid-pattern opacity-30" />

      {/* Gradient fade to bottom */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-hero/80" />

      <div className="container-tight relative z-10 flex-1 flex items-center min-h-[85vh] py-20">
        <div className="max-w-3xl space-y-8">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/30 text-primary text-sm animate-fade-in glow-primary-sm">
            <Shield className="h-4 w-4" />
            <span>Secure Your Future with a Plan B</span>
          </div>

          {/* Headline */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-hero-foreground leading-tight animate-fade-in-up">
            Your Path to Global{" "}
            <span className="text-gradient">Citizenship</span> &{" "}
            <span className="text-gradient">Residency</span>
          </h1>

          {/* Subheadline */}
          <p className="text-lg sm:text-xl text-hero-foreground/70 max-w-2xl animate-fade-in-up" style={{ animationDelay: "100ms" }}>
            Protect your wealth, expand your opportunities, and secure freedom for your family 
            with carefully vetted citizenship and residency by investment programs.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 animate-fade-in-up" style={{ animationDelay: "200ms" }}>
            <CalendlyButton />
            <Button 
              size="lg" 
              variant="outline" 
              asChild 
              className="border-hero-foreground/30 text-hero-foreground bg-hero-foreground/5 hover:bg-hero-foreground/15 backdrop-blur-sm"
            >
              <Link to="/programs">
                <Play className="mr-2 h-4 w-4" />
                Explore Programs
              </Link>
            </Button>
          </div>

          {/* Trust Indicators */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-8 border-t border-hero-foreground/10 animate-fade-in-up" style={{ animationDelay: "300ms" }}>
            {[
              { icon: Shield, title: "20+ Vetted Programs", sub: "Government-approved only" },
              { icon: Award, title: "98% Success Rate", sub: "Proven track record" },
              { icon: Clock, title: "Fast Processing", sub: "3-6 months average" },
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-3 group p-3 rounded-xl glass-card-dark hover:border-primary/30 transition-all duration-300">
                <div className="p-2 rounded-lg bg-primary/15 group-hover:bg-primary/25 transition-colors">
                  <item.icon className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="font-semibold text-hero-foreground text-sm">{item.title}</p>
                  <p className="text-xs text-hero-foreground/50">{item.sub}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Stats Ticker at Bottom */}
      <StatsTicker />
    </section>
  );
}
