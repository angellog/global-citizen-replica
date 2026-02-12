import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { toast } from "sonner";
import { Plus, Pencil, Loader2 } from "lucide-react";

type CaseStudy = {
  id: string;
  title: string;
  slug: string;
  category: string;
  summary: string | null;
  content: string | null;
  image_url: string | null;
  read_time: number | null;
  published: boolean | null;
  created_at: string | null;
};

export function CaseStudyFormDialog({
  caseStudy,
  onSuccess,
}: {
  caseStudy?: CaseStudy;
  onSuccess: () => void;
}) {
  const [open, setOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    title: caseStudy?.title || "",
    slug: caseStudy?.slug || "",
    category: caseStudy?.category || "",
    summary: caseStudy?.summary || "",
    content: caseStudy?.content || "",
    image_url: caseStudy?.image_url || "",
    read_time: caseStudy?.read_time || 5,
    published: caseStudy?.published || false,
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const payload = {
        title: formData.title,
        slug: formData.slug,
        category: formData.category,
        summary: formData.summary || null,
        content: formData.content || null,
        image_url: formData.image_url || null,
        read_time: formData.read_time,
        published: formData.published,
      };

      if (caseStudy) {
        const { error } = await supabase.from("case_studies").update(payload).eq("id", caseStudy.id);
        if (error) throw error;
        toast.success("Case study updated");
      } else {
        const { error } = await supabase.from("case_studies").insert(payload);
        if (error) throw error;
        toast.success("Case study created");
      }

      setOpen(false);
      onSuccess();
    } catch (error) {
      toast.error(caseStudy ? "Failed to update" : "Failed to create");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        {caseStudy ? (
          <Button variant="ghost" size="icon">
            <Pencil className="h-4 w-4" />
          </Button>
        ) : (
          <Button>
            <Plus className="h-4 w-4 mr-2" />
            Add Case Study
          </Button>
        )}
      </DialogTrigger>
      <DialogContent className="max-w-lg max-h-[85vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{caseStudy ? "Edit Case Study" : "Add Case Study"}</DialogTitle>
          <DialogDescription>
            {caseStudy ? "Update case study details." : "Create a new case study."}
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="cs-title">Title</Label>
              <Input id="cs-title" value={formData.title} onChange={(e) => setFormData({ ...formData, title: e.target.value })} required />
            </div>
            <div>
              <Label htmlFor="cs-slug">Slug</Label>
              <Input id="cs-slug" value={formData.slug} onChange={(e) => setFormData({ ...formData, slug: e.target.value })} required />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="cs-category">Category</Label>
              <Input id="cs-category" value={formData.category} onChange={(e) => setFormData({ ...formData, category: e.target.value })} placeholder="e.g., Citizenship" required />
            </div>
            <div>
              <Label htmlFor="cs-read-time">Read Time (min)</Label>
              <Input id="cs-read-time" type="number" value={formData.read_time} onChange={(e) => setFormData({ ...formData, read_time: parseInt(e.target.value) || 5 })} />
            </div>
          </div>
          <div>
            <Label htmlFor="cs-summary">Summary</Label>
            <Textarea id="cs-summary" value={formData.summary} onChange={(e) => setFormData({ ...formData, summary: e.target.value })} rows={2} />
          </div>
          <div>
            <Label htmlFor="cs-content">Content</Label>
            <Textarea id="cs-content" value={formData.content} onChange={(e) => setFormData({ ...formData, content: e.target.value })} rows={6} />
          </div>
          <div>
            <Label htmlFor="cs-image">Image URL</Label>
            <Input id="cs-image" value={formData.image_url} onChange={(e) => setFormData({ ...formData, image_url: e.target.value })} placeholder="https://..." />
          </div>
          <div className="flex items-center gap-2">
            <Switch checked={formData.published} onCheckedChange={(checked) => setFormData({ ...formData, published: checked })} />
            <Label>Published</Label>
          </div>
          <div className="flex justify-end gap-2">
            <Button type="button" variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? (<><Loader2 className="h-4 w-4 mr-2 animate-spin" />Saving...</>) : (caseStudy ? "Update" : "Create")}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
