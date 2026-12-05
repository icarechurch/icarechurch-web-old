import { Menu, Settings, User, X } from "lucide-react";
import { type MouseEvent, useEffect, useState } from "react";
import { useAuth } from "@/domains/auth/hooks/useAuth";
import { useChurchInfo } from "@/domains/church-info/hooks/useChurchInfo";
import { Link, useLocation, useNavigate } from "@/shared/navigation";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/shared/components/ui/accordion";
import { Button } from "@/shared/components/ui/button";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/shared/components/ui/navigation-menu";
import { cn } from "@/shared/lib/utils";

interface SubLink {
  href: string;
  label: string;
}

interface NavGroup {
  href: string;
  label: string;
  matchPaths: string[];
  subLinks: SubLink[];
}

const navGroups: NavGroup[] = [
  {
    href: "/",
    label: "Home",
    matchPaths: ["/"],
    subLinks: [
      { href: "/", label: "Welcome" },
      { href: "/about#story", label: "Our History" },
      { href: "/#care", label: "C.A.R.E. Pathway" },
    ],
  },
  {
    href: "/about",
    label: "About",
    matchPaths: ["/about", "/gallery"],
    subLinks: [
      { href: "/about#story", label: "Our History" },
      { href: "/about#mission", label: "Mission & Vision" },
      { href: "/about#values", label: "Core Values" },
      { href: "/about#pastor", label: "Leadership" },
      { href: "/gallery", label: "Photo Gallery" },
    ],
  },
  {
    href: "/services",
    label: "Services",
    matchPaths: ["/services", "/contact"],
    subLinks: [
      { href: "/services#service-times", label: "Service Times" },
      { href: "/services#expect", label: "What to Expect" },
      { href: "/services#location", label: "Location & Map" },
      { href: "/contact", label: "Contact Us" },
    ],
  },
  {
    href: "/ministries",
    label: "Connect",
    matchPaths: ["/ministries", "/events"],
    subLinks: [
      { href: "/ministries", label: "All Ministries" },
      { href: "/ministries#outreaches", label: "Outreaches" },
      { href: "/events", label: "Upcoming Events" },
      { href: "/events#newsletter", label: "Stay Updated" },
    ],
  },
  {
    href: "/sermons",
    label: "Sermons",
    matchPaths: ["/sermons"],
    subLinks: [
      { href: "/sermons#sermons-list", label: "Latest Sermons" },
      { href: "/sermons#livestream", label: "Watch Live" },
    ],
  },
];

interface NavbarProps {
  isVisible?: boolean;
}

const scrollToHashElement = (hash: string, delayMs: number) => {
  window.setTimeout(() => {
    const element = document.getElementById(hash);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  }, delayMs);
};

