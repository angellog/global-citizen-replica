import { Link } from "react-router-dom";
import { Clock, DollarSign, MapPin, Globe, ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface ProgramCardProps {
  id: string;
  title: string;
  slug: string;
  category: "citizenship" | "residency";
  region: string;
  shortDescription?: string | null;
  investmentAmount: string;
  timeline: string;
  imageUrl?: string | null;
  status: "active" | "coming_soon";
  isNew?: boolean;
  visaFreeCountries?: number | null;
  benefits?: string[] | null;
}

export function ProgramCard({
  title,
  slug,
  category,
  region,
  shortDescription,
  investmentAmount,
  timeline,
  imageUrl,
  status,
  isNew,
  visaFreeCountries,
  benefits,
}: ProgramCardProps) {
  const isComingSoon = status === "coming_soon";
  const topBenefits = benefits?.slice(0, 2);

  return (
    <Link to={isComingSoon ? "/contact" : `/programs/${slug}`}>
      <Card
        className={cn(
          "group relative overflow-hidden transition-all duration-500 hover:shadow-2xl hover:shadow-primary/10 hover:-translate-y-2 h-full border-border/50",
          "bg-gradient-to-br from-card to-card/80",
          isComingSoon && "opacity-75"
        )}
      >
        {/* Gradient border glow on hover */}
        <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-primary/0 via-primary/0 to-accent/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-0" style={{ padding: "1px" }}>
          <div className="absolute inset-[1px] rounded-xl bg-card" />
        </div>

        <div className="relative aspect-[16/10] overflow-hidden">
          <img
            src={imageUrl || "https://images.unsplash.com/photo-1488085061387-422e29b40080?w=800&auto=format"}
            alt={title}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
          
          {/* Badges */}
          <div className="absolute top-3 left-3 flex flex-wrap gap-2">
            <Badge
              variant={category === "citizenship" ? "default" : "secondary"}
              className="capitalize shadow-lg backdrop-blur-sm"
            >
              {category}
            </Badge>
            {isNew && (
              <Badge className="bg-success text-success-foreground shadow-lg">New</Badge>
            )}
            {isComingSoon && (
              <Badge variant="outline" className="bg-background/80 shadow-lg backdrop-blur-sm">
                Coming Soon
              </Badge>
            )}
          </div>

          {/* Region & Visa-Free */}
          <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
            <div className="flex items-center gap-1.5 text-white text-sm font-medium">
              <MapPin className="h-4 w-4" />
              {region}
            </div>
            {visaFreeCountries && (
              <div className="flex items-center gap-1.5 text-white/90 text-sm bg-black/30 backdrop-blur-sm px-2 py-1 rounded-full">
                <Globe className="h-3.5 w-3.5" />
                <span>{visaFreeCountries}+ visa-free</span>
              </div>
            )}
          </div>
        </div>

        <CardContent className="relative p-5 space-y-4">
          <div className="space-y-2">
            <h3 className="font-bold text-lg line-clamp-1 group-hover:text-primary transition-colors duration-300">
              {title}
            </h3>
            
            {shortDescription && (
              <p className="text-muted-foreground text-sm line-clamp-2 leading-relaxed">
                {shortDescription}
              </p>
            )}
          </div>

          {/* Quick Benefits */}
          {topBenefits && topBenefits.length > 0 && (
            <div className="space-y-1.5">
              {topBenefits.map((benefit, index) => (
                <div key={index} className="flex items-center gap-2 text-xs text-muted-foreground">
                  <div className="w-1 h-1 rounded-full bg-success shrink-0" />
                  <span className="line-clamp-1">{benefit}</span>
                </div>
              ))}
            </div>
          )}

          <div className="flex items-center justify-between pt-3 border-t border-border/50">
            <div className="flex items-center gap-1.5 text-sm">
              <div className="p-1.5 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors">
                <DollarSign className="h-3.5 w-3.5 text-primary" />
              </div>
              <span className="font-bold">{investmentAmount}</span>
            </div>
            <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
              <Clock className="h-3.5 w-3.5" />
              <span>{timeline}</span>
            </div>
          </div>

          {/* Hover CTA with glow */}
          <div className="flex items-center justify-center gap-2 text-sm font-medium text-primary opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0">
            <span>Learn More</span>
            <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}