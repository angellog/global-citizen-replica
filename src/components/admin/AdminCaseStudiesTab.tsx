import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Skeleton } from "@/components/ui/skeleton";
import { toast } from "sonner";
import { Trash2 } from "lucide-react";
import { format } from "date-fns";
import { CaseStudyFormDialog } from "./CaseStudyFormDialog";

interface AdminCaseStudiesTabProps {
  isAdmin: boolean;
  userId: string | undefined;
}

export function AdminCaseStudiesTab({ isAdmin, userId }: AdminCaseStudiesTabProps) {
  const queryClient = useQueryClient();

  const { data: caseStudies, isLoading } = useQuery({
    queryKey: ["admin-case-studies"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("case_studies")
        .select("*")
        .order("created_at", { ascending: false });
      if (error) throw error;
      return data;
    },
    enabled: !!userId && isAdmin,
  });

  const deleteCaseStudy = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from("case_studies").delete().eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-case-studies"] });
      toast.success("Case study deleted");
    },
    onError: () => toast.error("Failed to delete case study"),
  });

  const togglePublished = useMutation({
    mutationFn: async ({ id, published }: { id: string; published: boolean }) => {
      const { error } = await supabase.from("case_studies").update({ published }).eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-case-studies"] });
      toast.success("Status updated");
    },
    onError: () => toast.error("Failed to update status"),
  });

  const invalidate = () => queryClient.invalidateQueries({ queryKey: ["admin-case-studies"] });

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle className="flex items-center gap-2">
            Case Studies
            {caseStudies && <Badge variant="secondary">{caseStudies.length}</Badge>}
          </CardTitle>
          <CardDescription>Manage case studies and success stories</CardDescription>
        </div>
        <CaseStudyFormDialog onSuccess={invalidate} />
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <div className="space-y-4">
            {[1, 2, 3].map((i) => <Skeleton key={i} className="h-16" />)}
          </div>
        ) : caseStudies && caseStudies.length > 0 ? (
          <div className="divide-y">
            {caseStudies.map((cs) => (
              <div key={cs.id} className="flex items-center justify-between py-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <h3 className="font-medium">{cs.title}</h3>
                    <Badge variant="outline" className="text-xs">{cs.category}</Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {cs.read_time} min read • {cs.created_at ? format(new Date(cs.created_at), "MMM d, yyyy") : "N/A"}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-muted-foreground">{cs.published ? "Published" : "Draft"}</span>
                    <Switch
                      checked={cs.published || false}
                      onCheckedChange={(checked) => togglePublished.mutate({ id: cs.id, published: checked })}
                    />
                  </div>
                  <CaseStudyFormDialog caseStudy={cs} onSuccess={invalidate} />
                  <Button variant="ghost" size="icon" onClick={() => deleteCaseStudy.mutate(cs.id)} disabled={deleteCaseStudy.isPending}>
                    <Trash2 className="h-4 w-4 text-destructive" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-center text-muted-foreground py-8">No case studies yet. Create your first one!</p>
        )}
      </CardContent>
    </Card>
  );
}
