import {
  closestCenter,
  DndContext,
  type DragEndEvent,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { GripVertical, Plus, Users } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { AdminPageHeader } from "@/admin/components/AdminPageHeader";
import { DashboardSkeleton } from "@/admin/components/DashboardSkeleton";
import { SortableMinistryCard } from "@/admin/ministries/components/SortableMinistryCard";
import {
  CATEGORY_LABELS,
  DEFAULT_FORM_STATE,
  DELETE_CONFIRMATION,
  EMPTY_STATES,
  FORM_FIELDS,
  IMAGE_UPLOAD_CONFIG,
  MINISTRY_CATEGORIES,
  type MinistryCategory,
  SECTION_TITLES,
  TOAST_MESSAGES,
} from "@/admin/ministries/ministries.constants";
import {
  useMinistries,
  useMinistryMutations,
} from "@/domains/ministries/hooks/useMinistries";
import type {
  Ministry,
  MinistryInsert,
} from "@/domains/ministries/model/ministries.types";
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
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/shared/components/ui/dialog";
import { Input } from "@/shared/components/ui/input";
import { Label } from "@/shared/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/shared/components/ui/radio-group";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/shared/components/ui/tabs";
import { Textarea } from "@/shared/components/ui/textarea";

type MinistryForm = {
  name: string;
  description: string;
  leader: string;
  meeting_time: string;
  image_url: string;
  category: MinistryCategory;
};

export function AdminMinistriesPage() {
  const { data: ministries, isLoading } = useMinistries();
  const { createMinistry, updateMinistry, deleteMinistry, updateSortOrder } =
    useMinistryMutations();
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<Ministry | null>(null);
  const [form, setForm] = useState<MinistryForm>(DEFAULT_FORM_STATE);
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  );

  const resetForm = () => {
    setForm(DEFAULT_FORM_STATE);
    setEditing(null);
  };

  const handleSave = async () => {
    if (!form.name) {
      toast.error(TOAST_MESSAGES.NAME_REQUIRED);
      return;
    }
    try {
      if (editing) {
        await updateMinistry.mutateAsync({ id: editing.id, ...form });
        toast.success(TOAST_MESSAGES.UPDATED_SUCCESS);
      } else {
        const currentMaxSort = ministries?.length
          ? Math.max(...ministries.map((m) => m.sort_order || 0))
          : 0;
        await createMinistry.mutateAsync({
          ...form,
          sort_order: currentMaxSort + 1,
        } as MinistryInsert);
        toast.success(TOAST_MESSAGES.CREATED_SUCCESS);
      }
      setOpen(false);
      resetForm();
    } catch (e: unknown) {
      toast.error(e instanceof Error ? e.message : TOAST_MESSAGES.ERROR_DEFAULT);
    }
  };

  const handleDeleteClick = (id: string) => {
    setDeleteId(id);
  };

  const confirmDelete = async () => {
    if (!deleteId) return;
    try {
      await deleteMinistry.mutateAsync(deleteId);
      toast.success(TOAST_MESSAGES.DELETED_SUCCESS);
    } catch (e: unknown) {
      toast.error(e instanceof Error ? e.message : TOAST_MESSAGES.ERROR_DEFAULT);
    } finally {
      setDeleteId(null);
    }
  };

  const openEdit = (m: Ministry) => {
    setEditing(m);
    setForm({
      name: m.name,
      description: m.description || "",
      leader: m.leader || "",
      meeting_time: m.meeting_time || "",
      image_url: m.image_url || "",
      category: m.category || MINISTRY_CATEGORIES.MINISTRY,
    });
    setOpen(true);
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (!over || active.id === over.id || !ministries) return;

    const activeItem = ministries.find((m) => m.id === active.id);
    const overItem = ministries.find((m) => m.id === over.id);

    if (activeItem?.category !== overItem?.category) return;

    const categoryItems = ministries.filter(
      (m) => m.category === activeItem?.category
    );
    const oldCatIndex = categoryItems.findIndex((m) => m.id === active.id);
    const newCatIndex = categoryItems.findIndex((m) => m.id === over.id);

    const newCatOrder = arrayMove(categoryItems, oldCatIndex, newCatIndex);

    const updates = newCatOrder.map((m, index) => ({
      id: m.id,
      sort_order: index + 1,
    }));

    updateSortOrder.mutate(updates);
  };

  if (isLoading) {
    return <DashboardSkeleton cards={3} rows={2} showStatCards={false} />;
  }

  const churchMinistries =
    ministries?.filter(
      (m) => m.category === MINISTRY_CATEGORIES.MINISTRY || !m.category
    ) || [];
  const outreaches =
    ministries?.filter((m) => m.category === MINISTRY_CATEGORIES.OUTREACH) ||
    [];

  return (
    <div className="max-w-full space-y-6 overflow-x-hidden pb-6">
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
                Add Ministry
              </Button>
            </DialogTrigger>
            <DialogContent className="w-[calc(100%-2rem)] max-w-lg rounded-xl">
              <DialogHeader>
                <DialogTitle className="font-display text-xl">
                  {editing
                    ? FORM_FIELDS.DIALOG_TITLE_EDIT
                    : FORM_FIELDS.DIALOG_TITLE_ADD}
                </DialogTitle>
              </DialogHeader>
              <div className="space-y-4 pt-1">
                <div className="space-y-2">
                  <Label className="text-sm">{FORM_FIELDS.CATEGORY_LABEL}</Label>
                  <RadioGroup
                    className="flex flex-wrap gap-4"
                    onValueChange={(
                      v: (typeof MINISTRY_CATEGORIES)[keyof typeof MINISTRY_CATEGORIES]
                    ) => setForm({ ...form, category: v })}
                    value={form.category}
                  >
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem
                        id="cat-ministry"
                        value={MINISTRY_CATEGORIES.MINISTRY}
                      />
                      <Label className="text-sm" htmlFor="cat-ministry">
                        {CATEGORY_LABELS.ministry}
                      </Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem
                        id="cat-outreach"
                        value={MINISTRY_CATEGORIES.OUTREACH}
                      />
                      <Label className="text-sm" htmlFor="cat-outreach">
                        {CATEGORY_LABELS.outreach}
                      </Label>
                    </div>
                  </RadioGroup>
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="ministry-name">Name *</Label>
                  <Input
                    id="ministry-name"
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder={FORM_FIELDS.NAME_PLACEHOLDER}
                    value={form.name}
                  />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="ministry-desc">Description</Label>
                  <Textarea
                    id="ministry-desc"
                    onChange={(e) =>
                      setForm({ ...form, description: e.target.value })
                    }
                    placeholder={FORM_FIELDS.DESCRIPTION_PLACEHOLDER}
                    rows={3}
                    value={form.description}
                  />
                </div>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <Label htmlFor="ministry-leader">Leader</Label>
                    <Input
                      id="ministry-leader"
                      onChange={(e) =>
                        setForm({ ...form, leader: e.target.value })
                      }
                      placeholder={FORM_FIELDS.LEADER_PLACEHOLDER}
                      value={form.leader}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="ministry-time">Meeting Schedule</Label>
                    <Input
                      id="ministry-time"
                      onChange={(e) =>
                        setForm({ ...form, meeting_time: e.target.value })
                      }
                      placeholder={FORM_FIELDS.MEETING_TIME_PLACEHOLDER}
                      value={form.meeting_time}
                    />
                  </div>
                </div>
                <div className="space-y-1.5">
                  <Label>{FORM_FIELDS.IMAGE_LABEL}</Label>
                  <ImageUpload
                    folder={IMAGE_UPLOAD_CONFIG.FOLDER}
                    onChange={(url) => setForm({ ...form, image_url: url })}
                    value={form.image_url}
                  />
                </div>
                <Button className="w-full" onClick={handleSave}>
                  Save
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        }
        badge={ministries ? `${ministries.length} active` : undefined}
        description={SECTION_TITLES.MAIN_DESCRIPTION}
        icon={Users}
        title={SECTION_TITLES.MAIN_TITLE}
      />

      <div className="flex items-center gap-2 rounded-xl border border-border/70 bg-card px-4 py-2.5 text-muted-foreground text-xs shadow-2xs">
        <GripVertical className="h-4 w-4 shrink-0 text-primary" />
        <span>
          Drag cards using the grip handle to adjust the display order within
          each category.
        </span>
      </div>

      <DndContext
        collisionDetection={closestCenter}
        onDragEnd={handleDragEnd}
        sensors={sensors}
      >
        <Tabs className="space-y-5" defaultValue="all">
          <TabsList className="inline-flex h-10 w-full justify-start overflow-x-auto rounded-xl border border-border/70 bg-card p-1 shadow-2xs sm:w-auto">
            <TabsTrigger className="rounded-lg text-xs sm:text-sm" value="all">
              All ({ministries?.length || 0})
            </TabsTrigger>
            <TabsTrigger
              className="rounded-lg text-xs sm:text-sm"
              value="ministries"
            >
              {SECTION_TITLES.CHURCH_MINISTRIES} ({churchMinistries.length})
            </TabsTrigger>
            <TabsTrigger
              className="rounded-lg text-xs sm:text-sm"
              value="outreaches"
            >
              {SECTION_TITLES.OUTREACHES} ({outreaches.length})
            </TabsTrigger>
          </TabsList>

          <TabsContent className="space-y-8" value="all">
            <MinistrySectionGrid
              emptyText={EMPTY_STATES.NO_CHURCH_MINISTRIES}
              items={churchMinistries}
              onDelete={handleDeleteClick}
              onEdit={openEdit}
              title={SECTION_TITLES.CHURCH_MINISTRIES}
            />
            <MinistrySectionGrid
              emptyText={EMPTY_STATES.NO_OUTREACHES}
              items={outreaches}
              onDelete={handleDeleteClick}
              onEdit={openEdit}
              title={SECTION_TITLES.OUTREACHES}
            />
          </TabsContent>

          <TabsContent value="ministries">
            <MinistrySectionGrid
              emptyText={EMPTY_STATES.NO_CHURCH_MINISTRIES}
              items={churchMinistries}
              onDelete={handleDeleteClick}
              onEdit={openEdit}
              title={SECTION_TITLES.CHURCH_MINISTRIES}
            />
          </TabsContent>

          <TabsContent value="outreaches">
            <MinistrySectionGrid
              emptyText={EMPTY_STATES.NO_OUTREACHES}
              items={outreaches}
              onDelete={handleDeleteClick}
              onEdit={openEdit}
              title={SECTION_TITLES.OUTREACHES}
            />
          </TabsContent>
        </Tabs>
      </DndContext>

      <AlertDialog
        onOpenChange={(open) => !open && setDeleteId(null)}
        open={!!deleteId}
      >
        <AlertDialogContent className="w-[calc(100%-2rem)] max-w-md rounded-xl">
          <AlertDialogHeader>
            <AlertDialogTitle>{DELETE_CONFIRMATION.TITLE}</AlertDialogTitle>
            <AlertDialogDescription>
              {DELETE_CONFIRMATION.DESCRIPTION}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>{DELETE_CONFIRMATION.CANCEL}</AlertDialogCancel>
            <AlertDialogAction
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
              onClick={confirmDelete}
            >
              {DELETE_CONFIRMATION.DELETE}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}

function MinistrySectionGrid({
  title,
  items,
  emptyText,
  onEdit,
  onDelete,
}: {
  title: string;
  items: Ministry[];
  emptyText: string;
  onEdit: (m: Ministry) => void;
  onDelete: (id: string) => void;
}) {
  return (
    <section className="space-y-3">
      <div className="flex items-center gap-2">
        <h3 className="font-display font-semibold text-base sm:text-lg">
          {title}
        </h3>
        <Badge className="rounded-full text-xs" variant="secondary">
          {items.length}
        </Badge>
      </div>
      <SortableContext
        items={items.map((m) => m.id)}
        strategy={verticalListSortingStrategy}
      >
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {items.map((m) => (
            <SortableMinistryCard
              key={m.id}
              ministry={m}
              onDelete={onDelete}
              onEdit={onEdit}
            />
          ))}
          {items.length === 0 && (
            <p className="col-span-full rounded-xl border border-border/70 border-dashed bg-card/60 py-8 text-center text-muted-foreground text-sm">
              {emptyText}
            </p>
          )}
        </div>
      </SortableContext>
    </section>
  );
}
