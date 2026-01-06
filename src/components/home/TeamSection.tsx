import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Skeleton } from "@/components/ui/skeleton";

const defaultTeam = [
  {
    id: "1",
    name: "Michael Reynolds",
    role: "CEO & Founder",
    bio: "Leading expert in global citizenship with 15+ years of experience",
    image_url: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop",
  },
  {
    id: "2",
    name: "Sarah Chen",
    role: "COO & Client Manager",
    bio: "Ensures seamless client experience from start to finish",
    image_url: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop",
  },
  {
    id: "3",
    name: "Ahmed Al-Rashid",
    role: "UAE Managing Director",
    bio: "Specializes in Middle East residency programs",
    image_url: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop",
  },
  {
    id: "4",
    name: "Elena Martinez",
    role: "Citizenship Manager",
    bio: "Expert in Caribbean and European citizenship programs",
    image_url: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=400&fit=crop",
  },
  {
    id: "5",
    name: "David Thompson",
    role: "International Tax Expert",
    bio: "Helps clients optimize their global tax strategy",
    image_url: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&h=400&fit=crop",
  },
  {
    id: "6",
    name: "Lisa Wong",
    role: "VIP Client Assistant",
    bio: "Dedicated support for high-net-worth clients",
    image_url: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=400&h=400&fit=crop",
  },
];

export function TeamSection() {
  const { data: teamMembers, isLoading } = useQuery({
    queryKey: ["team-members"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("team_members")
        .select("*")
        .order("order_index", { ascending: true });
      
      if (error) throw error;
      return data.length > 0 ? data : null;
    },
  });

  const team = teamMembers || defaultTeam;

  return (
    <section className="py-24 bg-secondary/30">
      <div className="container-tight">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Meet Our Expert Team
          </h2>
          <p className="text-muted-foreground text-lg">
            Dedicated professionals with decades of combined experience in global citizenship and residency.
          </p>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="text-center space-y-3">
                <Skeleton className="w-24 h-24 rounded-full mx-auto" />
                <Skeleton className="h-4 w-20 mx-auto" />
                <Skeleton className="h-3 w-24 mx-auto" />
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
            {team.map((member) => (
              <div
                key={member.id}
                className="text-center group"
              >
                <div className="relative w-28 h-28 mx-auto mb-4">
                  <img
                    src={member.image_url || "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=200&h=200&fit=crop"}
                    alt={member.name}
                    className="w-full h-full object-cover rounded-full border-4 border-background shadow-lg transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <h3 className="font-semibold text-sm">{member.name}</h3>
                <p className="text-muted-foreground text-xs">{member.role}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
