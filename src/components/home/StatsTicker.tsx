import { useEffect, useRef } from "react";

const stats = [
  { value: "$30M+", label: "Saved in Taxes" },
  { value: "$300M+", label: "Invested for Clients" },
  { value: "1,000+", label: "Successful Cases" },
  { value: "$50B+", label: "Combined Net Worth" },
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
    <div className="bg-primary/10 border-y border-primary/20 py-4 overflow-hidden">
      <div ref={tickerRef} className="flex whitespace-nowrap">
        {[...stats, ...stats].map((stat, i) => (
          <div key={i} className="flex items-center gap-2 mx-8">
            <span className="text-2xl font-bold text-primary">{stat.value}</span>
            <span className="text-sm text-foreground/70">{stat.label}</span>
            <span className="mx-4 text-primary/40">•</span>
          </div>
        ))}
      </div>
    </div>
  );
}
