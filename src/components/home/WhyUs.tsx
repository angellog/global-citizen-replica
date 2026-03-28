import { Shield, Users, Globe, FileCheck } from "lucide-react";

const features = [
  {
    icon: Shield,
    title: "Rigorous Due Diligence",
    description:
      "Every program we recommend has been thoroughly vetted for legitimacy, stability, and value.",
  },
  {
    icon: Users,
    title: "Expert Guidance",
    description:
      "Our team of immigration specialists guides you through every step of the application process.",
  },
  {
    icon: Globe,
    title: "Global Network",
    description:
      "Direct relationships with government agencies and authorized agents in every program country.",
  },
  {
    icon: FileCheck,
    title: "End-to-End Support",
    description:
      "From initial consultation to passport collection, we handle all documentation and logistics.",
  },
];

export function WhyUs() {
  return (
    <section className="py-24 bg-secondary/50 relative overflow-hidden">
      {/* Subtle background texture */}
      <div className="absolute inset-0 bg-grid-pattern opacity-[0.03]" />
      
      <div className="container-tight relative">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-primary font-medium mb-2 tracking-wide uppercase text-sm">Why Us</p>
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Why Choose Global Citizen?
          </h2>
          <p className="text-muted-foreground text-lg">
            We're not just advisors—we're your partners in securing a better future
            for you and your family.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className="text-center p-6 rounded-2xl bg-background border border-border hover:border-primary/40 transition-all duration-300 hover:shadow-lg hover:shadow-primary/5 hover:-translate-y-1 animate-fade-in group"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-gradient-to-br from-primary/15 to-primary/5 mb-6 group-hover:from-primary/25 group-hover:to-primary/10 transition-all duration-300">
                <feature.icon className="h-7 w-7 text-primary" />
              </div>
              <h3 className="font-semibold text-lg mb-3">{feature.title}</h3>
              <p className="text-muted-foreground text-sm">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
