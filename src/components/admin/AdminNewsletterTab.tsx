import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { toast } from "sonner";
import { Trash2, Download } from "lucide-react";
import { format } from "date-fns";

interface AdminNewsletterTabProps {
  isAdmin: boolean;
  userId: string | undefined;
}

export function AdminNewsletterTab({ isAdmin, userId }: AdminNewsletterTabProps) {
  const queryClient = useQueryClient();

  const { data: subscribers, isLoading } = useQuery({
    queryKey: ["admin-newsletter"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("newsletter_subscribers")
        .select("*")
        .order("created_at", { ascending: false });
      if (error) throw error;
      return data;
    },
    enabled: !!userId && isAdmin,
  });

  const deleteSubscriber = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from("newsletter_subscribers").delete().eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-newsletter"] });
      toast.success("Subscriber removed");
    },
    onError: () => toast.error("Failed to remove subscriber"),
  });

  const exportCSV = () => {
    if (!subscribers?.length) return;
    const csv = ["Email,Subscribed Date", ...subscribers.map((s) => `${s.email},${format(new Date(s.created_at), "yyyy-MM-dd")}`)].join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `newsletter-subscribers-${format(new Date(), "yyyy-MM-dd")}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle className="flex items-center gap-2">
            Newsletter Subscribers
            {subscribers && <Badge variant="secondary">{subscribers.length}</Badge>}
          </CardTitle>
          <CardDescription>Manage newsletter email subscribers</CardDescription>
        </div>
        <Button variant="outline" size="sm" onClick={exportCSV} disabled={!subscribers?.length}>
          <Download className="h-4 w-4 mr-2" />
          Export CSV
        </Button>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <div className="space-y-4">
            {[1, 2, 3].map((i) => <Skeleton key={i} className="h-12" />)}
          </div>
        ) : subscribers && subscribers.length > 0 ? (
          <div className="divide-y">
            {subscribers.map((sub) => (
              <div key={sub.id} className="flex items-center justify-between py-3">
                <div>
                  <p className="font-medium">{sub.email}</p>
                  <p className="text-sm text-muted-foreground">{format(new Date(sub.created_at), "MMM d, yyyy")}</p>
                </div>
                <Button variant="ghost" size="icon" onClick={() => deleteSubscriber.mutate(sub.id)} disabled={deleteSubscriber.isPending}>
                  <Trash2 className="h-4 w-4 text-destructive" />
                </Button>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-center text-muted-foreground py-8">No subscribers yet.</p>
        )}
      </CardContent>
    </Card>
  );
}
