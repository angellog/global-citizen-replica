import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export function CTA() {
  return (
    <section className="py-24 hero-gradient">
      <div className="container-tight text-center">
        <div className="max-w-2xl mx-auto space-y-6">
          <h2 className="text-3xl sm:text-4xl font-bold text-hero-foreground">
            Ready to Secure Your Plan B?
          </h2>
          <p className="text-lg text-hero-foreground/70">
            Book a free consultation with our experts to discuss your goals and find
            the perfect citizenship or residency program for your situation.
          </p>
          <Button size="lg" asChild>
            <Link to="/contact">
              Schedule Your Free Consultation
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}