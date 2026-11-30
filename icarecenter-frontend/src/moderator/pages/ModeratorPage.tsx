import { useState } from "react";
import { Navigate } from "@/shared/navigation";
import { AdminEventsPage } from "@/admin/events/pages/AdminEventsPage";
import { AdminGalleryPage } from "@/admin/gallery/pages/AdminGalleryPage";
import { AdminMinistriesPage } from "@/admin/ministries/pages/AdminMinistriesPage";
import { AdminProfile } from "@/admin/users/components/AdminProfile";
import { AdminSermonsPage } from "@/admin/sermons/pages/AdminSermonsPage";
import { ModeratorAnalyticsPage } from "@/moderator/analytics/ModeratorAnalyticsPage";
import { ModeratorSidebar } from "@/moderator/layout/ModeratorSidebar";
import { SidebarProvider, SidebarTrigger } from "@/shared/components/ui/sidebar";
import { useAuth } from "@/domains/auth/hooks/useAuth";
import { useRealtimeSubscription } from "@/shared/hooks/useRealtimeSubscription";

export default function ModeratorPage() {
  const { isModerator, isAdmin, loading } = useAuth();
  const [activeTab, setActiveTab] = useState("analytics");

  // Enable real-time updates for all moderator data
  useRealtimeSubscription();

  if (loading)
    return (
      <div className="flex min-h-screen items-center justify-center">
        Loading...
      </div>
    );

  // Only allow moderators (admins can technically access if they want, but usually they use /admin)
  // If strict separation is desired: if (!isModerator) ...
  // But usually Admins should be able to see everything.
  // However, the user asked for a SEPARATE dashboard.
  // So if not a moderator (and not an admin who might want to see it?), redirect.
  // Let's assume only moderators and admins can see this, but it's designed for moderators.
  if (!(isModerator || isAdmin)) return <Navigate replace to="/auth" />;

  return (
    <SidebarProvider
      style={{ "--sidebar-width": "24rem" } as React.CSSProperties}
    >
      <div className="flex min-h-screen w-full overflow-x-hidden">
        <ModeratorSidebar activeTab={activeTab} setActiveTab={setActiveTab} />
        <main className="flex min-w-0 flex-1 flex-col">
          <div className="flex items-center border-b p-4 md:hidden">
            <SidebarTrigger className="mr-4" />
            <h1 className="font-bold font-display text-xl">Moderator</h1>
          </div>
          <div className="flex-1 overflow-x-hidden p-4 md:p-8">
            <h1 className="mb-8 hidden font-bold font-display text-3xl md:block">
              Moderator Dashboard
            </h1>

            {activeTab === "analytics" && <ModeratorAnalyticsPage />}
            {activeTab === "events" && <AdminEventsPage />}
            {activeTab === "sermons" && <AdminSermonsPage />}
            {activeTab === "ministries" && <AdminMinistriesPage />}
            {activeTab === "gallery" && <AdminGalleryPage />}
            {activeTab === "profile" && <AdminProfile />}
          </div>
        </main>
      </div>
    </SidebarProvider>
  );
}
