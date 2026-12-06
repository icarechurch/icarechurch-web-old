import {
  Building,
  Mail,
  MapPin,
  Pencil,
  Phone,
  Plus,
  Radio,
  Save,
  Trash2,
  Users,
} from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import {
  createDefaultPastorForm,
  DEFAULT_CHURCH_INFO_FORM,
  getErrorMessage,
  getInitials,
  pastorToFormState,
} from "@/admin/church-info/adminchurchinfo";
import { AdminPageHeader } from "@/admin/components/AdminPageHeader";
import { DashboardSkeleton } from "@/admin/components/DashboardSkeleton";
import {
  useChurchInfo,
  useChurchInfoMutation,
} from "@/domains/church-info/hooks/useChurchInfo";
import {
  usePastorMutations,
  usePastors,
} from "@/domains/pastors/hooks/usePastors";
import type {
  Pastor,
  PastorInsert,
} from "@/domains/pastors/model/pastors.types";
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
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/shared/components/ui/dialog";
import { Input } from "@/shared/components/ui/input";
import { Label } from "@/shared/components/ui/label";
import { Textarea } from "@/shared/components/ui/textarea";

type ChurchInfoForm = {
  [Field in keyof typeof DEFAULT_CHURCH_INFO_FORM]: string;
};

export function AdminChurchInfoPage() {
  const { data: churchInfo, isLoading } = useChurchInfo();
  const mutation = useChurchInfoMutation();
  const { data: pastors, isLoading: pastorsLoading } = usePastors();
  const { createPastor, updatePastor, deletePastor } = usePastorMutations();

  const [form, setForm] = useState<ChurchInfoForm>(DEFAULT_CHURCH_INFO_FORM);
  const [pastorForm, setPastorForm] = useState<PastorInsert>(
    createDefaultPastorForm()
  );
  const [editingPastor, setEditingPastor] = useState<Pastor | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [pastorToDelete, setPastorToDelete] = useState<Pastor | null>(null);

  useEffect(() => {
    if (churchInfo) {
      setForm({
        church_name: churchInfo.church_name || "",
        address: churchInfo.address || "",
        city: churchInfo.city || "",
        state: churchInfo.state || "",
        zip: churchInfo.zip || "",
        phone: churchInfo.phone || "",
        email: churchInfo.email || "",
        office_hours: churchInfo.office_hours || "",
        fallback_stream_url: churchInfo.fallback_stream_url || "",
      });
    }
  }, [churchInfo]);

  const handleSaveChurchInfo = async () => {
    if (!churchInfo?.id) return;
    try {
      await mutation.mutateAsync({ id: churchInfo.id, ...form });
      toast.success("Church info updated");
    } catch (error: unknown) {
      toast.error(getErrorMessage(error));
    }
  };

  const resetPastorForm = () => {
    setPastorForm(createDefaultPastorForm(pastors?.length || 0));
    setEditingPastor(null);
  };

  const handlePastorFieldChange =
    (field: keyof PastorInsert) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setPastorForm((prev) => ({ ...prev, [field]: e.target.value }));
    };

  const handleChurchFieldChange =
    (field: keyof typeof form) =>
    (e: React.ChangeEvent<HTMLInputElement>) => {
      setForm((prev) => ({ ...prev, [field]: e.target.value }));
    };

  const handleOpenDialog = (pastor?: Pastor) => {
    if (pastor) {
      setEditingPastor(pastor);
      setPastorForm(pastorToFormState(pastor));
    } else {
      resetPastorForm();
    }
    setDialogOpen(true);
  };

  const handleSavePastor = async () => {
    if (!pastorForm.name.trim()) {
      toast.error("Pastor name is required");
      return;
    }

    try {
      if (editingPastor) {
        await updatePastor.mutateAsync({
          id: editingPastor.id,
          ...pastorForm,
        });
        toast.success("Pastor updated");
      } else {
        await createPastor.mutateAsync(pastorForm);
        toast.success("Pastor added");
      }
      setDialogOpen(false);
      resetPastorForm();
    } catch (error: unknown) {
      toast.error(getErrorMessage(error));
    }
  };

  const handleDeletePastor = async (id: string) => {
    try {
      await deletePastor.mutateAsync(id);
      toast.success("Pastor deleted");
    } catch (error: unknown) {
      toast.error(getErrorMessage(error));
    }
  };

  if (isLoading || pastorsLoading) {
    return <DashboardSkeleton cards={3} rows={2} showStatCards={false} />;
  }

  return (
    <div className="space-y-6 pb-6">
      <AdminPageHeader
        actions={
          <Button
            className="w-full sm:w-auto"
            disabled={mutation.isPending}
            onClick={handleSaveChurchInfo}
          >
            <Save className="mr-2 h-4 w-4" />
            Save All Changes
          </Button>
        }
        description="Manage pastoral leadership, church contact profile, livestream fallback, and address."
        icon={Building}
        title="Church Information"
      />

      {/* Pastors Management */}
      <Card className="border-border/70 shadow-xs">
        <CardHeader className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <CardTitle className="flex items-center gap-2 font-display text-lg">
              <Users className="h-4 w-4 text-primary" />
              Pastoral Leadership
              {pastors && (
                <Badge className="rounded-full text-xs" variant="secondary">
                  {pastors.length}
                </Badge>
              )}
            </CardTitle>
            <CardDescription className="text-xs sm:text-sm">
              Displayed on the About & Leadership section of your church site.
            </CardDescription>
          </div>
          <Dialog onOpenChange={setDialogOpen} open={dialogOpen}>
            <DialogTrigger asChild>
              <Button
                className="w-full sm:w-auto"
                onClick={() => handleOpenDialog()}
                size="sm"
              >
                <Plus className="mr-2 h-4 w-4" />
                Add Pastor
              </Button>
            </DialogTrigger>
            <DialogContent className="w-[calc(100%-2rem)] max-w-md rounded-xl">
              <DialogHeader>
                <DialogTitle className="font-display text-xl">
                  {editingPastor ? "Edit Pastor" : "Add Pastor"}
                </DialogTitle>
              </DialogHeader>
              <div className="space-y-4 py-2">
                <div className="space-y-1.5">
                  <Label htmlFor="pastor-name">Name *</Label>
                  <Input
                    id="pastor-name"
                    onChange={handlePastorFieldChange("name")}
                    placeholder="Pastor Name"
                    value={pastorForm.name}
                  />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="pastor-title">Title</Label>
                  <Input
                    id="pastor-title"
                    onChange={handlePastorFieldChange("title")}
                    placeholder="e.g., Senior Pastor, Associate Pastor"
                    value={pastorForm.title || ""}
                  />
                </div>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <Label htmlFor="pastor-email">Email</Label>
                    <Input
                      id="pastor-email"
                      onChange={handlePastorFieldChange("email")}
                      placeholder="pastor@church.com"
                      type="email"
                      value={pastorForm.email || ""}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="pastor-phone">Phone</Label>
                    <Input
                      id="pastor-phone"
                      onChange={handlePastorFieldChange("phone")}
                      placeholder="Phone Number"
                      value={pastorForm.phone || ""}
                    />
                  </div>
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="pastor-bio">Bio</Label>
                  <Textarea
                    id="pastor-bio"
                    onChange={handlePastorFieldChange("bio")}
                    placeholder="Short biography..."
                    rows={3}
                    value={pastorForm.bio || ""}
                  />
                </div>
                <div className="space-y-1.5">
                  <Label>Profile Image</Label>
                  <ImageUpload
                    folder="pastors"
                    onChange={(url) =>
                      setPastorForm({ ...pastorForm, image_url: url })
                    }
                    value={pastorForm.image_url || ""}
                  />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="pastor-fb">Facebook URL</Label>
                  <Input
                    id="pastor-fb"
                    onChange={handlePastorFieldChange("facebook_url")}
                    placeholder="https://facebook.com/pastor.profile"
                    value={pastorForm.facebook_url || ""}
                  />
                </div>
              </div>
              <DialogFooter className="gap-2">
                <DialogClose asChild>
                  <Button variant="outline">Cancel</Button>
                </DialogClose>
                <Button
                  disabled={createPastor.isPending || updatePastor.isPending}
                  onClick={handleSavePastor}
                >
                  {editingPastor ? "Save Changes" : "Add Pastor"}
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </CardHeader>
        <CardContent>
          {!pastors || pastors.length === 0 ? (
            <p className="rounded-xl border border-dashed py-8 text-center text-muted-foreground text-sm">
              No pastors added yet. Click &quot;Add Pastor&quot; to get started.
            </p>
          ) : (
            <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
              {pastors.map((pastor) => (
                <div
                  className="flex items-center justify-between gap-3 rounded-xl border border-border/70 bg-muted/20 p-3.5 transition-colors hover:bg-muted/40"
                  key={pastor.id}
                >
                  <div className="flex min-w-0 flex-1 items-center gap-3">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-full border border-primary/15 bg-primary/10">
                      {pastor.image_url ? (
                        <img
                          alt={pastor.name}
                          className="h-12 w-12 object-cover"
                          src={pastor.image_url}
                        />
                      ) : (
                        <span className="font-bold text-base text-primary">
                          {getInitials(pastor.name)}
                        </span>
                      )}
                    </div>
                    <div className="min-w-0 flex-1">
                      <h4 className="truncate font-semibold text-sm sm:text-base">
                        {pastor.name}
                      </h4>
                      {pastor.title && (
                        <p className="truncate text-primary text-xs sm:text-sm">
                          {pastor.title}
                        </p>
                      )}
                      {pastor.email && (
                        <p className="truncate text-muted-foreground text-xs">
                          {pastor.email}
                        </p>
                      )}
                    </div>
                  </div>
                  <div className="flex shrink-0 gap-1">
                    <Button
                      aria-label={`Edit ${pastor.name}`}
                      className="h-8 w-8"
                      onClick={() => handleOpenDialog(pastor)}
                      size="icon"
                      variant="ghost"
                    >
                      <Pencil className="h-4 w-4" />
                    </Button>
                    <Button
                      aria-label={`Delete ${pastor.name}`}
                      className="h-8 w-8 text-destructive hover:bg-destructive/10 hover:text-destructive"
                      onClick={() => setPastorToDelete(pastor)}
                      size="icon"
                      variant="ghost"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Delete Confirmation Dialog */}
      <AlertDialog
        onOpenChange={(open) => !open && setPastorToDelete(null)}
        open={!!pastorToDelete}
      >
        <AlertDialogContent className="w-[calc(100%-2rem)] max-w-md rounded-xl">
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Pastor</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete {pastorToDelete?.name}? This
              action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
              onClick={() => {
                if (pastorToDelete) {
                  handleDeletePastor(pastorToDelete.id);
                  setPastorToDelete(null);
                }
              }}
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Church Details */}
        <Card className="border-border/70 shadow-xs">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 font-display text-lg">
              <Phone className="h-4 w-4 text-primary" />
              Church Profile & Contact
            </CardTitle>
            <CardDescription className="text-xs sm:text-sm">
              Public name, phone, email, and office schedule.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="church-name">Church Name</Label>
              <Input
                id="church-name"
                onChange={handleChurchFieldChange("church_name")}
                placeholder="Church Name"
                value={form.church_name}
              />
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label htmlFor="church-phone">Contact Phone</Label>
                <Input
                  id="church-phone"
                  onChange={handleChurchFieldChange("phone")}
                  placeholder="Phone"
                  value={form.phone}
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="church-email">Contact Email</Label>
                <div className="relative">
                  <Mail className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    className="pl-9"
                    id="church-email"
                    onChange={handleChurchFieldChange("email")}
                    placeholder="Email"
                    value={form.email}
                  />
                </div>
              </div>
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="church-hours">Office Hours</Label>
              <Input
                id="church-hours"
                onChange={handleChurchFieldChange("office_hours")}
                placeholder="e.g., Mon - Fri, 9:00 AM - 5:00 PM"
                value={form.office_hours}
              />
            </div>
          </CardContent>
        </Card>

        {/* Location & Livestream */}
        <div className="space-y-6">
          <Card className="border-border/70 shadow-xs">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 font-display text-lg">
                <MapPin className="h-4 w-4 text-primary" />
                Location
              </CardTitle>
              <CardDescription className="text-xs sm:text-sm">
                Physical campus address shown on Services & Contact pages.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-1.5">
                <Label htmlFor="church-address">Street Address</Label>
                <Input
                  id="church-address"
                  onChange={handleChurchFieldChange("address")}
                  placeholder="Address"
                  value={form.address}
                />
              </div>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                <div className="space-y-1.5">
                  <Label htmlFor="church-city">City</Label>
                  <Input
                    id="church-city"
                    onChange={handleChurchFieldChange("city")}
                    placeholder="City"
                    value={form.city}
                  />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="church-state">Province / State</Label>
                  <Input
                    id="church-state"
                    onChange={handleChurchFieldChange("state")}
                    placeholder="State"
                    value={form.state}
                  />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="church-zip">Postal Code</Label>
                  <Input
                    id="church-zip"
                    onChange={handleChurchFieldChange("zip")}
                    placeholder="Zip"
                    value={form.zip}
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-border/70 shadow-xs">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 font-display text-lg">
                <Radio className="h-4 w-4 text-primary" />
                Livestream Fallback
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Label htmlFor="fallback-stream">Fallback Stream URL</Label>
              <Input
                id="fallback-stream"
                onChange={handleChurchFieldChange("fallback_stream_url")}
                placeholder="https://www.facebook.com/your-page/videos/..."
                value={form.fallback_stream_url}
              />
              <p className="text-muted-foreground text-xs">
                Used as a backup when automatic stream detection is unavailable.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>

      <div className="flex justify-end">
        <Button
          className="w-full sm:w-auto"
          disabled={mutation.isPending}
          onClick={handleSaveChurchInfo}
          size="lg"
        >
          <Save className="mr-2 h-4 w-4" />
          Save All Changes
        </Button>
      </div>
    </div>
  );
}
