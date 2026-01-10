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
import { MediaLogos } from "@/components/home/MediaLogos";
import { ScrollAnimationWrapper } from "@/components/home/ScrollAnimationWrapper";

const Index = () => {
  return (
    <Layout>
      <Hero />
      <MediaLogos />
      <ScrollAnimationWrapper>
        <TrackRecord />
      </ScrollAnimationWrapper>
      <ScrollAnimationWrapper>
        <ProgramsSection />
      </ScrollAnimationWrapper>
      <ScrollAnimationWrapper>
        <ProcessSteps />
      </ScrollAnimationWrapper>
      <ScrollAnimationWrapper>
        <WhyUs />
      </ScrollAnimationWrapper>
      <ScrollAnimationWrapper>
        <ServicesPreview />
      </ScrollAnimationWrapper>
      <ScrollAnimationWrapper>
        <TeamSection />
      </ScrollAnimationWrapper>
      <ScrollAnimationWrapper>
        <CaseStudiesSection />
      </ScrollAnimationWrapper>
      <ScrollAnimationWrapper>
        <QuizCTA />
      </ScrollAnimationWrapper>
      <CTA />
    </Layout>
  );
};

export default Index;