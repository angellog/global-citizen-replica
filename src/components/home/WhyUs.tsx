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
    <section className="py-24 bg-secondary/50">
      <div className="container-tight">
        <div className="text-center max-w-2xl mx-auto mb-16">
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
              className="text-center p-6 rounded-2xl bg-background shadow-sm hover:shadow-md transition-shadow animate-fade-in"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-primary/10 mb-6">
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