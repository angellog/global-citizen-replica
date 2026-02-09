import { Link } from "react-router-dom";
import { ArrowRight, Shield, Clock, Award, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CalendlyButton } from "@/components/common/CalendlyButton";
import { StatsTicker } from "./StatsTicker";

export function Hero() {
  return (
    <section className="relative flex flex-col hero-gradient overflow-hidden">
      {/* Background Pattern - World Map Style */}
      <div className="absolute inset-0 opacity-5">
        <div 
          className="absolute inset-0" 
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1000 500'%3E%3Cpath fill='%23ffffff' d='M150,100 Q200,50 250,100 T350,100 Q400,150 350,200 T250,200 Q200,250 150,200 T50,200 Q0,150 50,100 T150,100 M500,50 Q550,20 600,50 T700,50 Q750,100 700,150 T600,150 Q550,180 500,150 T400,150 Q350,100 400,50 T500,50 M800,150 Q850,120 900,150 T1000,150 Q1050,200 1000,250 T900,250 Q850,280 800,250 T700,250 Q650,200 700,150 T800,150 M200,300 Q250,270 300,300 T400,300 Q450,350 400,400 T300,400 Q250,430 200,400 T100,400 Q50,350 100,300 T200,300 M600,280 Q650,250 700,280 T800,280 Q850,330 800,380 T700,380 Q650,410 600,380 T500,380 Q450,330 500,280 T600,280'/%3E%3C/svg%3E")`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }} 
        />
      </div>

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-hero/50" />

      <div className="container-tight relative z-10 flex-1 flex items-center min-h-[85vh] py-20">
        <div className="max-w-3xl space-y-8">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm animate-fade-in">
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
              className="border-hero-foreground/20 text-hero-foreground hover:bg-hero-foreground/10"
            >
              <Link to="/programs">
                <Play className="mr-2 h-4 w-4" />
                Explore Programs
              </Link>
            </Button>
          </div>

          {/* Trust Indicators */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-8 border-t border-hero-foreground/10 animate-fade-in-up" style={{ animationDelay: "300ms" }}>
            <div className="flex items-center gap-3 group">
              <div className="p-2 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors">
                <Shield className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="font-semibold text-hero-foreground">20+ Vetted Programs</p>
                <p className="text-sm text-hero-foreground/60">Government-approved only</p>
              </div>
            </div>
            <div className="flex items-center gap-3 group">
              <div className="p-2 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors">
                <Award className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="font-semibold text-hero-foreground">98% Success Rate</p>
                <p className="text-sm text-hero-foreground/60">Proven track record</p>
              </div>
            </div>
            <div className="flex items-center gap-3 group">
              <div className="p-2 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors">
                <Clock className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="font-semibold text-hero-foreground">Fast Processing</p>
                <p className="text-sm text-hero-foreground/60">3-6 months average</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Ticker at Bottom */}
      <StatsTicker />
    </section>
  );
}
