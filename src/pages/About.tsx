import { Layout } from "@/components/layout/Layout";
import { Shield, Users, Globe, Award } from "lucide-react";

const About = () => {
  return (
    <Layout>
      <section className="py-24">
        <div className="container-tight">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h1 className="text-4xl font-bold mb-6">About Global Citizen</h1>
            <p className="text-muted-foreground text-lg">
              We're dedicated to helping individuals and families secure their freedom through legitimate citizenship and residency by investment programs.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
            <div>
              <h2 className="text-2xl font-bold mb-4">Our Mission</h2>
              <p className="text-muted-foreground">
                To provide transparent, expert guidance on citizenship and residency investment programs, ensuring our clients make informed decisions that protect their wealth and expand their global opportunities.
              </p>
            </div>
            <div>
              <h2 className="text-2xl font-bold mb-4">Our Approach</h2>
              <p className="text-muted-foreground">
                We carefully vet every program we recommend, maintaining direct relationships with government agencies and authorized representatives to ensure the highest success rates for our clients.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { icon: Shield, value: "12+", label: "Vetted Programs" },
              { icon: Users, value: "500+", label: "Happy Clients" },
              { icon: Globe, value: "30+", label: "Countries" },
              { icon: Award, value: "98%", label: "Success Rate" },
            ].map((stat) => (
              <div key={stat.label} className="p-6 rounded-2xl bg-secondary/50">
                <stat.icon className="h-8 w-8 text-primary mx-auto mb-3" />
                <p className="text-3xl font-bold">{stat.value}</p>
                <p className="text-muted-foreground text-sm">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default About;