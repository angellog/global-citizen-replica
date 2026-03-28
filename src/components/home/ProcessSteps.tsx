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
    <section className="py-24 bg-gradient-to-b from-transparent via-secondary/30 to-transparent">
      <div className="container-tight">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-primary font-medium mb-2 tracking-wide uppercase text-sm">Simple Process</p>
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
              className="relative group animate-fade-in"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Connector line */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-14 left-[60%] w-full h-[2px]">
                  <div className="h-full border-t-2 border-dashed border-primary/30" />
                </div>
              )}
              
              <div className="relative p-6 rounded-2xl bg-card border border-border hover:border-primary/40 transition-all duration-300 hover:shadow-xl hover:shadow-primary/5 hover:-translate-y-1 h-full">
                <div className="flex items-center gap-4 mb-4">
                  <span className="text-5xl font-bold bg-gradient-to-b from-primary/20 to-transparent bg-clip-text text-transparent group-hover:from-primary/40 transition-all">{step.number}</span>
                  <div className="p-3 rounded-xl bg-gradient-to-br from-primary/20 to-primary/5 text-primary group-hover:from-primary group-hover:to-primary/80 group-hover:text-primary-foreground transition-all duration-300">
                    <step.icon className="h-6 w-6" />
                  </div>
                </div>
                <h3 className="font-semibold text-lg mb-2">{step.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
