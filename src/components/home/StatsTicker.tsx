import { useEffect, useRef } from "react";
import { SITE_STATS } from "@/lib/constants";

const stats = [
  { value: SITE_STATS.taxSaved, label: "Saved in Taxes" },
  { value: SITE_STATS.invested, label: "Invested for Clients" },
  { value: SITE_STATS.clients, label: "Successful Cases" },
  { value: SITE_STATS.netWorth, label: "Combined Net Worth" },
];

export function StatsTicker() {
  const tickerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ticker = tickerRef.current;
    if (!ticker) return;

    let animationId: number;
    let position = 0;
    const speed = 0.5;

    const animate = () => {
      position -= speed;
      if (position <= -ticker.scrollWidth / 2) {
        position = 0;
      }
      ticker.style.transform = `translateX(${position}px)`;
      animationId = requestAnimationFrame(animate);
    };

    animationId = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(animationId);
  }, []);

  return (
    <div className="backdrop-blur-md bg-hero-foreground/5 border-t border-hero-foreground/10 py-5 overflow-hidden">
      <div ref={tickerRef} className="flex whitespace-nowrap">
        {[...stats, ...stats].map((stat, i) => (
          <div key={i} className="flex items-center gap-3 mx-10">
            <span className="text-2xl font-bold text-primary drop-shadow-[0_0_8px_hsl(217_91%_60%/0.4)]">{stat.value}</span>
            <span className="text-sm text-hero-foreground/60 font-medium">{stat.label}</span>
            <span className="mx-4 text-primary/50 text-lg">•</span>
          </div>
        ))}
      </div>
    </div>
  );
}
