import { format } from "date-fns";
import {
  Calendar,
  CalendarClock,
  CalendarX,
  CheckCircle,
  Info,
  MapPin,
  Pencil,
  Plus,
  Search,
  Sparkles,
  Trash2,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { toast } from "sonner";
import { AdminPageHeader } from "@/admin/components/AdminPageHeader";
import { DashboardSkeleton } from "@/admin/components/DashboardSkeleton";
import {
  createDefaultEventForm,
  type EventFormState,
  eventToFormState,
  getErrorMessage,
  validateEventForm,
} from "@/admin/events/events.constants";
import {
  useEventPopupSettings,
  useUpdateEventPopupSettings,
} from "@/domains/event-popup/hooks/useEventPopup";
import { useEventMutations } from "@/domains/events/hooks/useEventMutations";
import { useEvents } from "@/domains/events/hooks/useEvents";
import type { Event, EventInsert } from "@/domains/events/model/events.types";
import { ImageUpload } from "@/shared/components/media/ImageUpload";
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
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/shared/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/shared/components/ui/dialog";
import { Input } from "@/shared/components/ui/input";
import { Label } from "@/shared/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/shared/components/ui/select";
import { Switch } from "@/shared/components/ui/switch";
import { Textarea } from "@/shared/components/ui/textarea";

type StatusFilter = "all" | "scheduled" | "postponed" | "done";

const STATUS_BADGE_CLASSES: Record<string, string> = {
  scheduled:
    "border-sky-200 bg-sky-50 text-sky-700 dark:border-sky-900 dark:bg-sky-950/40 dark:text-sky-300",
  postponed:
    "border-amber-200 bg-amber-50 text-amber-700 dark:border-amber-900 dark:bg-amber-950/40 dark:text-amber-300",
  done: "border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-300",
};

export function AdminEventsPage() {
  const { data: events, isLoading } = useEvents();
  const { createEvent, updateEvent, deleteEvent } = useEventMutations();
  const { data: popupSettings, isLoading: popupSettingsLoading } =
    useEventPopupSettings();
  const updateEventPopupSettings = useUpdateEventPopupSettings();

  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<Event | null>(null);
  const [form, setForm] = useState<EventFormState>(createDefaultEventForm());
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [popupEnabled, setPopupEnabled] = useState(false);
  const [popupEventId, setPopupEventId] = useState<string>("none");
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");

  useEffect(() => {
    if (!popupSettings) return;

    setPopupEnabled(popupSettings.is_enabled);
    setPopupEventId(popupSettings.event_id ?? "none");
  }, [popupSettings]);

  const hasPopupSettingsChanges = useMemo(() => {
    if (!popupSettings) return false;

    const currentEventId = popupSettings.event_id ?? "none";
    return (
      popupEnabled !== popupSettings.is_enabled ||
      popupEventId !== currentEventId
    );
  }, [popupEnabled, popupEventId, popupSettings]);

  const filteredEvents = useMemo(() => {
    if (!events) return [];
    return events.filter((event) => {
      const matchesStatus =
        statusFilter === "all" || event.status === statusFilter;
      const query = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !query ||
        event.title.toLowerCase().includes(query) ||
        (event.location?.toLowerCase().includes(query) ?? false);
      return matchesStatus && matchesSearch;
    });
  }, [events, searchQuery, statusFilter]);

  const resetForm = () => {
    setForm(createDefaultEventForm());
    setEditing(null);
  };

  const handleSave = async () => {
    if (!validateEventForm(form)) {
      toast.error("Title and date are required");
      return;
    }
    try {
      if (editing) {
        await updateEvent.mutateAsync({ id: editing.id, ...form });
        toast.success("Event updated");
      } else {
        await createEvent.mutateAsync(form as EventInsert);
        toast.success("Event created");
      }
      setOpen(false);
      resetForm();
    } catch (error: unknown) {
      toast.error(getErrorMessage(error));
    }
  };

  const handleDeleteClick = (id: string) => {
    setDeleteId(id);
  };

  const confirmDelete = async () => {
    if (!deleteId) return;
    try {
      await deleteEvent.mutateAsync(deleteId);
      toast.success("Deleted");
    } catch (error: unknown) {
      toast.error(getErrorMessage(error));
    } finally {
      setDeleteId(null);
    }
  };

  const openEdit = (event: Event) => {
    setEditing(event);
    setForm(eventToFormState(event));
    setOpen(true);
  };

  const handleSavePopupSettings = async () => {
    if (popupEnabled && popupEventId === "none") {
      toast.error("Please select an event before enabling the popup.");
      return;
    }

    try {
      await updateEventPopupSettings.mutateAsync({
        event_id: popupEventId === "none" ? null : popupEventId,
        is_enabled: popupEnabled,
      });
      toast.success("Popup settings updated.");
    } catch (error: unknown) {
      toast.error(getErrorMessage(error));
    }
  };

  if (isLoading) {
    return <DashboardSkeleton cards={3} rows={2} showStatCards={false} />;
  }

  return (
    <div className="space-y-6 pb-6">
      <AdminPageHeader
        actions={
          <Dialog
            onOpenChange={(o) => {
              setOpen(o);
              if (!o) resetForm();
            }}
            open={open}
          >
            <DialogTrigger asChild>
              <Button className="w-full sm:w-auto">
                <Plus className="mr-2 h-4 w-4" />
                Add Event
              </Button>
            </DialogTrigger>
            <DialogContent className="w-[calc(100%-2rem)] max-w-lg rounded-xl">
              <DialogHeader>
                <DialogTitle className="font-display text-xl">
                  {editing ? "Edit Event" : "Create New Event"}
                </DialogTitle>
              </DialogHeader>
              <div className="space-y-4 pt-1">
                <div className="space-y-1.5">
                  <Label htmlFor="event-title">Title *</Label>
                  <Input
                    id="event-title"
                    onChange={(e) =>
                      setForm({ ...form, title: e.target.value })
                    }
                    placeholder="e.g., Sunday Worship & Fellowship"
                    value={form.title}
                  />
                </div>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <Label htmlFor="event-date">Date *</Label>
                    <Input
                      id="event-date"
                      onChange={(e) =>
                        setForm({ ...form, event_date: e.target.value })
                      }
                      type="date"
                      value={form.event_date}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="event-time">Time</Label>
                    <Input
                      id="event-time"
                      onChange={(e) =>
                        setForm({ ...form, event_time: e.target.value })
                      }
                      placeholder="e.g. 7:00 PM"
                      value={form.event_time}
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <Label htmlFor="event-location">Location</Label>
                    <Input
                      id="event-location"
                      onChange={(e) =>
                        setForm({ ...form, location: e.target.value })
                      }
                      placeholder="Main Sanctuary"
                      value={form.location}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label>Status</Label>
                    <Select
                      onValueChange={(
                        value: "scheduled" | "postponed" | "done"
                      ) => setForm({ ...form, status: value })}
                      value={form.status}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select status" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="scheduled">Scheduled</SelectItem>
                        <SelectItem value="postponed">Postponed</SelectItem>
                        <SelectItem value="done">Done</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="event-desc">Description</Label>
                  <Textarea
                    id="event-desc"
                    onChange={(e) =>
                      setForm({ ...form, description: e.target.value })
                    }
                    placeholder="Share event details, notes, or what to bring..."
                    rows={3}
                    value={form.description}
                  />
                </div>
                <div className="space-y-1.5">
                  <Label>Event Cover Image</Label>
                  <ImageUpload
                    folder="events"
                    onChange={(url) => setForm({ ...form, image_url: url })}
                    value={form.image_url}
                  />
                </div>
                <Button className="w-full" onClick={handleSave}>
                  {editing ? "Save Changes" : "Create Event"}
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        }
        badge={events ? `${events.length} total` : undefined}
        description="Schedule church gatherings, update statuses, and feature an event popup on the homepage."
        icon={Calendar}
        title="Events & Calendar"
      />

      {/* Homepage Event Popup Card */}
      <Card className="border-border/70 shadow-xs">
        <CardHeader className="flex flex-col gap-2 pb-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1">
            <CardTitle className="flex items-center gap-2 font-display text-lg">
              <Sparkles className="h-4 w-4 text-primary" />
              Homepage Event Popup
            </CardTitle>
            <CardDescription className="text-xs sm:text-sm">
              Highlight an upcoming gathering when visitors open the homepage.
            </CardDescription>
          </div>
          <Badge
            className={
              popupEnabled
                ? "w-fit border-emerald-200 bg-emerald-50 text-emerald-700"
                : "w-fit"
            }
            variant={popupEnabled ? "outline" : "secondary"}
          >
            {popupEnabled ? "Active on Homepage" : "Hidden"}
          </Badge>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="flex items-center justify-between gap-4 rounded-xl border border-border/70 bg-muted/20 p-4">
              <div className="space-y-0.5">
                <Label className="font-medium text-sm" htmlFor="popup-switch">
                  Enable popup
                </Label>
                <p className="text-muted-foreground text-xs">
                  Show selected event banner to homepage visitors.
                </p>
              </div>
              <Switch
                checked={popupEnabled}
                id="popup-switch"
                onCheckedChange={setPopupEnabled}
              />
            </div>

            <div className="space-y-1.5 rounded-xl border border-border/70 bg-muted/20 p-4">
              <Label className="font-medium text-sm">Featured Event</Label>
              <Select onValueChange={setPopupEventId} value={popupEventId}>
                <SelectTrigger className="bg-background">
                  <SelectValue placeholder="Select an event" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="none">No event selected</SelectItem>
                  {events?.map((event) => (
                    <SelectItem key={event.id} value={event.id}>
                      {event.title} ·{" "}
                      {format(new Date(event.event_date), "MMM d, yyyy")}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-2 text-muted-foreground text-xs">
              <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" />
              <p>
                Visitors who dismiss the popup won&apos;t see it again until the
                featured event changes.
              </p>
            </div>
            <Button
              className="w-full shrink-0 sm:w-auto"
              disabled={
                popupSettingsLoading ||
                updateEventPopupSettings.isLoading ||
                !hasPopupSettingsChanges
              }
              onClick={handleSavePopupSettings}
              size="sm"
            >
              Save Popup Settings
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Filter & Search Toolbar */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-1.5">
          {(["all", "scheduled", "postponed", "done"] as const).map(
            (status) => (
              <Button
                className="h-8 rounded-full px-3 text-xs capitalize"
                key={status}
                onClick={() => setStatusFilter(status)}
                size="sm"
                variant={statusFilter === status ? "default" : "outline"}
              >
                {status}
              </Button>
            )
          )}
        </div>
        <div className="relative w-full sm:w-64">
          <Search className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            className="h-9 bg-card pl-9 text-sm"
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search events..."
            value={searchQuery}
          />
        </div>
      </div>

      {/* Events Grid */}
      {filteredEvents.length === 0 ? (
        <Card className="border-border/70 border-dashed bg-card/60">
          <CardContent className="py-12 text-center">
            <Calendar className="mx-auto mb-3 h-10 w-10 text-muted-foreground/60" />
            <p className="font-medium text-foreground">No events found</p>
            <p className="mt-1 text-muted-foreground text-xs">
              Try adjusting your filter or create a new event.
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {filteredEvents.map((e) => (
            <Card
              className="group flex flex-col overflow-hidden border-border/70 shadow-xs transition-all duration-200 hover:border-primary/30 hover:shadow-sm"
              key={e.id}
            >
              <div className="relative h-40 w-full overflow-hidden bg-muted/40">
                {e.image_url ? (
                  <img
                    alt={e.title}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    src={e.image_url}
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-primary/15 via-primary/5 to-church-gold/30">
                    <Calendar className="h-10 w-10 text-primary/40" />
                  </div>
                )}
                <Badge
                  className={`absolute top-3 left-3 flex items-center gap-1 rounded-full capitalize shadow-xs ${
                    STATUS_BADGE_CLASSES[e.status] || ""
                  }`}
                  variant="outline"
                >
                  {e.status === "done" && <CheckCircle className="h-3 w-3" />}
                  {e.status === "postponed" && (
                    <CalendarX className="h-3 w-3" />
                  )}
                  {e.status === "scheduled" && <Calendar className="h-3 w-3" />}
                  {e.status}
                </Badge>
              </div>

              <CardHeader className="flex flex-row items-start justify-between gap-2 space-y-0 pb-2">
                <CardTitle className="line-clamp-2 font-display text-lg leading-snug">
                  {e.title}
                </CardTitle>
                <div className="flex shrink-0 gap-1">
                  <Button
                    aria-label={`Edit ${e.title}`}
                    className="h-8 w-8"
                    onClick={() => openEdit(e)}
                    size="icon"
                    variant="ghost"
                  >
                    <Pencil className="h-4 w-4" />
                  </Button>
                  <Button
                    aria-label={`Delete ${e.title}`}
                    className="h-8 w-8 text-destructive hover:bg-destructive/10 hover:text-destructive"
                    onClick={() => handleDeleteClick(e.id)}
                    size="icon"
                    variant="ghost"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </CardHeader>

              <CardContent className="mt-auto space-y-2 pt-0 text-muted-foreground text-xs sm:text-sm">
                <div className="flex items-center gap-2 text-foreground/85">
                  <CalendarClock className="h-3.5 w-3.5 shrink-0 text-primary" />
                  <span className="truncate">
                    {format(new Date(e.event_date), "MMMM d, yyyy")}
                    {e.event_time && ` · ${e.event_time}`}
                  </span>
                </div>
                {e.location && (
                  <div className="flex items-center gap-2">
                    <MapPin className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />
                    <span className="truncate">{e.location}</span>
                  </div>
                )}
                {e.description && (
                  <p className="line-clamp-2 pt-1 text-muted-foreground text-xs">
                    {e.description}
                  </p>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      <AlertDialog
        onOpenChange={(open) => !open && setDeleteId(null)}
        open={!!deleteId}
      >
        <AlertDialogContent className="w-[calc(100%-2rem)] max-w-md rounded-xl">
          <AlertDialogHeader>
            <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently delete the
              event.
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
