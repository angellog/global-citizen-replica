import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { toast } from "sonner";
import { Trash2, ChevronDown } from "lucide-react";
import { format } from "date-fns";

interface AdminQuizTabProps {
  isAdmin: boolean;
  userId: string | undefined;
}

export function AdminQuizTab({ isAdmin, userId }: AdminQuizTabProps) {
  const queryClient = useQueryClient();
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const { data: responses, isLoading } = useQuery({
    queryKey: ["admin-quiz"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("quiz_responses")
        .select("*")
        .order("created_at", { ascending: false });
      if (error) throw error;
      return data;
    },
    enabled: !!userId && isAdmin,
  });

  const deleteResponse = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from("quiz_responses").delete().eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-quiz"] });
      toast.success("Response deleted");
    },
    onError: () => toast.error("Failed to delete response"),
  });

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          Quiz Responses
          {responses && <Badge variant="secondary">{responses.length}</Badge>}
        </CardTitle>
        <CardDescription>View quiz submissions and recommended programs</CardDescription>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <div className="space-y-4">
            {[1, 2, 3].map((i) => <Skeleton key={i} className="h-16" />)}
          </div>
        ) : responses && responses.length > 0 ? (
          <div className="divide-y">
            {responses.map((resp) => (
              <div key={resp.id} className="py-4">
                <div className="flex items-start justify-between">
                  <div className="space-y-1 flex-1">
                    <p className="font-medium">{resp.email || "Anonymous"}</p>
                    <p className="text-sm text-muted-foreground">
                      {resp.created_at ? format(new Date(resp.created_at), "MMM d, yyyy") : "N/A"}
                    </p>
                    {resp.recommended_programs && resp.recommended_programs.length > 0 && (
                      <div className="flex flex-wrap gap-1 mt-1">
                        {resp.recommended_programs.map((prog, i) => (
                          <Badge key={i} variant="outline" className="text-xs">{prog}</Badge>
                        ))}
                      </div>
                    )}
                    <Collapsible open={expandedId === resp.id} onOpenChange={(open) => setExpandedId(open ? resp.id : null)}>
                      <CollapsibleTrigger asChild>
                        <Button variant="ghost" size="sm" className="mt-1 h-7 px-2 text-xs">
                          <ChevronDown className={`h-3 w-3 mr-1 transition-transform ${expandedId === resp.id ? "rotate-180" : ""}`} />
                          Answers
                        </Button>
                      </CollapsibleTrigger>
                      <CollapsibleContent>
                        <pre className="mt-2 p-3 bg-muted rounded-md text-xs overflow-x-auto max-h-48">
                          {JSON.stringify(resp.answers, null, 2)}
                        </pre>
                      </CollapsibleContent>
                    </Collapsible>
                  </div>
                  <Button variant="ghost" size="icon" onClick={() => deleteResponse.mutate(resp.id)} disabled={deleteResponse.isPending}>
                    <Trash2 className="h-4 w-4 text-destructive" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-center text-muted-foreground py-8">No quiz responses yet.</p>
        )}
      </CardContent>
    </Card>
  );
}
