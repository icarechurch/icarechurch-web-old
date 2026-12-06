import { format } from "date-fns";
import {
  BookOpen,
  Calendar,
  Clock,
  Edit,
  Music,
  Plus,
  Search,
  Star,
  Trash2,
  User,
  Video,
} from "lucide-react";
import { useMemo, useState } from "react";
import { toast } from "sonner";
import { AdminPageHeader } from "@/admin/components/AdminPageHeader";
import { AdminStatCard } from "@/admin/components/AdminStatCard";
import { DashboardSkeleton } from "@/admin/components/DashboardSkeleton";
import { INITIAL_SERMON_FORM_DATA } from "@/admin/sermons/sermons.constants";
import {
  useSermonMutations,
  useSermons,
} from "@/domains/sermons/hooks/useSermons";
import type { Sermon, SermonInsert } from "@/domains/sermons/model/sermons.types";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/shared/components/ui/alert-dialog";
import { Badge } from "@/shared/components/ui/badge";
import { Button } from "@/shared/components/ui/button";
import { Card, CardContent } from "@/shared/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/shared/components/ui/dialog";
import { Input } from "@/shared/components/ui/input";
import { Label } from "@/shared/components/ui/label";
import { Switch } from "@/shared/components/ui/switch";
import { Textarea } from "@/shared/components/ui/textarea";

const INITIAL_FORM_DATA = INITIAL_SERMON_FORM_DATA;

