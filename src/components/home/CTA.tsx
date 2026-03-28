import { Link } from "react-router-dom";
import { ArrowRight, Shield, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CalendlyButton } from "@/components/common/CalendlyButton";

export function CTA() {
  return (
    <section className="py-24 hero-gradient relative overflow-hidden">
      {/* Animated background orbs */}
      <div className="absolute inset-0">
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-[100px] animate-float" />
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-accent/10 rounded-full blur-[80px] animate-float" style={{ animationDelay: "3s" }} />
      </div>

      {/* Grid overlay */}
      <div className="absolute inset-0 bg-grid-pattern opacity-20" />

      <div className="container-tight relative z-10">
        <div className="max-w-3xl mx-auto text-center space-y-8">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/30 text-primary text-sm glow-primary-sm">
            <Shield className="h-4 w-4" />
            <span>Start Your Journey Today</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-hero-foreground">
            Ready to Secure Your{" "}
            <span className="text-gradient">Plan B</span>?
          </h2>
          
          <p className="text-lg text-hero-foreground/70 max-w-xl mx-auto">
            Book a free consultation with our experts to discuss your goals and find
            the perfect citizenship or residency program for your situation.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <div className="animate-pulse-glow rounded-lg">
              <CalendlyButton />
            </div>
            <Button 
              size="lg" 
              variant="outline" 
              asChild 
              className="border-hero-foreground/30 text-hero-foreground bg-hero-foreground/5 hover:bg-hero-foreground/15 backdrop-blur-sm"
            >
              <Link to="/programs">
                <Globe className="mr-2 h-5 w-5" />
                Explore Programs
              </Link>
            </Button>
          </div>

          {/* Trust Indicators */}
          <div className="flex flex-wrap justify-center gap-6 pt-8 border-t border-hero-foreground/10">
            {["No obligation consultation", "Expert guidance", "Confidential"].map((text) => (
              <div key={text} className="flex items-center gap-2 text-hero-foreground/60 text-sm">
                <div className="w-2 h-2 rounded-full bg-success" />
                {text}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
