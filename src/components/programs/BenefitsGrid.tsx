import { 
  Check, 
  Plane, 
  Briefcase, 
  Users, 
  Shield, 
  Landmark, 
  GraduationCap, 
  HeartPulse,
  Building,
  Coins,
  Globe
} from "lucide-react";
import { cn } from "@/lib/utils";

interface BenefitsGridProps {
  benefits: string[];
}

const getBenefitIcon = (benefit: string) => {
  const lowerBenefit = benefit.toLowerCase();
  
  if (lowerBenefit.includes("visa") || lowerBenefit.includes("travel")) return Plane;
  if (lowerBenefit.includes("business") || lowerBenefit.includes("work")) return Briefcase;
  if (lowerBenefit.includes("family") || lowerBenefit.includes("spouse") || lowerBenefit.includes("children")) return Users;
  if (lowerBenefit.includes("tax")) return Coins;
  if (lowerBenefit.includes("security") || lowerBenefit.includes("safe")) return Shield;
  if (lowerBenefit.includes("bank") || lowerBenefit.includes("financial")) return Landmark;
  if (lowerBenefit.includes("education") || lowerBenefit.includes("school")) return GraduationCap;
  if (lowerBenefit.includes("health") || lowerBenefit.includes("medical")) return HeartPulse;
  if (lowerBenefit.includes("real estate") || lowerBenefit.includes("property")) return Building;
  if (lowerBenefit.includes("global") || lowerBenefit.includes("international")) return Globe;
  
  return Check;
};

const getBenefitCategory = (benefit: string) => {
  const lowerBenefit = benefit.toLowerCase();
  
  if (lowerBenefit.includes("visa") || lowerBenefit.includes("travel")) return "travel";
  if (lowerBenefit.includes("business") || lowerBenefit.includes("work")) return "business";
  if (lowerBenefit.includes("family")) return "family";
  if (lowerBenefit.includes("tax")) return "financial";
  
  return "general";
};

const categoryColors = {
  travel: "from-blue-500/20 to-blue-500/5 border-blue-500/30",
  business: "from-amber-500/20 to-amber-500/5 border-amber-500/30",
  family: "from-pink-500/20 to-pink-500/5 border-pink-500/30",
  financial: "from-green-500/20 to-green-500/5 border-green-500/30",
  general: "from-primary/20 to-primary/5 border-primary/30",
};

const iconColors = {
  travel: "text-blue-500",
  business: "text-amber-500",
  family: "text-pink-500",
  financial: "text-green-500",
  general: "text-primary",
};

export function BenefitsGrid({ benefits }: BenefitsGridProps) {
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">Key Benefits</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {benefits.map((benefit, index) => {
          const Icon = getBenefitIcon(benefit);
          const category = getBenefitCategory(benefit);
          
          return (
            <div
              key={index}
              className={cn(
                "flex items-start gap-4 p-4 rounded-xl border transition-all duration-300",
                "bg-gradient-to-br hover:scale-[1.02] hover:shadow-md",
                categoryColors[category]
              )}
            >
              <div className={cn(
                "p-2 rounded-lg bg-background/80 shrink-0",
                iconColors[category]
              )}>
                <Icon className="h-5 w-5" />
              </div>
              <span className="text-sm leading-relaxed pt-1">{benefit}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
