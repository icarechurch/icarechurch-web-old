import {
  BarChart3,
  BookOpen,
  Calendar,
  ImageIcon,
  Users,
} from "lucide-react";
import {
  DashboardNavSidebar,
  type NavMenuGroup,
} from "@/admin/components/DashboardNavSidebar";

export const MODERATOR_MENU_GROUPS: NavMenuGroup[] = [
  {
    label: "Overview",
    items: [{ id: "analytics", label: "Analytics", icon: BarChart3 }],
  },
  {
    label: "Content & Ministry",
    items: [
      { id: "events", label: "Events", icon: Calendar },
      { id: "sermons", label: "Sermons", icon: BookOpen },
      { id: "ministries", label: "Ministries", icon: Users },
      { id: "gallery", label: "Gallery", icon: ImageIcon },
    ],
  },
];

export const MODERATOR_NAV_ITEMS = MODERATOR_MENU_GROUPS.flatMap(
  (group) => group.items
);

interface Props {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export function ModeratorSidebar({ activeTab, setActiveTab }: Props) {
  return (
    <DashboardNavSidebar
      activeTab={activeTab}
      menuGroups={MODERATOR_MENU_GROUPS}
      roleBadgeLabel="Moderator"
      setActiveTab={setActiveTab}
      workspaceSubtitle="Moderator Workspace"
    />
  );
}
