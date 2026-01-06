import { Layout } from "@/components/layout/Layout";
import { Hero } from "@/components/home/Hero";
import { ProgramsSection } from "@/components/home/ProgramsSection";
import { WhyUs } from "@/components/home/WhyUs";
import { CTA } from "@/components/home/CTA";

const Index = () => {
  return (
    <Layout>
      <Hero />
      <ProgramsSection />
      <WhyUs />
      <CTA />
    </Layout>
  );
};

export default Index;