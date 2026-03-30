import { FileText, Search, Send, CheckCircle2, Clock } from "lucide-react";
import { cn } from "@/lib/utils";

interface ProcessTimelineProps {
  steps: string[];
}

const stepIcons = [FileText, Search, Send, Clock, CheckCircle2];

export function ProcessTimeline({ steps }: ProcessTimelineProps) {
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">Application Process</h2>
      <div className="relative">
        {steps.map((step, index) => {
          const Icon = stepIcons[index % stepIcons.length];
          const isLast = index === steps.length - 1;
          
          return (
            <div key={index} className="relative flex gap-6 pb-8 last:pb-0 group">
              {/* Animated dashed connecting line */}
              {!isLast && (
                <div className="absolute left-5 top-12 bottom-0 w-0.5 border-l-2 border-dashed border-primary/30" 
                  style={{ 
                    backgroundImage: "linear-gradient(to bottom, hsl(var(--primary) / 0.4), hsl(var(--primary) / 0.1))",
                    backgroundSize: "2px 8px",
                  }}
                />
              )}
              
              {/* Step number with pulse */}
              <div className="relative z-10 flex flex-col items-center">
                <div className={cn(
                  "w-10 h-10 rounded-xl flex items-center justify-center font-bold text-sm shadow-lg transition-all duration-300",
                  "bg-gradient-to-br from-primary to-primary/80 text-primary-foreground",
                  "group-hover:scale-110 group-hover:shadow-xl group-hover:shadow-primary/30"
                )}>
                  {index + 1}
                </div>
              </div>
              
              {/* Content with hover lift */}
              <div className="flex-1 pt-1">
                <div className="p-4 rounded-xl bg-muted/50 border border-border/50 transition-all duration-300 group-hover:border-primary/30 group-hover:shadow-lg group-hover:shadow-primary/5 group-hover:-translate-y-0.5">
                  <div className="flex items-start gap-3">
                    <div className="p-1.5 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors">
                      <Icon className="h-5 w-5 text-primary shrink-0" />
                    </div>
                    <p className="text-foreground leading-relaxed">{step}</p>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}