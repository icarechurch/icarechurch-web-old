import { Clock, GripVertical, Pencil, Plus, Trash2, Users } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { AdminPageHeader } from "@/admin/components/AdminPageHeader";
import { DashboardSkeleton } from "@/admin/components/DashboardSkeleton";
import {
  getItemsToDisplay,
  getResetForm,
  handleDragLeave,
  handleDragOver,
  INITIAL_FORM_STATE,
  isFormValid,
  prepareSortOrderUpdates,
  REQUIRED_FIELDS,
  swapItems,
} from "@/admin/service-times/service-times.constants";
import {
  useServiceTimeMutations,
  useServiceTimes,
} from "@/domains/service-times/hooks/useServiceTimes";
import type {
  ServiceTime,
  ServiceTimeInsert,
} from "@/domains/service-times/model/service-times.types";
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
import { Card, CardContent, CardHeader, CardTitle } from "@/shared/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/shared/components/ui/dialog";
import { Input } from "@/shared/components/ui/input";
import { Label } from "@/shared/components/ui/label";
import { Textarea } from "@/shared/components/ui/textarea";

type ServiceTimeForm = {
  name: string;
  time: string;
  description: string;
  audience: string;
};

export function AdminServiceTimesPage() {
  const { data: serviceTimes, isLoading } = useServiceTimes();
  const {
    createServiceTime,
    updateServiceTime,
    deleteServiceTime,
    updateSortOrder,
  } = useServiceTimeMutations();
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<ServiceTime | null>(null);
  const [form, setForm] = useState<ServiceTimeForm>(INITIAL_FORM_STATE);
  const [draggedItem, setDraggedItem] = useState<string | null>(null);
  const [orderedItems, setOrderedItems] = useState<ServiceTime[]>([]);
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const resetForm = () => {
    setForm(getResetForm());
    setEditing(null);
  };

  const handleSave = async () => {
    if (!isFormValid(form)) {
      toast.error(`${REQUIRED_FIELDS.join(" and ")} are required`);
      return;
    }
    try {
      if (editing) {
        await updateServiceTime.mutateAsync({ id: editing.id, ...form });
        toast.success("Service time updated");
      } else {
        await createServiceTime.mutateAsync(form as ServiceTimeInsert);
        toast.success("Service time created");
      }
      setOpen(false);
      resetForm();
    } catch (e: unknown) {
      toast.error(e instanceof Error ? e.message : "Failed to save service time");
    }
  };

  const handleDeleteClick = (id: string) => {
    setDeleteId(id);
  };

  const confirmDelete = async () => {
    if (!deleteId) return;
    try {
      await deleteServiceTime.mutateAsync(deleteId);
      toast.success("Deleted");
    } catch (e: unknown) {
      toast.error(e instanceof Error ? e.message : "Failed to delete");
    } finally {
      setDeleteId(null);
    }
  };

  const openEdit = (s: ServiceTime) => {
    setEditing(s);
    setForm({
      name: s.name,
      time: s.time,
      description: s.description || "",
      audience: s.audience || "",
    });
    setOpen(true);
  };

  const handleDragStart = (id: string) => setDraggedItem(id);

  const handleDrop = (e: React.DragEvent, targetId: string) => {
    e.preventDefault();
    const element = e.currentTarget as HTMLElement;
    element.style.opacity = "1";

    if (!draggedItem || draggedItem === targetId || !serviceTimes) return;

    const items = swapItems(serviceTimes, draggedItem, targetId);
    setOrderedItems(items);
    setDraggedItem(null);

    const sortUpdates = prepareSortOrderUpdates(items);
    updateSortOrder
      .mutateAsync(sortUpdates)
      .then(() => toast.success("Order saved"))
      .catch((err: unknown) =>
        toast.error(err instanceof Error ? err.message : "Failed to save order")
      );
  };

  if (isLoading) {
    return <DashboardSkeleton cards={3} rows={2} showStatCards={false} />;
  }

  const itemsToDisplay = getItemsToDisplay(orderedItems, serviceTimes);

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
                Add Service
              </Button>
            </DialogTrigger>
            <DialogContent className="w-[calc(100%-2rem)] max-w-lg rounded-xl">
              <DialogHeader>
                <DialogTitle className="font-display text-xl">
                  {editing ? "Edit" : "Add"} Service Time
                </DialogTitle>
              </DialogHeader>
              <div className="space-y-4 pt-1">
                <div className="space-y-1.5">
                  <Label htmlFor="service-name">Service Name *</Label>
                  <Input
                    id="service-name"
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="e.g., Sunday Morning Worship"
                    value={form.name}
                  />
                </div>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <Label htmlFor="service-time">Time *</Label>
                    <Input
                      id="service-time"
                      onChange={(e) =>
                        setForm({ ...form, time: e.target.value })
                      }
                      placeholder="e.g., 8:30 - 10:00 AM"
                      value={form.time}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="service-audience">Audience</Label>
                    <Input
                      id="service-audience"
                      onChange={(e) =>
                        setForm({ ...form, audience: e.target.value })
                      }
                      placeholder="e.g., All Ages"
                      value={form.audience}
                    />
                  </div>
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="service-desc">Description</Label>
                  <Textarea
                    id="service-desc"
                    onChange={(e) =>
                      setForm({ ...form, description: e.target.value })
                    }
                    placeholder="Optional details about this service..."
                    rows={3}
                    value={form.description}
                  />
                </div>
                <Button className="w-full" onClick={handleSave}>
                  Save Service Time
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        }
        badge={
          itemsToDisplay ? `${itemsToDisplay.length} services` : undefined
        }
        description="Configure weekly worship schedules, service times, and target audiences."
        icon={Clock}
        title="Service Times"
      />

      <div className="flex items-center gap-2 rounded-xl border border-border/70 bg-card px-4 py-2.5 text-muted-foreground text-xs shadow-2xs">
        <GripVertical className="h-4 w-4 shrink-0 text-primary" />
        <span>Drag and drop service cards to reorder how they appear on your site.</span>
      </div>

      {!itemsToDisplay || itemsToDisplay.length === 0 ? (
        <Card className="border-border/70 border-dashed bg-card/60">
          <CardContent className="py-12 text-center">
            <Clock className="mx-auto mb-3 h-10 w-10 text-muted-foreground/60" />
            <p className="font-medium text-foreground">
              No service times configured
            </p>
            <p className="mt-1 text-muted-foreground text-xs">
              Add your Sunday or midweek worship services to display them online.
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {itemsToDisplay.map((s) => (
            <Card
              className="cursor-move border-border/70 shadow-xs transition-all duration-200 hover:border-primary/30 hover:shadow-sm"
              draggable
              key={s.id}
              onDragLeave={handleDragLeave}
              onDragOver={handleDragOver}
              onDragStart={() => handleDragStart(s.id)}
              onDrop={(e) => handleDrop(e, s.id)}
            >
              <CardHeader className="flex flex-row items-start justify-between gap-2 space-y-0 pb-2">
                <div className="flex min-w-0 items-center gap-2.5">
                  <GripVertical className="h-5 w-5 shrink-0 text-muted-foreground" />
                  <CardTitle className="truncate font-display text-lg">
                    {s.name}
                  </CardTitle>
                </div>
                <div className="flex shrink-0 gap-1">
                  <Button
                    aria-label={`Edit ${s.name}`}
                    className="h-8 w-8"
                    onClick={() => openEdit(s)}
                    size="icon"
                    variant="ghost"
                  >
                    <Pencil className="h-4 w-4" />
                  </Button>
                  <Button
                    aria-label={`Delete ${s.name}`}
                    className="h-8 w-8 text-destructive hover:bg-destructive/10 hover:text-destructive"
                    onClick={() => handleDeleteClick(s.id)}
                    size="icon"
                    variant="ghost"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="space-y-2.5 pl-11 pt-0 text-sm">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge className="rounded-full border-primary/20 bg-primary/10 font-medium text-primary">
                    <Clock className="mr-1.5 h-3 w-3" />
                    {s.time}
                  </Badge>
                  {s.audience && (
                    <Badge className="rounded-full" variant="secondary">
                      <Users className="mr-1.5 h-3 w-3" />
                      {s.audience}
                    </Badge>
                  )}
                </div>
                {s.description && (
                  <p className="line-clamp-2 text-muted-foreground text-xs sm:text-sm">
                    {s.description}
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
              service time.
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