export function AdminSermonsPage() {
  const { data: sermons, isLoading } = useSermons();
  const { createSermon, updateSermon, deleteSermon } = useSermonMutations();
  const [isOpen, setIsOpen] = useState(false);
  const [editingSermon, setEditingSermon] = useState<Sermon | null>(null);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [formData, setFormData] = useState<SermonInsert>(INITIAL_FORM_DATA);
  const [searchQuery, setSearchQuery] = useState("");
  const [featuredOnly, setFeaturedOnly] = useState(false);

  const resetForm = () => {
    setFormData(INITIAL_FORM_DATA);
    setEditingSermon(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!(formData.title && formData.speaker && formData.sermon_date)) {
      toast.error("Please fill in all required fields");
      return;
    }

    try {
      if (editingSermon) {
        await updateSermon.mutateAsync({ id: editingSermon.id, ...formData });
        toast.success("Sermon updated successfully");
      } else {
        await createSermon.mutateAsync(formData);
        toast.success("Sermon created successfully");
      }
      setIsOpen(false);
      resetForm();
    } catch {
      toast.error(
        editingSermon ? "Failed to update sermon" : "Failed to create sermon"
      );
    }
  };

  const handleEdit = (sermon: Sermon) => {
    setFormData({
      title: sermon.title,
      description: sermon.description || "",
      speaker: sermon.speaker,
      sermon_date: sermon.sermon_date,
      video_url: sermon.video_url || "",
      audio_url: sermon.audio_url || "",
      scripture_reference: sermon.scripture_reference || "",
      series_name: sermon.series_name || "",
      thumbnail_url: sermon.thumbnail_url || "",
      duration_minutes: sermon.duration_minutes,
      is_featured: sermon.is_featured,
    });
    setEditingSermon(sermon);
    setIsOpen(true);
  };

  const handleDeleteClick = (id: string) => {
    setDeleteId(id);
  };

  const confirmDelete = async () => {
    if (!deleteId) return;
    try {
      await deleteSermon.mutateAsync(deleteId);
      toast.success("Sermon deleted successfully");
    } catch {
      toast.error("Failed to delete sermon");
    } finally {
      setDeleteId(null);
    }
  };

  const handleOpenChange = (open: boolean) => {
    setIsOpen(open);
    if (!open) {
      resetForm();
    }
  };

  const filteredSermons = useMemo(() => {
    if (!sermons) return [];
    const q = searchQuery.trim().toLowerCase();
    return sermons.filter((sermon) => {
      const matchesFeatured = !featuredOnly || sermon.is_featured;
      const matchesSearch =
        !q ||
        sermon.title.toLowerCase().includes(q) ||
        sermon.speaker.toLowerCase().includes(q) ||
        (sermon.series_name?.toLowerCase().includes(q) ?? false) ||
        (sermon.scripture_reference?.toLowerCase().includes(q) ?? false);
      return matchesFeatured && matchesSearch;
    });
  }, [sermons, searchQuery, featuredOnly]);

  if (isLoading) {
    return <DashboardSkeleton cards={3} rows={2} />;
  }

  const sermonCount = sermons?.length || 0;
  const featuredCount = sermons?.filter((s) => s.is_featured).length || 0;
  const videoCount = sermons?.filter((s) => Boolean(s.video_url)).length || 0;

  return (
    <div className="max-w-full space-y-6 overflow-x-hidden pb-6">
      <AdminPageHeader
        actions={
          <Dialog onOpenChange={handleOpenChange} open={isOpen}>
            <DialogTrigger asChild>
              <Button className="w-full sm:w-auto">
                <Plus className="mr-2 h-4 w-4" />
                Add Sermon
              </Button>
            </DialogTrigger>
            <DialogContent className="w-[calc(100%-2rem)] max-w-2xl rounded-xl">
              <DialogHeader>
                <DialogTitle className="font-display text-xl">
                  {editingSermon ? "Edit Sermon" : "Add New Sermon"}
                </DialogTitle>
              </DialogHeader>
              <SermonForm
                editingSermon={editingSermon}
                formData={formData}
                isSubmitting={createSermon.isPending || updateSermon.isPending}
                onFormChange={setFormData}
                onOpenChange={handleOpenChange}
                onSubmit={handleSubmit}
              />
            </DialogContent>
          </Dialog>
        }
        badge={sermonCount > 0 ? `${sermonCount} messages` : undefined}
        description="Publish weekly messages, series info, scripture references, and recordings."
        icon={BookOpen}
        title="Sermons Library"
      />

      {sermonCount > 0 && (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">
          <AdminStatCard
            icon={BookOpen}
            subtitle="Messages in library"
            title="Total Sermons"
            tone="primary"
            value={sermonCount}
          />
          <AdminStatCard
            icon={Star}
            subtitle="Highlighted on site"
            title="Featured"
            tone="amber"
            value={featuredCount}
          />
          <AdminStatCard
            className="col-span-2 sm:col-span-1"
            icon={Video}
            subtitle="With video links"
            title="Video Sermons"
            tone="sky"
            value={videoCount}
          />
        </div>
      )}

      {/* Search & Filter */}
      {sermonCount > 0 && (
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex gap-1.5">
            <Button
              className="h-8 rounded-full px-3 text-xs"
              onClick={() => setFeaturedOnly(false)}
              size="sm"
              variant={featuredOnly ? "outline" : "default"}
            >
              All Messages
            </Button>
            <Button
              className="h-8 rounded-full px-3 text-xs"
              onClick={() => setFeaturedOnly(true)}
              size="sm"
              variant={featuredOnly ? "default" : "outline"}
            >
              <Star className="mr-1.5 h-3 w-3" />
              Featured
            </Button>
          </div>
          <div className="relative w-full sm:w-72">
            <Search className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              className="h-9 bg-card pl-9 text-sm"
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search title, speaker, series..."
              value={searchQuery}
            />
          </div>
        </div>
      )}

      {/* Sermons List */}
      <div className="space-y-3">
        {filteredSermons.length === 0 ? (
          <Card className="border-border/70 border-dashed bg-card/60">
            <CardContent className="py-12 text-center">
              <BookOpen className="mx-auto mb-3 h-10 w-10 text-muted-foreground/60" />
              <p className="font-medium text-foreground">
                {sermonCount === 0
                  ? "No sermons added yet"
                  : "No matching sermons"}
              </p>
              <p className="mt-1 text-muted-foreground text-xs">
                {sermonCount === 0
                  ? "Start by adding your first Sunday sermon."
                  : "Try clearing your search or filter."}
              </p>
            </CardContent>
          </Card>
        ) : (
          filteredSermons.map((sermon) => (
            <SermonCard
              key={sermon.id}
              onDelete={() => handleDeleteClick(sermon.id)}
              onEdit={() => handleEdit(sermon)}
              sermon={sermon}
            />
          ))
        )}
      </div>

      {/* Delete Confirmation Dialog */}
      <AlertDialog
        onOpenChange={(open) => !open && setDeleteId(null)}
        open={!!deleteId}
      >
        <AlertDialogContent className="w-[calc(100%-2rem)] max-w-md rounded-xl">
          <AlertDialogHeader>
            <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently delete the
              sermon and all associated data.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
              onClick={confirmDelete}
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}

interface SermonFormProps {
  editingSermon: Sermon | null;
  formData: SermonInsert;
  isSubmitting: boolean;
  onFormChange: (data: SermonInsert) => void;
  onOpenChange: (open: boolean) => void;
  onSubmit: (e: React.FormEvent) => Promise<void>;
}

function SermonForm({
  editingSermon,
  formData,
  isSubmitting,
  onFormChange,
  onOpenChange,
  onSubmit,
}: SermonFormProps) {
  return (
    <form className="space-y-4" onSubmit={onSubmit}>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor="title">Title *</Label>
          <Input
            id="title"
            onChange={(e) => onFormChange({ ...formData, title: e.target.value })}
            required
            value={formData.title}
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="speaker">Speaker *</Label>
          <Input
            id="speaker"
            onChange={(e) =>
              onFormChange({ ...formData, speaker: e.target.value })
            }
            required
            value={formData.speaker}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor="sermon_date">Sermon Date *</Label>
          <Input
            id="sermon_date"
            onChange={(e) =>
              onFormChange({ ...formData, sermon_date: e.target.value })
            }
            required
            type="date"
            value={formData.sermon_date}
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="duration_minutes">Duration (minutes)</Label>
          <Input
            id="duration_minutes"
            onChange={(e) =>
              onFormChange({
                ...formData,
                duration_minutes: e.target.value
                  ? Number.parseInt(e.target.value, 10)
                  : null,
              })
            }
            type="number"
            value={formData.duration_minutes || ""}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor="scripture_reference">Scripture Reference</Label>
          <Input
            id="scripture_reference"
            onChange={(e) =>
              onFormChange({
                ...formData,
                scripture_reference: e.target.value,
              })
            }
            placeholder="e.g., John 3:16"
            value={formData.scripture_reference}
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="series_name">Series Name</Label>
          <Input
            id="series_name"
            onChange={(e) =>
              onFormChange({ ...formData, series_name: e.target.value })
            }
            value={formData.series_name}
          />
        </div>
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="description">Description</Label>
        <Textarea
          id="description"
          onChange={(e) =>
            onFormChange({ ...formData, description: e.target.value })
          }
          placeholder="Add a description of the sermon..."
          rows={3}
          value={formData.description}
        />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor="video_url">Video URL</Label>
          <Input
            id="video_url"
            onChange={(e) =>
              onFormChange({ ...formData, video_url: e.target.value })
            }
            placeholder="https://youtube.com/watch?v=..."
            type="url"
            value={formData.video_url}
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="audio_url">Audio URL</Label>
          <Input
            id="audio_url"
            onChange={(e) =>
              onFormChange({ ...formData, audio_url: e.target.value })
            }
            placeholder="https://example.com/sermon.mp3"
            type="url"
            value={formData.audio_url}
          />
        </div>
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="thumbnail_url">Thumbnail Image URL</Label>
        <Input
          id="thumbnail_url"
          onChange={(e) =>
            onFormChange({
              ...formData,
              thumbnail_url: e.target.value,
            })
          }
          placeholder="https://example.com/image.jpg"
          type="url"
          value={formData.thumbnail_url}
        />
      </div>

      <div className="flex items-center justify-between rounded-xl border border-border/70 bg-muted/20 px-4 py-3">
        <div>
          <Label className="font-medium text-sm" htmlFor="is_featured">
            Featured sermon
          </Label>
          <p className="text-muted-foreground text-xs">
            Highlight this message prominently on the Sermons page.
          </p>
        </div>
        <Switch
          checked={formData.is_featured}
          id="is_featured"
          onCheckedChange={(checked) =>
            onFormChange({ ...formData, is_featured: checked })
          }
        />
      </div>

      <div className="flex flex-col-reverse gap-2 pt-2 sm:flex-row sm:justify-end">
        <Button
          onClick={() => onOpenChange(false)}
          type="button"
          variant="outline"
        >
          Cancel
        </Button>
        <Button disabled={isSubmitting} type="submit">
          {editingSermon ? "Update Sermon" : "Add Sermon"}
        </Button>
      </div>
    </form>
  );
}

interface SermonCardProps {
  sermon: Sermon;
  onEdit: () => void;
  onDelete: () => void;
}

function SermonCard({ sermon, onEdit, onDelete }: SermonCardProps) {
  return (
    <Card className="overflow-hidden border-border/70 shadow-xs transition-all duration-200 hover:border-primary/30 hover:shadow-sm">
      <CardContent className="p-4 sm:p-5">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex min-w-0 flex-1 items-start gap-4">
            <div className="hidden h-20 w-32 shrink-0 overflow-hidden rounded-lg border border-border/70 bg-muted/40 sm:block">
              {sermon.thumbnail_url ? (
                <img
                  alt={sermon.title}
                  className="h-full w-full object-cover"
                  src={sermon.thumbnail_url}
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-primary/15 to-church-gold/30">
                  <BookOpen className="h-6 w-6 text-primary/60" />
                </div>
              )}
            </div>

            <div className="min-w-0 flex-1">
              <div className="mb-1.5 flex flex-wrap items-center gap-2">
                <h3 className="break-words font-display font-semibold text-base sm:text-lg">
                  {sermon.title}
                </h3>
                {sermon.is_featured && (
                  <Badge className="shrink-0 rounded-full bg-church-gold text-church-navy">
                    <Star className="mr-1 h-3 w-3" />
                    Featured
                  </Badge>
                )}
                {sermon.series_name && (
                  <Badge className="rounded-full" variant="outline">
                    {sermon.series_name}
                  </Badge>
                )}
              </div>

              <div className="mb-2.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-muted-foreground text-xs sm:text-sm">
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="h-3.5 w-3.5 text-primary" />
                  {format(new Date(sermon.sermon_date), "MMM d, yyyy")}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <User className="h-3.5 w-3.5 text-primary" />
                  {sermon.speaker}
                </span>
                {sermon.duration_minutes && (
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5" />
                    {sermon.duration_minutes} min
                  </span>
                )}
                {sermon.scripture_reference && (
                  <span className="inline-flex items-center gap-1.5">
                    <BookOpen className="h-3.5 w-3.5" />
                    {sermon.scripture_reference}
                  </span>
                )}
              </div>

              {sermon.description && (
                <p className="mb-2.5 line-clamp-2 text-muted-foreground text-xs sm:text-sm">
                  {sermon.description}
                </p>
              )}

              <div className="flex flex-wrap gap-1.5">
                {sermon.video_url && (
                  <Badge className="rounded-full text-xs" variant="secondary">
                    <Video className="mr-1 h-3 w-3" />
                    Video
                  </Badge>
                )}
                {sermon.audio_url && (
                  <Badge className="rounded-full text-xs" variant="secondary">
                    <Music className="mr-1 h-3 w-3" />
                    Audio
                  </Badge>
                )}
              </div>
            </div>
          </div>

          <div className="flex shrink-0 justify-end gap-1.5">
            <Button
              aria-label="Edit sermon"
              className="h-8 w-8 sm:h-9 sm:w-9"
              onClick={onEdit}
              size="icon"
              variant="outline"
            >
              <Edit className="h-4 w-4" />
            </Button>
            <Button
              aria-label="Delete sermon"
              className="h-8 w-8 text-destructive hover:bg-destructive hover:text-destructive-foreground sm:h-9 sm:w-9"
              onClick={onDelete}
              size="icon"
              variant="outline"
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
