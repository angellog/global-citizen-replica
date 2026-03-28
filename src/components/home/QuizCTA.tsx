import { Link } from "react-router-dom";
import { Sparkles, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export function QuizCTA() {
  return (
    <section className="py-16">
      <div className="container-tight">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary via-primary/90 to-accent/80 p-8 md:p-12">
          {/* Animated background shapes */}
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute top-0 right-0 w-96 h-96 bg-hero-foreground/10 rounded-full blur-3xl transform translate-x-1/3 -translate-y-1/3 animate-float" />
            <div className="absolute bottom-0 left-0 w-72 h-72 bg-hero-foreground/10 rounded-full blur-3xl transform -translate-x-1/3 translate-y-1/3 animate-float" style={{ animationDelay: "3s" }} />
            <div className="absolute top-1/2 left-1/2 w-48 h-48 bg-hero-foreground/5 rounded-full blur-2xl animate-float" style={{ animationDelay: "1.5s" }} />
          </div>
          
          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="flex items-start gap-4">
              <div className="p-3 rounded-xl bg-hero-foreground/20 text-hero-foreground backdrop-blur-sm">
                <Sparkles className="h-8 w-8" />
              </div>
              <div>
                <h2 className="text-2xl md:text-3xl font-bold text-hero-foreground mb-2">
                  Not sure which program is right for you?
                </h2>
                <p className="text-hero-foreground/80 max-w-lg">
                  Take our 2-minute quiz to discover the best citizenship and residency options based on your goals, budget, and timeline.
                </p>
              </div>
            </div>
            <Button
              size="lg"
              variant="secondary"
              asChild
              className="shrink-0 bg-hero-foreground text-primary hover:bg-hero-foreground/90 font-semibold shadow-lg"
            >
              <Link to="/quiz">
                Take the Quiz
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
