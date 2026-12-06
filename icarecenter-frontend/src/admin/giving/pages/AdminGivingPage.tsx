import { Heart, Loader2, Save } from "lucide-react";
import { useEffect, useState } from "react";
import { AdminPageHeader } from "@/admin/components/AdminPageHeader";
import { DashboardSkeleton } from "@/admin/components/DashboardSkeleton";
import { AdminGivingPlatformSection } from "@/admin/giving/components/AdminGivingPlatformSection";
import { AdminGivingQRSection } from "@/admin/giving/components/AdminGivingQRSection";
import {
  useGivingSettings,
  useUpdateGivingSettings,
} from "@/domains/giving/hooks/useGiving";
import { Button } from "@/shared/components/ui/button";
import { Card, CardContent } from "@/shared/components/ui/card";
import { useToast } from "@/shared/hooks/use-toast";

export function AdminGivingPage() {
  const { data: settings, isLoading } = useGivingSettings();
  const updateSettings = useUpdateGivingSettings();
  const { toast } = useToast();

  const [formData, setFormData] = useState({
    gcash_qr_url: "",
    donation_platform_name: "",
    donation_platform_url: "",
  });

  useEffect(() => {
    if (settings) {
      setFormData({
        gcash_qr_url: settings.gcash_qr_url || "",
        donation_platform_name: settings.donation_platform_name || "",
        donation_platform_url: settings.donation_platform_url || "",
      });
    }
  }, [settings]);

  const handleSave = async () => {
    if (!settings) return;

    try {
      await updateSettings.mutateAsync({
        id: settings.id,
        updates: {
          gcash_qr_url: formData.gcash_qr_url || null,
          donation_platform_name:
            formData.donation_platform_name || "Buy Me a Coffee",
          donation_platform_url: formData.donation_platform_url || null,
        },
      });

      toast({
        title: "Success",
        description: "Giving settings updated successfully",
      });
    } catch {
      toast({
        title: "Error",
        description: "Failed to update giving settings. Please try again.",
        variant: "destructive",
      });
    }
  };

  if (isLoading) {
    return <DashboardSkeleton cards={2} rows={2} showStatCards={false} />;
  }

  return (
    <div className="space-y-6 pb-6">
      <AdminPageHeader
        actions={
          <Button
            className="w-full sm:w-auto"
            disabled={updateSettings.isLoading}
            onClick={handleSave}
          >
            {updateSettings.isLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Saving...
              </>
            ) : (
              <>
                <Save className="mr-2 h-4 w-4" />
                Save Changes
              </>
            )}
          </Button>
        }
        description="Manage tithes, offering QR codes, and online giving links displayed to your congregation."
        icon={Heart}
        title="Giving & Generosity"
      />

      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="border-border/70 shadow-xs">
          <CardContent className="p-5 sm:p-6">
            <AdminGivingQRSection
              onQrUrlChange={(url) =>
                setFormData({ ...formData, gcash_qr_url: url })
              }
              qrUrl={formData.gcash_qr_url}
            />
          </CardContent>
        </Card>

        <Card className="border-border/70 shadow-xs">
          <CardContent className="p-5 sm:p-6">
            <AdminGivingPlatformSection
              onPlatformNameChange={(value) =>
                setFormData({ ...formData, donation_platform_name: value })
              }
              onPlatformUrlChange={(value) =>
                setFormData({ ...formData, donation_platform_url: value })
              }
              platformName={formData.donation_platform_name}
              platformUrl={formData.donation_platform_url}
            />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
