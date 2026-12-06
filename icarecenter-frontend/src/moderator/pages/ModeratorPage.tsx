import { type CSSProperties, useState } from "react";
import { DashboardShell } from "@/admin/components/DashboardShell";
import { AdminEventsPage } from "@/admin/events/pages/AdminEventsPage";
import { AdminGalleryPage } from "@/admin/gallery/pages/AdminGalleryPage";
import { AdminMinistriesPage } from "@/admin/ministries/pages/AdminMinistriesPage";
import { AdminSermonsPage } from "@/admin/sermons/pages/AdminSermonsPage";
import { AdminProfile } from "@/admin/users/components/AdminProfile";
import { useAuth } from "@/domains/auth/hooks/useAuth";
import { ModeratorAnalyticsPage } from "@/moderator/analytics/ModeratorAnalyticsPage";
import {
  MODERATOR_NAV_ITEMS,
  ModeratorSidebar,
} from "@/moderator/layout/ModeratorSidebar";
import { SidebarProvider } from "@/shared/components/ui/sidebar";
import { useRealtimeSubscription } from "@/shared/hooks/useRealtimeSubscription";
import { Navigate } from "@/shared/navigation";

export default function ModeratorPage() {
  const { isModerator, isAdmin, loading } = useAuth();
  const [activeTab, setActiveTab] = useState("analytics");

  useRealtimeSubscription();

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F7F6FA] text-muted-foreground text-sm">
        Loading workspace...
      </div>
    );
  }

  if (!(isModerator || isAdmin)) return <Navigate replace to="/auth" />;

  const sidebarStyle = { "--sidebar-width": "17rem" } as CSSProperties;

  return (
    <SidebarProvider style={sidebarStyle}>
      <DashboardShell
        activeTab={activeTab}
        navItems={MODERATOR_NAV_ITEMS}
        portalTitle="Moderator Dashboard"
        setActiveTab={setActiveTab}
        sidebar={
          <ModeratorSidebar activeTab={activeTab} setActiveTab={setActiveTab} />
        }
      >
        {activeTab === "analytics" && <ModeratorAnalyticsPage />}
        {activeTab === "events" && <AdminEventsPage />}
        {activeTab === "sermons" && <AdminSermonsPage />}
        {activeTab === "ministries" && <AdminMinistriesPage />}
        {activeTab === "gallery" && <AdminGalleryPage />}
        {activeTab === "profile" && <AdminProfile />}
      </DashboardShell>
    </SidebarProvider>
  );
}
