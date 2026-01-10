import { Calendar, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

interface CalendlyButtonProps {
  className?: string;
  variant?: "default" | "outline" | "ghost";
  size?: "default" | "sm" | "lg";
  showIcon?: boolean;
  children?: React.ReactNode;
}

export function CalendlyButton({ 
  className, 
  variant = "default", 
  size = "lg",
  showIcon = true,
  children 
}: CalendlyButtonProps) {
  const calendlyUrl = "https://calendly.com/globalcitizen/strategy-call"; // Replace with actual Calendly URL

  return (
    <Button
      size={size}
      variant={variant}
      className={className}
      asChild
    >
      <a href={calendlyUrl} target="_blank" rel="noopener noreferrer">
        {showIcon && <Calendar className="mr-2 h-5 w-5" />}
        {children || "Book a Strategy Call"}
        <ArrowRight className="ml-2 h-5 w-5" />
      </a>
    </Button>
  );
}
