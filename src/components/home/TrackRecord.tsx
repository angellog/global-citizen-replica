import { Users, DollarSign, Globe, TrendingUp } from "lucide-react";
import { SITE_STATS } from "@/lib/constants";

const stats = [
  { icon: Users, value: SITE_STATS.clients, label: "Successful Clients", suffix: "" },
  { icon: DollarSign, value: SITE_STATS.invested, label: "Invested for Clients", suffix: "" },
  { icon: Globe, value: SITE_STATS.netWorth, label: "Combined Net Worth", suffix: "" },
  { icon: TrendingUp, value: SITE_STATS.taxSaved, label: "Saved in Taxes", suffix: "" },
];

export function TrackRecord() {
  return (
    <section className="py-20 bg-gradient-to-b from-primary/5 to-transparent">
      <div className="container-tight">
        <div className="text-center mb-12">
          <p className="text-primary font-medium mb-2">Our Track Record</p>
          <h2 className="text-3xl sm:text-4xl font-bold">
            Trusted by High-Net-Worth Individuals Worldwide
          </h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
          {stats.map((stat, index) => (
            <div 
              key={stat.label} 
              className="relative text-center p-6 rounded-2xl bg-card border border-border hover:border-primary/50 hover:shadow-lg transition-all duration-300 group animate-fade-in"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="inline-flex items-center justify-center p-3 rounded-xl bg-primary/10 text-primary mb-4 group-hover:scale-110 transition-transform">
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
