import { Link } from "react-router-dom";
import { ArrowRight, Shield, Clock, Award } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center hero-gradient overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }} />
      </div>

      <div className="container-tight relative z-10">
        <div className="max-w-3xl space-y-8 animate-fade-in-up">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm">
            <Shield className="h-4 w-4" />
            <span>Secure Your Future with a Plan B</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-hero-foreground leading-tight">
            Your Path to Global{" "}
            <span className="text-gradient">Citizenship</span> &{" "}
            <span className="text-gradient">Residency</span>
          </h1>

          <p className="text-lg sm:text-xl text-hero-foreground/70 max-w-2xl">
            Protect your wealth, expand your opportunities, and secure freedom for your family 
            with carefully vetted citizenship and residency by investment programs.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <Button size="lg" asChild>
              <Link to="/contact">
                Book a Strategy Call
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild className="border-hero-foreground/20 text-hero-foreground hover:bg-hero-foreground/10">
              <a href="#programs">Explore Programs</a>
            </Button>
          </div>

          {/* Trust Indicators */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-8 border-t border-hero-foreground/10">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-primary/10">
                <Shield className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="font-semibold text-hero-foreground">Vetted Programs</p>
                <p className="text-sm text-hero-foreground/60">Government-approved only</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-primary/10">
                <Award className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="font-semibold text-hero-foreground">98% Success Rate</p>
                <p className="text-sm text-hero-foreground/60">Proven track record</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-primary/10">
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
    </section>
  );
}