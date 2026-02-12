import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { toast } from "sonner";
import {
  Trash2,
  Users,
  FileText,
  MessageSquare,
  Globe,
  Mail,
  Phone,
  Calendar,
  BarChart3,
  ClipboardList,
  Newspaper,
} from "lucide-react";
import { format } from "date-fns";

import { ProgramFormDialog } from "@/components/admin/ProgramFormDialog";
import { TeamFormDialog } from "@/components/admin/TeamFormDialog";
import { AdminAnalytics } from "@/components/admin/AdminAnalytics";
import { AdminNewsletterTab } from "@/components/admin/AdminNewsletterTab";
import { AdminQuizTab } from "@/components/admin/AdminQuizTab";
import { AdminCaseStudiesTab } from "@/components/admin/AdminCaseStudiesTab";

type Program = {
  id: string;
  title: string;
  slug: string;
  country: string;
  category: "citizenship" | "residency";
  status: "active" | "coming_soon";
  investment_amount: string;
  timeline: string;
  created_at: string;
};

type Lead = {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  message: string | null;
  program_id: string | null;
  created_at: string;
};

type TeamMember = {
  id: string;
  name: string;
  role: string;
  bio: string | null;
  image_url: string | null;
  order_index: number | null;
};

export default function Admin() {
  const navigate = useNavigate();
  const { user, isLoading: authLoading, isAdmin } = useAuth();
  const queryClient = useQueryClient();
  const [activeTab, setActiveTab] = useState("programs");

  useEffect(() => {
    if (!authLoading && !user) {
      navigate("/auth");
    }
  }, [user, authLoading, navigate]);

  const { data: programs, isLoading: programsLoading } = useQuery({
    queryKey: ["admin-programs"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("programs")
        .select("id, title, slug, country, category, status, investment_amount, timeline, created_at")
        .order("created_at", { ascending: false });
      if (error) throw error;
      return data as Program[];
    },
    enabled: !!user && isAdmin,
  });

  const { data: leads, isLoading: leadsLoading } = useQuery({
    queryKey: ["admin-leads"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("contact_submissions")
        .select("*")
        .order("created_at", { ascending: false });
      if (error) throw error;
      return data as Lead[];
    },
    enabled: !!user && isAdmin,
  });

  const { data: teamMembers, isLoading: teamLoading } = useQuery({
    queryKey: ["admin-team"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("team_members")
        .select("*")
        .order("order_index", { ascending: true });
      if (error) throw error;
      return data as TeamMember[];
    },
    enabled: !!user && isAdmin,
  });

  const { data: newsletterCount } = useQuery({
    queryKey: ["admin-newsletter-count"],
    queryFn: async () => {
      const { count, error } = await supabase
        .from("newsletter_subscribers")
        .select("*", { count: "exact", head: true });
      if (error) throw error;
      return count || 0;
    },
    enabled: !!user && isAdmin,
  });

  const { data: quizCount } = useQuery({
    queryKey: ["admin-quiz-count"],
    queryFn: async () => {
      const { count, error } = await supabase
        .from("quiz_responses")
        .select("*", { count: "exact", head: true });
      if (error) throw error;
      return count || 0;
    },
    enabled: !!user && isAdmin,
  });

  const { data: caseStudyCount } = useQuery({
    queryKey: ["admin-case-study-count"],
    queryFn: async () => {
      const { count, error } = await supabase
        .from("case_studies")
        .select("*", { count: "exact", head: true });
      if (error) throw error;
      return count || 0;
    },
    enabled: !!user && isAdmin,
  });

  const deleteProgram = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from("programs").delete().eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-programs"] });
      toast.success("Program deleted successfully");
    },
    onError: () => toast.error("Failed to delete program"),
  });

  const deleteLead = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from("contact_submissions").delete().eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-leads"] });
      toast.success("Lead deleted successfully");
    },
    onError: () => toast.error("Failed to delete lead"),
  });

  const deleteTeamMember = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from("team_members").delete().eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-team"] });
      toast.success("Team member deleted successfully");
    },
    onError: () => toast.error("Failed to delete team member"),
  });

  if (authLoading) {
    return (
      <Layout>
        <div className="min-h-[60vh] flex items-center justify-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary" />
        </div>
      </Layout>
    );
  }

  if (!user) return null;

  if (!isAdmin) {
    return (
      <Layout>
        <div className="py-24 container-tight text-center">
          <h1 className="text-3xl font-bold mb-4">Access Denied</h1>
          <p className="text-muted-foreground mb-8">You don't have permission to access the admin dashboard.</p>
          <Button onClick={() => navigate("/")}>Go Home</Button>
        </div>
      </Layout>
    );
  }

  const stats = [
    { label: "Programs", value: programs?.length || 0, icon: Globe },
    { label: "Leads", value: leads?.length || 0, icon: MessageSquare },
    { label: "Team", value: teamMembers?.length || 0, icon: Users },
    { label: "Newsletter", value: newsletterCount || 0, icon: Newspaper },
    { label: "Quiz Responses", value: quizCount || 0, icon: ClipboardList },
    { label: "Case Studies", value: caseStudyCount || 0, icon: FileText },
  ];

  return (
    <Layout>
      <section className="py-24">
        <div className="container-tight">
          <div className="mb-8">
            <h1 className="text-3xl font-bold mb-2">Admin Dashboard</h1>
            <p className="text-muted-foreground">Manage programs, leads, and content for Global Citizen.</p>
          </div>

          {/* Stats Overview */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
            {stats.map((stat) => (
              <Card key={stat.label}>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">{stat.label}</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center gap-2">
                    <stat.icon className="h-5 w-5 text-primary" />
                    <span className="text-2xl font-bold">{stat.value}</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Analytics Charts */}
          <AdminAnalytics leads={leads} programs={programs} />

          {/* Main Content Tabs */}
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="mb-6 flex-wrap h-auto gap-1">
              <TabsTrigger value="programs">Programs</TabsTrigger>
              <TabsTrigger value="leads">Leads</TabsTrigger>
              <TabsTrigger value="team">Team</TabsTrigger>
              <TabsTrigger value="newsletter">Newsletter</TabsTrigger>
              <TabsTrigger value="quiz">Quiz</TabsTrigger>
              <TabsTrigger value="case-studies">Case Studies</TabsTrigger>
            </TabsList>

            {/* Programs Tab */}
            <TabsContent value="programs">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                  <div>
                    <CardTitle>Programs</CardTitle>
                    <CardDescription>Manage citizenship and residency programs</CardDescription>
                  </div>
                  <ProgramFormDialog onSuccess={() => queryClient.invalidateQueries({ queryKey: ["admin-programs"] })} />
                </CardHeader>
                <CardContent>
                  {programsLoading ? (
                    <div className="space-y-4">{[1, 2, 3].map((i) => <Skeleton key={i} className="h-16" />)}</div>
                  ) : programs && programs.length > 0 ? (
                    <div className="divide-y">
                      {programs.map((program) => (
                        <div key={program.id} className="flex items-center justify-between py-4">
                          <div>
                            <div className="flex items-center gap-2 mb-1">
                              <h3 className="font-medium">{program.title}</h3>
                              <Badge variant={program.category === "citizenship" ? "default" : "secondary"} className="capitalize">{program.category}</Badge>
                              {program.status === "coming_soon" && <Badge variant="outline">Coming Soon</Badge>}
                            </div>
                            <p className="text-sm text-muted-foreground">{program.country} • {program.investment_amount} • {program.timeline}</p>
                          </div>
                          <div className="flex items-center gap-2">
                            <ProgramFormDialog program={program} onSuccess={() => queryClient.invalidateQueries({ queryKey: ["admin-programs"] })} />
                            <Button variant="ghost" size="icon" onClick={() => deleteProgram.mutate(program.id)} disabled={deleteProgram.isPending}>
                              <Trash2 className="h-4 w-4 text-destructive" />
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-center text-muted-foreground py-8">No programs found. Add your first program!</p>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            {/* Leads Tab */}
            <TabsContent value="leads">
              <Card>
                <CardHeader>
                  <CardTitle>Contact Submissions</CardTitle>
                  <CardDescription>View and manage leads from contact forms</CardDescription>
                </CardHeader>
                <CardContent>
                  {leadsLoading ? (
                    <div className="space-y-4">{[1, 2, 3].map((i) => <Skeleton key={i} className="h-24" />)}</div>
                  ) : leads && leads.length > 0 ? (
                    <div className="divide-y">
                      {leads.map((lead) => (
                        <div key={lead.id} className="py-4">
                          <div className="flex items-start justify-between">
                            <div className="space-y-1">
                              <h3 className="font-medium">{lead.name}</h3>
                              <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                                <span className="flex items-center gap-1"><Mail className="h-3 w-3" />{lead.email}</span>
                                {lead.phone && <span className="flex items-center gap-1"><Phone className="h-3 w-3" />{lead.phone}</span>}
                                <span className="flex items-center gap-1"><Calendar className="h-3 w-3" />{format(new Date(lead.created_at), "MMM d, yyyy")}</span>
                              </div>
                              {lead.message && <p className="text-sm text-muted-foreground mt-2 max-w-2xl">{lead.message}</p>}
                            </div>
                            <Button variant="ghost" size="icon" onClick={() => deleteLead.mutate(lead.id)} disabled={deleteLead.isPending}>
                              <Trash2 className="h-4 w-4 text-destructive" />
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-center text-muted-foreground py-8">No leads yet. Contact form submissions will appear here.</p>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            {/* Team Tab */}
            <TabsContent value="team">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                  <div>
                    <CardTitle>Team Members</CardTitle>
                    <CardDescription>Manage team members displayed on the website</CardDescription>
                  </div>
                  <TeamFormDialog onSuccess={() => queryClient.invalidateQueries({ queryKey: ["admin-team"] })} />
                </CardHeader>
                <CardContent>
                  {teamLoading ? (
                    <div className="space-y-4">{[1, 2, 3].map((i) => <Skeleton key={i} className="h-16" />)}</div>
                  ) : teamMembers && teamMembers.length > 0 ? (
                    <div className="divide-y">
                      {teamMembers.map((member) => (
                        <div key={member.id} className="flex items-center justify-between py-4">
                          <div className="flex items-center gap-4">
                            {member.image_url ? (
                              <img src={member.image_url} alt={member.name} className="w-12 h-12 rounded-full object-cover" />
                            ) : (
                              <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center">
                                <Users className="h-5 w-5 text-muted-foreground" />
                              </div>
                            )}
                            <div>
                              <h3 className="font-medium">{member.name}</h3>
                              <p className="text-sm text-muted-foreground">{member.role}</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <TeamFormDialog member={member} onSuccess={() => queryClient.invalidateQueries({ queryKey: ["admin-team"] })} />
                            <Button variant="ghost" size="icon" onClick={() => deleteTeamMember.mutate(member.id)} disabled={deleteTeamMember.isPending}>
                              <Trash2 className="h-4 w-4 text-destructive" />
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-center text-muted-foreground py-8">No team members found. Add your first team member!</p>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            {/* Newsletter Tab */}
            <TabsContent value="newsletter">
              <AdminNewsletterTab isAdmin={isAdmin} userId={user?.id} />
            </TabsContent>

            {/* Quiz Tab */}
            <TabsContent value="quiz">
              <AdminQuizTab isAdmin={isAdmin} userId={user?.id} />
            </TabsContent>

            {/* Case Studies Tab */}
            <TabsContent value="case-studies">
              <AdminCaseStudiesTab isAdmin={isAdmin} userId={user?.id} />
            </TabsContent>
          </Tabs>
        </div>
      </section>
    </Layout>
  );
}
