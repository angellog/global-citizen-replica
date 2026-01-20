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
            <div key={index} className="relative flex gap-6 pb-8 last:pb-0">
              {/* Connecting line */}
              {!isLast && (
                <div className="absolute left-5 top-12 bottom-0 w-0.5 bg-gradient-to-b from-primary to-primary/20" />
              )}
              
              {/* Step number and icon */}
              <div className="relative z-10 flex flex-col items-center">
                <div className={cn(
                  "w-10 h-10 rounded-xl flex items-center justify-center font-bold text-sm shadow-lg",
                  "bg-gradient-to-br from-primary to-primary/80 text-primary-foreground"
                )}>
                  {index + 1}
                </div>
              </div>
              
              {/* Content */}
              <div className="flex-1 pt-1">
                <div className="p-4 rounded-xl bg-muted/50 border border-border/50 hover:border-primary/30 transition-colors">
                  <div className="flex items-start gap-3">
                    <Icon className="h-5 w-5 text-primary shrink-0 mt-0.5" />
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
