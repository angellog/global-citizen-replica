import { Award, Globe, Users, TrendingUp } from "lucide-react";
import { SITE_STATS } from "@/lib/constants";

const achievements = [
  { icon: Users, value: SITE_STATS.clients, label: "Clients Served" },
  { icon: Globe, value: SITE_STATS.countries, label: "Countries" },
  { icon: TrendingUp, value: SITE_STATS.invested, label: "Investments Facilitated" },
  { icon: Award, value: SITE_STATS.yearsExperience, label: "Years Experience" },
];

export function FounderSpotlight() {
  return (
    <section className="py-24 bg-hero text-hero-foreground">
      <div className="container-tight">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Founder Image */}
          <div className="relative">
            <div className="aspect-[4/5] rounded-2xl bg-gradient-to-br from-primary/20 to-primary/5 overflow-hidden">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center p-8">
                  <div className="w-32 h-32 rounded-full bg-primary/20 mx-auto mb-6 flex items-center justify-center">
                    <span className="text-4xl font-bold text-primary">MR</span>
                  </div>
                  <p className="text-hero-foreground/60 text-sm">Founder & CEO</p>
                </div>
              </div>
            </div>
            {/* Floating stat card */}
            <div className="absolute -bottom-6 -right-6 bg-card text-card-foreground p-6 rounded-xl shadow-xl">
              <p className="text-3xl font-bold text-primary">98%</p>
              <p className="text-sm text-muted-foreground">Success Rate</p>
            </div>
          </div>

          {/* Founder Info */}
          <div className="space-y-6">
            <div>
              <p className="text-primary font-medium mb-2">Meet the Founder</p>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Michael Reynolds
              </h2>
              <p className="text-lg text-hero-foreground/70">
                CEO & Lead Consultant
              </p>
            </div>

            <div className="space-y-4 text-hero-foreground/80">
              <p>
                With over 15 years of experience in international tax planning and citizenship by investment, 
                Michael has helped hundreds of high-net-worth individuals and families secure their Plan B.
              </p>
              <p>
                A former international tax attorney, Michael founded Global Citizen to provide personalized, 
                transparent guidance to clients seeking freedom through second citizenship and residency programs.
              </p>
              <p>
                He is a regular speaker at wealth management conferences and has been featured in Forbes, 
                Bloomberg, and The Wall Street Journal.
              </p>
            </div>

            {/* Achievements */}
            <div className="grid grid-cols-2 gap-4 pt-6">
              {achievements.map((item) => (
                <div key={item.label} className="flex items-center gap-3 p-3 rounded-lg bg-hero-foreground/5">
                  <div className="p-2 rounded-lg bg-primary/20">
                    <item.icon className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-bold text-hero-foreground">{item.value}</p>
                    <p className="text-xs text-hero-foreground/60">{item.label}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
