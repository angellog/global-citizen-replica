import { Globe, MapPin, Banknote, Languages, Plane } from "lucide-react";

interface CountryOverviewProps {
  country: string;
  capital?: string | null;
  currency?: string | null;
  languages?: string[] | null;
  visaFreeCountries?: number | null;
  region: string;
}

export function CountryOverview({
  country,
  capital,
  currency,
  languages,
  visaFreeCountries,
  region,
}: CountryOverviewProps) {
  const items = [
    { icon: MapPin, label: "Capital", value: capital },
    { icon: Globe, label: "Region", value: region },
    { icon: Banknote, label: "Currency", value: currency },
    { icon: Languages, label: "Languages", value: languages?.join(", ") },
    { icon: Plane, label: "Visa-Free Access", value: visaFreeCountries ? `${visaFreeCountries}+ countries` : null },
  ].filter(item => item.value);

  if (items.length === 0) return null;

  return (
    <div className="p-6 rounded-2xl border bg-gradient-to-br from-card to-muted/30">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 rounded-xl bg-primary/10">
          <Globe className="h-5 w-5 text-primary" />
        </div>
        <h2 className="text-xl font-bold">About {country}</h2>
      </div>
      
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
        {items.map((item) => (
          <div key={item.label} className="space-y-1">
            <div className="flex items-center gap-2 text-muted-foreground">
              <item.icon className="h-4 w-4" />
              <span className="text-sm">{item.label}</span>
            </div>
            <p className="font-medium text-sm pl-6">{item.value}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
