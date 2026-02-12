import { useMemo } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { format, parseISO } from "date-fns";

type Lead = {
  id: string;
  name: string;
  email: string;
  program_id: string | null;
  created_at: string;
};

type Program = {
  id: string;
  title: string;
};

interface AdminAnalyticsProps {
  leads: Lead[] | undefined;
  programs: Program[] | undefined;
}

export function AdminAnalytics({ leads, programs }: AdminAnalyticsProps) {
  const leadsOverTime = useMemo(() => {
    if (!leads?.length) return [];
    const grouped: Record<string, number> = {};
    leads.forEach((lead) => {
      const month = format(parseISO(lead.created_at), "yyyy-MM");
      grouped[month] = (grouped[month] || 0) + 1;
    });
    return Object.entries(grouped)
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([month, count]) => ({
        month: format(parseISO(month + "-01"), "MMM yyyy"),
        leads: count,
      }));
  }, [leads]);

  const programPopularity = useMemo(() => {
    if (!leads?.length || !programs?.length) return [];
    const counts: Record<string, number> = {};
    leads.forEach((lead) => {
      if (lead.program_id) {
        counts[lead.program_id] = (counts[lead.program_id] || 0) + 1;
      }
    });
    const programMap = new Map(programs.map((p) => [p.id, p.title]));
    return Object.entries(counts)
      .map(([id, count]) => ({
        program: programMap.get(id) || "Unknown",
        leads: count,
      }))
      .sort((a, b) => b.leads - a.leads)
      .slice(0, 8);
  }, [leads, programs]);

  if (!leads?.length) return null;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Leads Over Time</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={leadsOverTime}>
              <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
              <XAxis dataKey="month" className="text-xs fill-muted-foreground" tick={{ fontSize: 11 }} />
              <YAxis className="text-xs fill-muted-foreground" tick={{ fontSize: 11 }} allowDecimals={false} />
              <Tooltip contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: "8px", color: "hsl(var(--foreground))" }} />
              <Bar dataKey="leads" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {programPopularity.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Popular Programs</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={programPopularity} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                <XAxis type="number" className="text-xs fill-muted-foreground" tick={{ fontSize: 11 }} allowDecimals={false} />
                <YAxis dataKey="program" type="category" width={120} className="text-xs fill-muted-foreground" tick={{ fontSize: 11 }} />
                <Tooltip contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: "8px", color: "hsl(var(--foreground))" }} />
                <Bar dataKey="leads" fill="hsl(var(--accent))" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
