import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";
import { Plus, Pencil, Loader2 } from "lucide-react";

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

export function ProgramFormDialog({
  program,
  onSuccess,
}: {
  program?: Program;
  onSuccess: () => void;
}) {
  const [open, setOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    title: program?.title || "",
    slug: program?.slug || "",
    country: program?.country || "",
    region: "Europe",
    category: program?.category || "citizenship",
    status: program?.status || "active",
    investment_amount: program?.investment_amount || "",
    timeline: program?.timeline || "",
    description: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      if (program) {
        const { error } = await supabase
          .from("programs")
          .update({
            title: formData.title,
            slug: formData.slug,
            country: formData.country,
            region: formData.region,
            category: formData.category as "citizenship" | "residency",
            status: formData.status as "active" | "coming_soon",
            investment_amount: formData.investment_amount,
            timeline: formData.timeline,
          })
          .eq("id", program.id);

        if (error) throw error;
        toast.success("Program updated successfully");
      } else {
        const { error } = await supabase.from("programs").insert({
          title: formData.title,
          slug: formData.slug,
          country: formData.country,
          region: formData.region,
          category: formData.category as "citizenship" | "residency",
          status: formData.status as "active" | "coming_soon",
          investment_amount: formData.investment_amount,
          timeline: formData.timeline,
          description: formData.description || "Program description coming soon.",
        });

        if (error) throw error;
        toast.success("Program created successfully");
      }

      setOpen(false);
      onSuccess();
    } catch (error) {
      toast.error(program ? "Failed to update program" : "Failed to create program");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        {program ? (
          <Button variant="ghost" size="icon">
            <Pencil className="h-4 w-4" />
          </Button>
        ) : (
          <Button>
            <Plus className="h-4 w-4 mr-2" />
            Add Program
          </Button>
        )}
      </DialogTrigger>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle>{program ? "Edit Program" : "Add New Program"}</DialogTitle>
          <DialogDescription>
            {program ? "Update program details below." : "Fill in the details for the new program."}
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="title">Title</Label>
              <Input id="title" value={formData.title} onChange={(e) => setFormData({ ...formData, title: e.target.value })} required />
            </div>
            <div>
              <Label htmlFor="slug">Slug</Label>
              <Input id="slug" value={formData.slug} onChange={(e) => setFormData({ ...formData, slug: e.target.value })} required />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="country">Country</Label>
              <Input id="country" value={formData.country} onChange={(e) => setFormData({ ...formData, country: e.target.value })} required />
            </div>
            <div>
              <Label htmlFor="region">Region</Label>
              <Input id="region" value={formData.region} onChange={(e) => setFormData({ ...formData, region: e.target.value })} required />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="category">Category</Label>
              <Select value={formData.category} onValueChange={(value: "citizenship" | "residency") => setFormData({ ...formData, category: value })}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="citizenship">Citizenship</SelectItem>
                  <SelectItem value="residency">Residency</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="status">Status</Label>
              <Select value={formData.status} onValueChange={(value: "active" | "coming_soon") => setFormData({ ...formData, status: value })}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="coming_soon">Coming Soon</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="investment">Investment Amount</Label>
              <Input id="investment" value={formData.investment_amount} onChange={(e) => setFormData({ ...formData, investment_amount: e.target.value })} placeholder="From $100,000" required />
            </div>
            <div>
              <Label htmlFor="timeline">Timeline</Label>
              <Input id="timeline" value={formData.timeline} onChange={(e) => setFormData({ ...formData, timeline: e.target.value })} placeholder="3-6 months" required />
            </div>
          </div>
          {!program && (
            <div>
              <Label htmlFor="description">Description</Label>
              <Textarea id="description" value={formData.description} onChange={(e) => setFormData({ ...formData, description: e.target.value })} rows={3} />
            </div>
          )}
          <div className="flex justify-end gap-2">
            <Button type="button" variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? (<><Loader2 className="h-4 w-4 mr-2 animate-spin" />Saving...</>) : (program ? "Update" : "Create")}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
