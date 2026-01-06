import { Phone, FileSearch, Settings, HeartHandshake } from "lucide-react";

const steps = [
  {
    number: "01",
    icon: Phone,
    title: "Book a Call",
    description: "Schedule a free strategy call with our expert team to discuss your goals.",
  },
  {
    number: "02",
    icon: FileSearch,
    title: "Analyze Options",
    description: "We'll analyze the best programs based on your needs, budget, and timeline.",
  },
  {
    number: "03",
    icon: Settings,
    title: "Implementation",
    description: "Our team handles all paperwork, applications, and government liaisons.",
  },
  {
    number: "04",
    icon: HeartHandshake,
    title: "Ongoing Support",
    description: "Continued guidance and support even after you receive your new status.",
  },
];

export function ProcessSteps() {
  return (
    <section className="py-24">
      <div className="container-tight">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            How It Works
          </h2>
          <p className="text-muted-foreground text-lg">
            Our streamlined process makes obtaining a second citizenship or residency simple and stress-free.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div
              key={step.number}
              className="relative group"
            >
              {/* Connector line */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-12 left-[60%] w-full h-[2px] bg-gradient-to-r from-primary/50 to-primary/20" />
              )}
              
              <div className="relative p-6 rounded-2xl bg-card border border-border hover:border-primary/50 transition-all duration-300 hover:shadow-lg">
                <div className="flex items-center gap-4 mb-4">
                  <span className="text-4xl font-bold text-primary/20">{step.number}</span>
                  <div className="p-3 rounded-xl bg-primary/10 text-primary">
                    <step.icon className="h-6 w-6" />
                  </div>
                </div>
                <h3 className="font-semibold text-lg mb-2">{step.title}</h3>
                <p className="text-muted-foreground text-sm">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
