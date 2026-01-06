import { Link } from "react-router-dom";
import { Sparkles, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export function QuizCTA() {
  return (
    <section className="py-16">
      <div className="container-tight">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary to-primary/80 p-8 md:p-12">
          {/* Background decoration */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/2" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-white rounded-full blur-3xl transform -translate-x-1/2 translate-y-1/2" />
          </div>
          
          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="flex items-start gap-4">
              <div className="p-3 rounded-xl bg-white/20 text-white">
                <Sparkles className="h-8 w-8" />
              </div>
              <div>
                <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">
                  Not sure which program is right for you?
                </h2>
                <p className="text-white/80 max-w-lg">
                  Take our 2-minute quiz to discover the best citizenship and residency options based on your goals, budget, and timeline.
                </p>
              </div>
            </div>
            <Button
              size="lg"
              variant="secondary"
              asChild
              className="shrink-0 bg-white text-primary hover:bg-white/90"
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
