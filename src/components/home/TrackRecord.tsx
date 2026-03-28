import { useEffect, useRef, useState } from "react";
import { Users, DollarSign, Globe, TrendingUp } from "lucide-react";
import { SITE_STATS } from "@/lib/constants";

const stats = [
  { icon: Users, value: SITE_STATS.clients, label: "Successful Clients" },
  { icon: DollarSign, value: SITE_STATS.invested, label: "Invested for Clients" },
  { icon: Globe, value: SITE_STATS.netWorth, label: "Combined Net Worth" },
  { icon: TrendingUp, value: SITE_STATS.taxSaved, label: "Saved in Taxes" },
];

export function TrackRecord() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setIsVisible(true); },
      { threshold: 0.3 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="py-20 bg-gradient-to-b from-primary/5 via-primary/3 to-transparent">
      <div className="container-tight">
        <div className="text-center mb-12">
          <p className="text-primary font-medium mb-2 tracking-wide uppercase text-sm">Our Track Record</p>
          <h2 className="text-3xl sm:text-4xl font-bold">
            Trusted by High-Net-Worth Individuals Worldwide
          </h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
          {stats.map((stat, index) => (
            <div 
              key={stat.label} 
              className={`relative text-center p-6 rounded-2xl bg-card border border-border hover:border-primary/50 transition-all duration-500 group hover:shadow-lg hover:shadow-primary/5 ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}
              style={{ animationDelay: `${index * 150}ms` }}
            >
              <div className="inline-flex items-center justify-center p-3 rounded-xl bg-gradient-to-br from-primary/15 to-primary/5 text-primary mb-4 group-hover:scale-110 transition-transform duration-300">
                <stat.icon className="h-6 w-6" />
              </div>
              <p className="text-3xl md:text-4xl font-bold text-foreground mb-1 tracking-tight">
                {stat.value}
              </p>
              <p className="text-muted-foreground text-sm">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
