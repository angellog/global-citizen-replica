import { Link } from "react-router-dom";
import { Clock, DollarSign, MapPin } from "lucide-react";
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
}: ProgramCardProps) {
  const isComingSoon = status === "coming_soon";

  return (
    <Link to={isComingSoon ? "#" : `/programs/${slug}`}>
      <Card
        className={cn(
          "group overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1 h-full",
          isComingSoon && "opacity-75 cursor-not-allowed"
        )}
      >
        <div className="relative aspect-[16/10] overflow-hidden">
          <img
            src={imageUrl || "https://images.unsplash.com/photo-1488085061387-422e29b40080?w=800&auto=format"}
            alt={title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          
          {/* Badges */}
          <div className="absolute top-3 left-3 flex gap-2">
            <Badge
              variant={category === "citizenship" ? "default" : "secondary"}
              className="capitalize"
            >
              {category}
            </Badge>
            {isNew && (
              <Badge className="bg-success text-success-foreground">New</Badge>
            )}
            {isComingSoon && (
              <Badge variant="outline" className="bg-background/80">
                Coming Soon
              </Badge>
            )}
          </div>

          {/* Region */}
          <div className="absolute bottom-3 left-3 flex items-center gap-1 text-white text-sm">
            <MapPin className="h-4 w-4" />
            {region}
          </div>
        </div>

        <CardContent className="p-5 space-y-3">
          <h3 className="font-semibold text-lg line-clamp-1 group-hover:text-primary transition-colors">
            {title}
          </h3>
          
          {shortDescription && (
            <p className="text-muted-foreground text-sm line-clamp-2">
              {shortDescription}
            </p>
          )}

          <div className="flex items-center justify-between pt-2 border-t border-border">
            <div className="flex items-center gap-1 text-sm">
              <DollarSign className="h-4 w-4 text-primary" />
              <span className="font-medium">{investmentAmount}</span>
            </div>
            <div className="flex items-center gap-1 text-sm text-muted-foreground">
              <Clock className="h-4 w-4" />
              <span>{timeline}</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}