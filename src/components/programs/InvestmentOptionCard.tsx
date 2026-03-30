import { Building, Landmark, Coins, TrendingUp, Star } from "lucide-react";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";

interface InvestmentOption {
  name: string;
  amount: string;
  description: string;
}

interface InvestmentOptionCardProps {
  option: InvestmentOption;
  isPopular?: boolean;
  index: number;
}

const getInvestmentIcon = (name: string) => {
  const lowerName = name.toLowerCase();
  if (lowerName.includes("real estate") || lowerName.includes("property")) {
    return Building;
  }
  if (lowerName.includes("fund") || lowerName.includes("ndf") || lowerName.includes("donation") || lowerName.includes("nef") || lowerName.includes("ntf")) {
    return Landmark;
  }
  if (lowerName.includes("business") || lowerName.includes("enterprise")) {
    return TrendingUp;
  }
  return Coins;
};

export function InvestmentOptionCard({ option, isPopular, index }: InvestmentOptionCardProps) {
  const Icon = getInvestmentIcon(option.name);
  
  return (
    <div 
      className={cn(
        "relative p-6 rounded-2xl border transition-all duration-300 group",
        "bg-gradient-to-br from-card to-card/80 backdrop-blur-sm",
        "hover:shadow-xl hover:shadow-primary/5 hover:-translate-y-1",
        isPopular 
          ? "border-primary/50 ring-2 ring-primary/20 hover:ring-primary/40" 
          : "border-border/50 hover:border-primary/30"
      )}
    >
      {/* Popular badge with glow */}
      {isPopular && (
        <div className="absolute -top-3 left-6">
          <Badge className="bg-gradient-to-r from-primary to-accent text-primary-foreground shadow-lg shadow-primary/30 animate-pulse-glow">
            <Star className="h-3 w-3 mr-1 fill-current" />
            Most Popular
          </Badge>
        </div>
      )}
      
      <div className="flex items-start gap-4">
        {/* Icon container with glow */}
        <div className={cn(
          "p-4 rounded-xl transition-all duration-300",
          "bg-gradient-to-br from-primary/10 to-primary/5",
          "group-hover:from-primary/20 group-hover:to-primary/10",
          "group-hover:scale-110 group-hover:shadow-lg group-hover:shadow-primary/20"
        )}>
          <Icon className="h-7 w-7 text-primary" />
        </div>
        
        <div className="flex-1 space-y-3">
          <div>
            <h3 className="font-semibold text-lg group-hover:text-primary transition-colors">
              {option.name}
            </h3>
            <p className="text-3xl font-bold text-primary mt-1 glow-primary">
              {option.amount}
            </p>
          </div>
          
          <p className="text-muted-foreground text-sm leading-relaxed">
            {option.description}
          </p>
        </div>
      </div>
      
      {/* Hover gradient overlay */}
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary/0 to-accent/0 opacity-0 group-hover:opacity-5 transition-opacity pointer-events-none" />
    </div>
  );
}