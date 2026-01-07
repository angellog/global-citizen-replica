import { Layout } from "@/components/layout/Layout";
import { Hero } from "@/components/home/Hero";
import { TrackRecord } from "@/components/home/TrackRecord";
import { ProgramsSection } from "@/components/home/ProgramsSection";
import { ProcessSteps } from "@/components/home/ProcessSteps";
import { WhyUs } from "@/components/home/WhyUs";
import { ServicesPreview } from "@/components/home/ServicesPreview";
import { TeamSection } from "@/components/home/TeamSection";
import { CaseStudiesSection } from "@/components/home/CaseStudiesSection";
import { QuizCTA } from "@/components/home/QuizCTA";
import { CTA } from "@/components/home/CTA";

const Index = () => {
  return (
    <Layout>
      <Hero />
      <TrackRecord />
      <ProgramsSection />
      <ProcessSteps />
      <WhyUs />
      <ServicesPreview />
      <TeamSection />
      <CaseStudiesSection />
      <QuizCTA />
      <CTA />
    </Layout>
  );
};

export default Index;