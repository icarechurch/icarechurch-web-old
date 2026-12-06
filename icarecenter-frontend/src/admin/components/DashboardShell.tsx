import { ExternalLink, Search, UserCog } from "lucide-react";
import { type ReactNode, useEffect, useState } from "react";
import type { NavMenuItem } from "@/admin/components/DashboardNavSidebar";
import { useAuth } from "@/domains/auth/hooks/useAuth";
import { Avatar, AvatarFallback } from "@/shared/components/ui/avatar";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/shared/components/ui/breadcrumb";
import { Button } from "@/shared/components/ui/button";
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from "@/shared/components/ui/command";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/shared/components/ui/dropdown-menu";
import { Separator } from "@/shared/components/ui/separator";
import { SidebarInset, SidebarTrigger } from "@/shared/components/ui/sidebar";
import { useNavigate } from "@/shared/navigation";

interface DashboardShellProps {
  portalTitle: string;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  navItems: NavMenuItem[];
  sidebar: ReactNode;
  children: ReactNode;
}

function getInitials(email: string | undefined): string {
  if (!email) return "IC";
  const local = email.split("@")[0] ?? "IC";
  return local.slice(0, 2).toUpperCase();
}

export function DashboardShell({
  portalTitle,
  activeTab,
  setActiveTab,
  navItems,
  sidebar,
  children,
}: DashboardShellProps) {
  const [commandOpen, setCommandOpen] = useState(false);
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setCommandOpen((prev) => !prev);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const activeItemLabel =
    activeTab === "profile"
      ? "My Profile"
      : (navItems.find((item) => item.id === activeTab)?.label ?? "Overview");

  return (
    <div className="flex min-h-screen w-full overflow-x-hidden bg-[#F7F6FA] dark:bg-background">
      {sidebar}

      <SidebarInset className="flex min-w-0 flex-1 flex-col bg-transparent">
        <header className="sticky top-0 z-20 flex h-14 shrink-0 items-center justify-between gap-2 border-border/70 border-b bg-background/85 px-3 backdrop-blur-md sm:h-16 sm:px-6">
          <div className="flex min-w-0 items-center gap-2">
            <SidebarTrigger className="h-8 w-8 shrink-0 text-muted-foreground hover:text-foreground" />
            <Separator className="mx-1 h-4" orientation="vertical" />
            <Breadcrumb className="min-w-0">
              <BreadcrumbList className="flex-nowrap">
                <BreadcrumbItem className="shrink-0">
                  <BreadcrumbLink asChild>
                    <button
                      className="truncate font-medium text-muted-foreground text-xs transition-colors hover:text-foreground sm:text-sm"
                      onClick={() => setActiveTab("analytics")}
                      type="button"
                    >
                      {portalTitle}
                    </button>
                  </BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator className="shrink-0" />
                <BreadcrumbItem className="min-w-0">
                  <BreadcrumbPage className="truncate font-semibold text-foreground text-xs sm:text-sm">
                    {activeItemLabel}
                  </BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <Button
              aria-label="Quick navigation search"
              className="h-8 gap-2 border-border/80 bg-muted/40 px-2.5 text-muted-foreground hover:bg-muted/70 hover:text-foreground sm:w-48 sm:justify-between md:w-56"
              onClick={() => setCommandOpen(true)}
              size="sm"
              variant="outline"
            >
              <span className="flex items-center gap-2 text-xs">
                <Search className="h-3.5 w-3.5 shrink-0" />
                <span className="hidden sm:inline">Jump to...</span>
              </span>
              <kbd className="hidden rounded border border-border bg-background px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground sm:inline-block">
                Ctrl K
              </kbd>
            </Button>

            <Button
              className="hidden h-8 gap-1.5 border-border/80 text-xs sm:inline-flex"
              onClick={() => navigate("/")}
              size="sm"
              variant="outline"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              <span>Live Site</span>
            </Button>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  aria-label="Account menu"
                  className="h-8 w-8 rounded-full p-0"
                  variant="ghost"
                >
                  <Avatar className="h-8 w-8 border border-primary/20">
                    <AvatarFallback className="bg-primary/10 font-semibold text-primary text-xs">
                      {getInitials(user?.email)}
                    </AvatarFallback>
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuLabel className="font-normal">
                  <div className="flex flex-col space-y-1">
                    <p className="font-medium text-sm leading-none">
                      {portalTitle}
                    </p>
                    <p className="truncate text-muted-foreground text-xs">
                      {user?.email || "Church Staff"}
                    </p>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={() => setActiveTab("profile")}>
                  <UserCog className="mr-2 h-4 w-4" />
                  My Profile
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => navigate("/")}>
                  <ExternalLink className="mr-2 h-4 w-4" />
                  View Live Site
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </header>

        <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-5 sm:px-6 sm:py-7 lg:px-8">
          {children}
        </main>
      </SidebarInset>

      <CommandDialog onOpenChange={setCommandOpen} open={commandOpen}>
        <CommandInput placeholder="Search dashboard sections..." />
        <CommandList>
          <CommandEmpty>No matching section found.</CommandEmpty>
          <CommandGroup heading="Workspace Sections">
            {navItems.map((item) => (
              <CommandItem
                key={item.id}
                onSelect={() => {
                  setActiveTab(item.id);
                  setCommandOpen(false);
                }}
              >
                <item.icon className="mr-2 h-4 w-4 text-primary" />
                <span>{item.label}</span>
              </CommandItem>
            ))}
          </CommandGroup>
          <CommandSeparator />
          <CommandGroup heading="Quick Actions">
            <CommandItem
              onSelect={() => {
                setActiveTab("profile");
                setCommandOpen(false);
              }}
            >
              <UserCog className="mr-2 h-4 w-4 text-muted-foreground" />
              <span>My Profile & Password</span>
            </CommandItem>
            <CommandItem
              onSelect={() => {
                setCommandOpen(false);
                navigate("/");
              }}
            >
              <ExternalLink className="mr-2 h-4 w-4 text-muted-foreground" />
              <span>Open Public Church Website</span>
            </CommandItem>
          </CommandGroup>
        </CommandList>
      </CommandDialog>
    </div>
  );
}
