import { useState } from "react";
import { Send, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";

export function Newsletter() {
  const [email, setEmail] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setIsLoading(true);

    const { error } = await supabase
      .from("newsletter_subscribers")
      .insert({ email });

    setIsLoading(false);

    if (error) {
      if (error.code === "23505") {
        // Unique constraint — already subscribed
        toast({
          title: "Already subscribed!",
          description: "This email is already on our list.",
        });
      } else {
        toast({
          title: "Something went wrong",
          description: "Please try again later.",
          variant: "destructive",
        });
      }
      return;
    }

    setIsSubmitted(true);
    toast({
      title: "Successfully subscribed!",
      description: "You'll receive our latest updates and insights.",
    });
  };

  if (isSubmitted) {
    return (
      <div className="flex items-center gap-3 p-4 rounded-lg bg-success/10 border border-success/20">
        <CheckCircle className="h-5 w-5 text-success" />
        <p className="text-sm text-success">Thanks for subscribing!</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex gap-3">
      <Input
        type="email"
        placeholder="Enter your email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
        className="bg-hero-foreground/5 border-hero-foreground/20 text-hero-foreground placeholder:text-hero-foreground/40"
      />
      <Button type="submit" disabled={isLoading}>
        {isLoading ? (
          <span className="animate-spin">⏳</span>
        ) : (
          <Send className="h-4 w-4" />
        )}
      </Button>
    </form>
  );
}