export function Navbar({ isVisible = true }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { user, isAdmin, isModerator } = useAuth();
  const { data: churchInfo } = useChurchInfo();

  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    if (!isVisible) {
      setIsOpen(false);
    }
  }, [isVisible]);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  const isGroupActive = (group: NavGroup) =>
    group.matchPaths.some((path) =>
      path === "/"
        ? location.pathname === "/"
        : location.pathname.startsWith(path)
    );

  const handleParentClick = (e: MouseEvent, href: string) => {
    e.preventDefault();
    navigate(href);
    window.scrollTo(0, 0);
  };

  const handleSubLinkClick = (href: string) => {
    setIsOpen(false);
    const [path, hash] = href.split("#");
    if (!hash) {
      return;
    }

    const isSamePage =
      location.pathname === path || (path === "" && location.pathname === "/");

    if (isSamePage) {
      scrollToHashElement(hash, 100);
      return;
    }

    navigate(href);
    scrollToHashElement(hash, 300);
  };

  const handleNavLinkClick = (e: MouseEvent, href: string) => {
    if (href.includes("#")) {
      e.preventDefault();
      handleSubLinkClick(href);
      return;
    }
    setIsOpen(false);
  };

  const isGivingActive = location.pathname.startsWith("/giving");

  return (
    <nav
      aria-label="Main navigation"
      className={cn(
        "fixed top-0 right-0 left-0 z-50 border-border/80 border-b bg-background transition-all duration-300 ease-out",
        isVisible
          ? "pointer-events-auto translate-y-0 opacity-100"
          : "pointer-events-none -translate-y-full opacity-0"
      )}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-6">
          {/* Brand */}
          <Link
            aria-label="Go to homepage"
            className="flex shrink-0 items-center gap-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            to="/"
          >
            <img
              alt="REFUGE Logo"
              className="h-8 w-auto"
              src="/icc logo no bg.png"
            />
            <span className="font-display font-semibold text-foreground text-lg tracking-tight">
              I Care Center
            </span>
          </Link>

          {/* Desktop Navigation — Editorial inline links */}
          <div className="hidden items-center gap-5 lg:flex xl:gap-7">
            {navGroups.map((group) => {
              const active = isGroupActive(group);

              return (
                <NavigationMenu className="list-none" key={group.label}>
                  <NavigationMenuList>
                    <NavigationMenuItem>
                      <NavigationMenuTrigger
                        className={cn(
                          "relative h-16 rounded-none bg-transparent px-1 py-0 font-medium text-sm tracking-[-0.01em] transition-colors",
                          "hover:bg-transparent hover:text-foreground focus:bg-transparent focus:text-foreground",
                          "data-[active]:bg-transparent data-[state=open]:bg-transparent data-[state=open]:text-foreground",
                          active
                            ? "text-foreground after:absolute after:right-0 after:bottom-0 after:left-0 after:h-[2px] after:bg-church-orange"
                            : "text-muted-foreground"
                        )}
                        onClick={(e) => handleParentClick(e, group.href)}
                      >
                        {group.label}
                      </NavigationMenuTrigger>
                      <NavigationMenuContent>
                        <ul className="mt-0.5 grid w-[210px] gap-0.5 rounded-md border border-border bg-popover p-1.5 text-popover-foreground shadow-sm">
                          {group.subLinks.map((subLink) => (
                            <li key={subLink.href}>
                              <Link
                                className="block rounded-sm px-3 py-2 font-normal text-foreground/80 text-sm transition-colors hover:bg-muted/70 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                                onClick={(e) =>
                                  handleNavLinkClick(e, subLink.href)
                                }
                                to={subLink.href}
                              >
                                {subLink.label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </NavigationMenuContent>
                    </NavigationMenuItem>
                  </NavigationMenuList>
                </NavigationMenu>
              );
            })}

            <Link
              className={cn(
                "relative flex h-16 items-center px-1 font-medium text-sm tracking-[-0.01em] transition-colors hover:text-foreground",
                isGivingActive
                  ? "text-foreground after:absolute after:right-0 after:bottom-0 after:left-0 after:h-[2px] after:bg-church-orange"
                  : "text-muted-foreground"
              )}
              to="/giving"
            >
              Give
            </Link>
          </div>

          {/* Desktop Action Cluster */}
          <div className="flex shrink-0 items-center gap-3">
            {(isAdmin || isModerator) && (
              <Link
                className="hidden items-center gap-1.5 font-medium text-muted-foreground text-sm transition-colors hover:text-foreground lg:inline-flex"
                to="/admin"
              >
                <Settings className="h-3.5 w-3.5" />
                <span>Admin</span>
              </Link>
            )}
            {user && !isAdmin && !isModerator && (
              <Link
                className="hidden items-center gap-1.5 font-medium text-muted-foreground text-sm transition-colors hover:text-foreground lg:inline-flex"
                to="/profile"
              >
                <User className="h-3.5 w-3.5" />
                <span>Profile</span>
              </Link>
            )}
            {!user && (
              <Link
                className="hidden font-medium text-muted-foreground text-sm transition-colors hover:text-foreground lg:inline-flex"
                to="/auth"
              >
                Login
              </Link>
            )}

            <Button
              asChild
              className="hidden h-9 rounded-md bg-church-navy px-4 font-medium text-sm text-white shadow-none transition-colors hover:bg-church-navy/90 lg:inline-flex"
              size="sm"
            >
              <Link to="/contact">Plan Your Visit</Link>
            </Button>

            {/* Mobile Drawer Toggle */}
            <Button
              aria-controls="mobile-site-menu"
              aria-expanded={isOpen}
              aria-label={isOpen ? "Close menu" : "Open menu"}
              className="h-9 gap-2 rounded-md border border-border bg-background px-3 font-medium text-foreground text-sm hover:bg-muted/60 hover:text-foreground lg:hidden"
              onClick={() => setIsOpen((prev) => !prev)}
              size="sm"
              variant="ghost"
            >
              <span>{isOpen ? "Close" : "Menu"}</span>
              {isOpen ? (
                <X className="h-4 w-4" />
              ) : (
                <Menu className="h-4 w-4" />
              )}
            </Button>
          </div>
        </div>
      </div>

      {/* Full-Height Editorial Mobile Drawer */}
      {isOpen && (
        <div
          className="fixed inset-x-0 top-16 flex h-[calc(100vh-4rem)] flex-col justify-between overflow-y-auto border-border border-t bg-background px-6 py-6 lg:hidden"
          id="mobile-site-menu"
        >
          <div>
            <Accordion className="w-full" collapsible type="single">
              {navGroups.map((group) => {
                const active = isGroupActive(group);

                return (
                  <AccordionItem
                    className="border-border/70 border-b"
                    key={group.label}
                    value={group.label}
                  >
                    <AccordionTrigger
                      className={cn(
                        "py-4 font-display font-medium text-xl hover:no-underline",
                        active ? "text-church-orange" : "text-foreground"
                      )}
                    >
                      {group.label}
                    </AccordionTrigger>
                    <AccordionContent className="pb-4">
                      <ul className="flex flex-col space-y-1 pl-1">
                        {group.subLinks.map((subLink) => (
                          <li key={subLink.href}>
                            <Link
                              className="block py-2 text-base text-muted-foreground transition-colors hover:text-foreground"
                              onClick={(e) =>
                                handleNavLinkClick(e, subLink.href)
                              }
                              to={subLink.href}
                            >
                              {subLink.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </AccordionContent>
                  </AccordionItem>
                );
              })}
            </Accordion>

            <div className="border-border/70 border-b">
              <Link
                className={cn(
                  "flex items-center justify-between py-4 font-display font-medium text-xl transition-colors",
                  isGivingActive ? "text-church-orange" : "text-foreground"
                )}
                onClick={() => setIsOpen(false)}
                to="/giving"
              >
                Give
              </Link>
            </div>
          </div>

          <div className="mt-8 space-y-4 border-border border-t pt-6">
            <div className="grid grid-cols-2 gap-3">
              <Button
                asChild
                className="h-11 rounded-md border-border bg-background font-medium text-foreground hover:bg-muted/60 hover:text-foreground"
                variant="outline"
              >
                <Link onClick={() => setIsOpen(false)} to="/giving">
                  Give Online
                </Link>
              </Button>
              <Button
                asChild
                className="h-11 rounded-md bg-church-navy font-medium text-white hover:bg-church-navy/90"
              >
                <Link onClick={() => setIsOpen(false)} to="/contact">
                  Plan Your Visit
                </Link>
              </Button>
            </div>

            <div className="flex items-center justify-between pt-1 text-muted-foreground text-sm">
              <span>{churchInfo?.city || "Olongapo City"} · Sundays</span>
              {(isAdmin || isModerator) && (
                <Link
                  className="inline-flex items-center gap-1.5 font-medium text-foreground"
                  onClick={() => setIsOpen(false)}
                  to="/admin"
                >
                  <Settings className="h-4 w-4" />
                  Admin Dashboard
                </Link>
              )}
              {user && !isAdmin && !isModerator && (
                <Link
                  className="inline-flex items-center gap-1.5 font-medium text-foreground"
                  onClick={() => setIsOpen(false)}
                  to="/profile"
                >
                  <User className="h-4 w-4" />
                  My Profile
                </Link>
              )}
              {!user && (
                <Link
                  className="font-medium text-foreground"
                  onClick={() => setIsOpen(false)}
                  to="/auth"
                >
                  Login
                </Link>
              )}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
