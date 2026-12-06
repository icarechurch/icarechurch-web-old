import type { LucideIcon } from "lucide-react";
import {
  BarChart3,
  BookOpen,
  Building,
  Calendar,
  Clock,
  FileText,
  Heart,
  Image as ImageIcon,
  UserCog,
  Users,
} from "lucide-react";
import {
  DashboardNavSidebar,
  type NavMenuGroup,
} from "@/admin/components/DashboardNavSidebar";
import type { TabKey } from "@/admin/layout/admin-tabs";
import { useAuth } from "@/domains/auth/hooks/useAuth";

interface RoleMenuItem {
  id: TabKey;
  label: string;
  icon: LucideIcon;
  roles: string[];
}

interface RoleMenuGroup {
  label: string;
  items: RoleMenuItem[];
}

const ADMIN_MENU_GROUPS: RoleMenuGroup[] = [
  {
    label: "Overview",
    items: [
      { id: "analytics", label: "Analytics", icon: BarChart3, roles: ["admin"] },
    ],
  },
  {
    label: "Content & Ministry",
    items: [
      {
        id: "events",
        label: "Events",
        icon: Calendar,
        roles: ["admin", "moderator"],
      },
      {
        id: "sermons",
        label: "Sermons",
        icon: BookOpen,
        roles: ["admin", "moderator"],
      },
      {
        id: "ministries",
        label: "Ministries",
        icon: Users,
        roles: ["admin", "moderator"],
      },
      {
        id: "gallery",
        label: "Gallery",
        icon: ImageIcon,
        roles: ["admin", "moderator"],
      },
    ],
  },
  {
    label: "Church & Giving",
    items: [
      { id: "services", label: "Service Times", icon: Clock, roles: ["admin"] },
      { id: "church-info", label: "Church Info", icon: Building, roles: ["admin"] },
      { id: "giving", label: "Giving", icon: Heart, roles: ["admin"] },
    ],
  },
  {
    label: "System",
    items: [
      { id: "users", label: "Users", icon: UserCog, roles: ["admin"] },
      { id: "logs", label: "Activity Logs", icon: FileText, roles: ["admin"] },
    ],
  },
];

export function getAdminNavItemsForRole(role: string | null | undefined) {
  return ADMIN_MENU_GROUPS.flatMap((group) =>
    group.items.filter((item) => role && item.roles.includes(role))
  );
}

interface Props {
  activeTab: TabKey;
  setActiveTab: (tab: TabKey) => void;
}

export function AdminSidebar({ activeTab, setActiveTab }: Props) {
  const { role } = useAuth();

  const filteredGroups: NavMenuGroup[] = ADMIN_MENU_GROUPS.map((group) => ({
    label: group.label,
    items: group.items.filter((item) => role && item.roles.includes(role)),
  })).filter((group) => group.items.length > 0);

  return (
    <DashboardNavSidebar
      activeTab={activeTab}
      menuGroups={filteredGroups}
      roleBadgeLabel="Admin"
      setActiveTab={(tab) => setActiveTab(tab as TabKey)}
      workspaceSubtitle="Admin Workspace"
    />
  );
}
