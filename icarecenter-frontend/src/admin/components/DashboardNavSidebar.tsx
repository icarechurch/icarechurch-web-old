import type { LucideIcon } from "lucide-react";
import { ExternalLink, LogOut, UserCog } from "lucide-react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/shared/components/ui/alert-dialog";
import { Avatar, AvatarFallback } from "@/shared/components/ui/avatar";
import { Badge } from "@/shared/components/ui/badge";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarSeparator,
  useSidebar,
} from "@/shared/components/ui/sidebar";
import { useAuth } from "@/domains/auth/hooks/useAuth";
import { useNavigate } from "@/shared/navigation";

export interface NavMenuItem {
  id: string;
  label: string;
  icon: LucideIcon;
}

export interface NavMenuGroup {
  label: string;
  items: NavMenuItem[];
}

interface DashboardNavSidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  menuGroups: NavMenuGroup[];
  workspaceSubtitle: string;
  roleBadgeLabel: string;
}

function getInitials(email: string | undefined): string {
  if (!email) return "IC";
  const local = email.split("@")[0] ?? "IC";
  return local.slice(0, 2).toUpperCase();
}

export function DashboardNavSidebar({
  activeTab,
  setActiveTab,
  menuGroups,
  workspaceSubtitle,
  roleBadgeLabel,
}: DashboardNavSidebarProps) {
  const { signOut, user } = useAuth();
  const navigate = useNavigate();
  const { setOpenMobile } = useSidebar();

  const handleSelect = (tabId: string) => {
    setActiveTab(tabId);
    setOpenMobile(false);
  };

  return (
    <Sidebar className="border-sidebar-border border-r" collapsible="icon">
      <SidebarHeader className="border-sidebar-border/80 border-b px-3 py-3.5">
        <button
          className="flex w-full items-center gap-3 rounded-lg px-1.5 py-1 text-left transition-colors hover:bg-sidebar-accent/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sidebar-ring group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:px-0"
          onClick={() => handleSelect("analytics")}
          type="button"
        >
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-primary/15 bg-white shadow-xs">
            <img
              alt="I Care Center Logo"
              className="h-6 w-6 object-contain"
              src="/icc logo no bg.png"
            />
          </div>
          <div className="min-w-0 flex-1 group-data-[collapsible=icon]:hidden">
            <div className="truncate font-bold font-display text-base text-sidebar-foreground leading-tight tracking-tight">
              I Care Center
            </div>
            <div className="truncate font-medium text-[11px] text-muted-foreground">
              {workspaceSubtitle}
            </div>
          </div>
        </button>
      </SidebarHeader>

      <SidebarContent className="px-2 py-3">
        {menuGroups.map((group) => (
          <SidebarGroup className="py-1.5" key={group.label}>
            <SidebarGroupLabel className="px-2.5 font-semibold text-[11px] text-muted-foreground/80 uppercase tracking-wider">
              {group.label}
            </SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu className="gap-0.5">
                {group.items.map((item) => {
                  const isActive = activeTab === item.id;
                  return (
                    <SidebarMenuItem key={item.id}>
                      <SidebarMenuButton
                        className="h-9 rounded-lg border border-transparent px-2.5 font-normal text-[14px] text-sidebar-foreground/75 transition-colors hover:bg-sidebar-accent/70 hover:text-sidebar-foreground data-[active=true]:border-border/80 data-[active=true]:bg-background data-[active=true]:font-medium data-[active=true]:text-foreground data-[active=true]:shadow-2xs"
                        isActive={isActive}
                        onClick={() => handleSelect(item.id)}
                        tooltip={item.label}
                      >
                        <item.icon
                          className={
                            isActive
                              ? "h-[18px] w-[18px] text-primary"
                              : "h-[18px] w-[18px] text-muted-foreground"
                          }
                        />
                        <span>{item.label}</span>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  );
                })}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        ))}
      </SidebarContent>

      <SidebarSeparator className="mx-3" />

      <SidebarFooter className="gap-1.5 p-2.5">
        <SidebarMenu className="gap-0.5">
          <SidebarMenuItem>
            <SidebarMenuButton
              className="h-9 rounded-lg px-2.5 text-sidebar-foreground/80 text-sm hover:bg-sidebar-accent/60 hover:text-sidebar-foreground"
              onClick={() => {
                setOpenMobile(false);
                navigate("/");
              }}
              tooltip="Back to Site"
            >
              <ExternalLink className="h-4 w-4 text-muted-foreground" />
              <span>Back to Site</span>
            </SidebarMenuButton>
          </SidebarMenuItem>

          <SidebarMenuItem>
            <SidebarMenuButton
              className="h-9 rounded-lg border border-transparent px-2.5 text-sidebar-foreground/75 text-sm transition-colors hover:bg-sidebar-accent/70 hover:text-sidebar-foreground data-[active=true]:border-border/80 data-[active=true]:bg-background data-[active=true]:font-medium data-[active=true]:text-foreground data-[active=true]:shadow-2xs"
              isActive={activeTab === "profile"}
              onClick={() => handleSelect("profile")}
              tooltip="My Profile"
            >
              <UserCog
                className={
                  activeTab === "profile"
                    ? "h-4 w-4 text-primary"
                    : "h-4 w-4 text-muted-foreground"
                }
              />
              <span>My Profile</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>

        <div className="mt-1 flex items-center gap-2.5 rounded-xl border border-sidebar-border/80 bg-background/80 p-2 group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:border-0 group-data-[collapsible=icon]:bg-transparent group-data-[collapsible=icon]:p-0">
          <Avatar className="h-8 w-8 shrink-0 border border-primary/20">
            <AvatarFallback className="bg-primary/10 font-semibold text-primary text-xs">
              {getInitials(user?.email)}
            </AvatarFallback>
          </Avatar>
          <div className="min-w-0 flex-1 group-data-[collapsible=icon]:hidden">
            <p className="truncate font-medium text-sidebar-foreground text-xs">
              {user?.email || "Church Staff"}
            </p>
            <Badge
              className="mt-0.5 h-4 rounded-full border-primary/20 bg-primary/10 px-1.5 font-medium text-[10px] text-primary"
              variant="outline"
            >
              {roleBadgeLabel}
            </Badge>
          </div>
          <AlertDialog>
            <AlertDialogTrigger asChild>
              <button
                aria-label="Sign Out"
                className="inline-flex h-8 shrink-0 items-center justify-center gap-1.5 rounded-lg px-2 font-medium text-destructive text-xs transition-colors hover:bg-destructive/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring group-data-[collapsible=icon]:w-8 group-data-[collapsible=icon]:px-0"
                title="Sign Out"
                type="button"
              >
                <LogOut className="h-4 w-4 shrink-0" />
                <span className="group-data-[collapsible=icon]:hidden">
                  Sign Out
                </span>
              </button>
            </AlertDialogTrigger>
            <AlertDialogContent className="w-[calc(100%-2rem)] max-w-md rounded-xl">
              <AlertDialogHeader>
                <AlertDialogTitle>
                  Are you sure you want to sign out?
                </AlertDialogTitle>
                <AlertDialogDescription>
                  You will be returned to the login screen.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Cancel</AlertDialogCancel>
                <AlertDialogAction
                  className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                  onClick={signOut}
                >
                  Sign Out
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}
