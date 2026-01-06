import { Users, DollarSign, Globe, TrendingUp } from "lucide-react";

const stats = [
  { icon: Users, value: "1,000+", label: "Successful Clients" },
  { icon: DollarSign, value: "$300M+", label: "Invested for Clients" },
  { icon: Globe, value: "$50B+", label: "Combined Net Worth" },
  { icon: TrendingUp, value: "$30M+", label: "Saved in Taxes" },
];

export function TrackRecord() {
  return (
    <section className="py-16 bg-primary/5 border-y border-primary/10">
      <div className="container-tight">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="inline-flex items-center justify-center p-3 rounded-xl bg-primary/10 text-primary mb-4">
                <stat.icon className="h-6 w-6" />
              </div>
              <p className="text-3xl md:text-4xl font-bold text-foreground mb-1">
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
