import { Layout } from "@/components/layout/Layout";
import { Shield, Users, Globe, Award, CheckCircle, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { StatsTicker } from "@/components/home/StatsTicker";
import { FounderSpotlight } from "@/components/home/FounderSpotlight";
import { MediaLogos } from "@/components/home/MediaLogos";
import { TeamSection } from "@/components/home/TeamSection";
import { ScrollAnimationWrapper } from "@/components/home/ScrollAnimationWrapper";
import { SITE_STATS } from "@/lib/constants";

const values = [
  {
    icon: Shield,
    title: "Transparency",
    description: "We provide clear, honest information about every program, including realistic timelines and costs.",
  },
  {
    icon: CheckCircle,
    title: "Due Diligence",
    description: "Every program we recommend undergoes rigorous vetting to ensure legitimacy and reliability.",
  },
  {
    icon: Users,
    title: "Client-Centric",
    description: "Your goals and circumstances guide our recommendations, not commissions or partnerships.",
  },
  {
    icon: Award,
    title: "Excellence",
    description: "We maintain the highest standards in service delivery, achieving a 98% success rate.",
  },
];

const milestones = [
  { year: "2009", event: "Founded in Dubai" },
  { year: "2012", event: "Expanded to Europe" },
  { year: "2015", event: "500th successful case" },
  { year: "2018", event: "Opened Caribbean office" },
  { year: "2021", event: "$200M+ investments facilitated" },
  { year: "2024", event: "1,000+ families served" },
];

const About = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative py-24 hero-gradient overflow-hidden">
        {/* Animated gradient orbs */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-1/4 right-1/4 w-[500px] h-[500px] rounded-full bg-primary/12 blur-[120px] animate-float" />
          <div className="absolute bottom-1/4 -left-1/6 w-[450px] h-[450px] rounded-full bg-accent/10 blur-[100px] animate-float" style={{ animationDelay: "2.5s" }} />
        </div>

        {/* Grid dot overlay */}
        <div className="absolute inset-0 bg-grid-pattern opacity-[0.03]" />

        <div className="container-tight relative">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6 text-hero-foreground animate-fade-in-up">
              About <span className="text-gradient">Global Citizen</span>
            </h1>
            <p className="text-xl text-hero-foreground/70 animate-fade-in-up" style={{ animationDelay: "100ms" }}>
              Since 2009, we've been helping high-net-worth individuals and families
              secure their freedom through legitimate citizenship and residency by investment programs.
            </p>
          </div>
        </div>
      </section>

      {/* Stats Ticker */}
      <StatsTicker />

      {/* Media Logos */}
      <MediaLogos />

      {/* Mission Section */}
      <section className="py-24">
        <div className="container-tight">
          <ScrollAnimationWrapper>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div>
                <p className="text-primary font-medium mb-2">Our Mission</p>
                <h2 className="text-3xl md:text-4xl font-bold mb-6">
                  Empowering Global Freedom
                </h2>
                <div className="space-y-4 text-muted-foreground">
                  <p>
                    We believe everyone deserves the freedom to live, work, and travel without borders 
                    limiting their potential. Our mission is to provide transparent, expert guidance 
                    on citizenship and residency investment programs.
                  </p>
                  <p>
                    We carefully vet every program we recommend, maintaining direct relationships with 
                    government agencies and authorized representatives to ensure the highest success 
                    rates for our clients.
                  </p>
                  <p>
                    Our approach is simple: understand your goals, identify the best options, and guide 
                    you through every step of the journey until you hold your new passport or residency card.
                  </p>
                </div>
                <Button className="mt-6" asChild>
                  <Link to="/contact">
                    Start Your Journey
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </div>

              <div className="grid grid-cols-2 gap-4">
                {[
                  { icon: Shield, value: SITE_STATS.programs, label: "Vetted Programs" },
                  { icon: Users, value: SITE_STATS.clients, label: "Families Served" },
                  { icon: Globe, value: SITE_STATS.countries, label: "Countries" },
                  { icon: Award, value: SITE_STATS.successRate, label: "Success Rate" },
                ].map((stat) => (
                  <div 
                    key={stat.label} 
                    className="p-6 rounded-2xl bg-secondary/50 text-center hover:bg-secondary transition-colors"
                  >
                    <stat.icon className="h-8 w-8 text-primary mx-auto mb-3" />
                    <p className="text-3xl font-bold">{stat.value}</p>
                    <p className="text-muted-foreground text-sm">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </ScrollAnimationWrapper>
        </div>
      </section>

      {/* Founder Spotlight */}
      <FounderSpotlight />

      {/* Values Section */}
      <section className="py-24">
        <div className="container-tight">
          <ScrollAnimationWrapper>
            <div className="text-center mb-16">
              <p className="text-primary font-medium mb-2">Our Values</p>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                What Guides Us
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                These core principles shape every interaction and decision we make.
              </p>
            </div>
          </ScrollAnimationWrapper>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <ScrollAnimationWrapper key={value.title} delay={index * 100}>
                <div className="p-6 rounded-2xl bg-card border border-border hover:border-primary/50 transition-colors h-full">
                  <div className="p-3 rounded-xl bg-primary/10 w-fit mb-4">
                    <value.icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{value.title}</h3>
                  <p className="text-muted-foreground text-sm">{value.description}</p>
                </div>
              </ScrollAnimationWrapper>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-24 bg-muted/30">
        <div className="container-tight">
          <ScrollAnimationWrapper>
            <div className="text-center mb-16">
              <p className="text-primary font-medium mb-2">Our Journey</p>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                15+ Years of Excellence
              </h2>
            </div>
          </ScrollAnimationWrapper>

          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-px bg-border hidden md:block" />
            
            <div className="space-y-8">
              {milestones.map((milestone, index) => (
                <ScrollAnimationWrapper key={milestone.year} delay={index * 100}>
                  <div className={`flex items-center gap-8 ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                    <div className={`flex-1 ${index % 2 === 0 ? 'md:text-right' : 'md:text-left'}`}>
                      <div className="p-6 rounded-xl bg-card border border-border inline-block">
                        <p className="text-2xl font-bold text-primary">{milestone.year}</p>
                        <p className="text-muted-foreground">{milestone.event}</p>
                      </div>
                    </div>
                    <div className="w-4 h-4 rounded-full bg-primary flex-shrink-0 hidden md:block" />
                    <div className="flex-1" />
                  </div>
                </ScrollAnimationWrapper>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <TeamSection />

      {/* CTA Section */}
      <section className="py-24 bg-hero text-hero-foreground">
        <div className="container-tight">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Ready to Secure Your Plan B?
            </h2>
            <p className="text-xl text-hero-foreground/70 mb-8">
              Book a free strategy call to discuss your goals and explore your options.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" asChild>
                <Link to="/contact">
                  Book a Strategy Call
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild className="border-hero-foreground/20 text-hero-foreground hover:bg-hero-foreground/10">
                <Link to="/quiz">Take the Quiz</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default About;
