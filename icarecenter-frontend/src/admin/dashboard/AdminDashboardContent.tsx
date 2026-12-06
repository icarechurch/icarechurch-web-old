import { DashboardShell } from "@/admin/components/DashboardShell";
import { AdminSidebar, getAdminNavItemsForRole } from "@/admin/layout/AdminSidebar";
import { TAB_COMPONENTS, type TabKey } from "@/admin/layout/admin-tabs";
import { TabGuard } from "@/admin/layout/TabGuard";
import { useAuth } from "@/domains/auth/hooks/useAuth";

export function AdminDashboardContent({
  activeTab,
  setActiveTab,
}: {
  activeTab: TabKey;
  setActiveTab: (tab: TabKey) => void;
}) {
  const { role } = useAuth();
  const ActiveComponent = TAB_COMPONENTS[activeTab];
  const navItems = getAdminNavItemsForRole(role);

  return (
    <DashboardShell
      activeTab={activeTab}
      navItems={navItems}
      portalTitle="Admin Dashboard"
      setActiveTab={(tab) => setActiveTab(tab as TabKey)}
      sidebar={<AdminSidebar activeTab={activeTab} setActiveTab={setActiveTab} />}
    >
      <TabGuard tab={activeTab}>
        <ActiveComponent />
      </TabGuard>
    </DashboardShell>
  );
}
