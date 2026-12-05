import { Menu, Settings, User, X } from "lucide-react";
import { type MouseEvent, useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "@/domains/auth/hooks/useAuth";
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
  navigationMenuTriggerStyle,
} from "@/shared/components/ui/navigation-menu";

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

  return (
    <nav
      aria-label="Main navigation"
      className={`fixed top-0 right-0 left-0 z-50 border-b bg-background/95 backdrop-blur transition-all duration-300 supports-[backdrop-filter]:bg-background/60 ${isVisible ? "translate-y-0 opacity-100" : "pointer-events-none -translate-y-full opacity-0"}`}
    >
      <div className="container mx-auto px-4">
        <div className="relative flex h-16 items-center justify-between">
          {/* Logo */}
          <div className="flex flex-1 justify-start">
            <Link
              aria-label="Go to homepage"
              className="flex items-center space-x-2"
              to="/"
            >
              <img
                alt="REFUGE Logo"
                className="h-10 w-auto"
                src="/icc logo no bg.png"
              />
            </Link>
          </div>

          {/* Desktop Nav - Centered */}
          <div className="hidden items-center space-x-1 2xl:flex">
            {navGroups.map((group) => (
              <NavigationMenu className="list-none" key={group.href}>
                <NavigationMenuList>
                  <NavigationMenuItem>
                    <NavigationMenuTrigger
                      className={`bg-transparent ${isGroupActive(group) ? "text-primary" : "text-muted-foreground hover:text-foreground"}`}
                      onClick={(e) => handleParentClick(e, group.href)}
                    >
                      {group.label}
                    </NavigationMenuTrigger>
                    <NavigationMenuContent>
                      <ul className="grid w-[200px] gap-2 rounded-md bg-popover p-4 text-popover-foreground shadow-md">
                        {group.subLinks.map((subLink) => (
                          <li key={subLink.href}>
                            <Link
                              className="block rounded-md p-2 font-medium text-sm hover:bg-muted"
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
            ))}
            <Link
              className={`${navigationMenuTriggerStyle()} bg-transparent ${location.pathname.startsWith("/giving") ? "text-primary" : "text-muted-foreground hover:text-foreground"}`}
              to="/giving"
            >
              Give
            </Link>
          </div>

          {/* Right Side */}
          <div className="flex flex-1 items-center justify-end space-x-2">
            {(isAdmin || isModerator) && (
              <Link to="/admin">
                <Button className="hidden 2xl:flex" size="sm" variant="ghost">
                  <Settings className="mr-2 h-4 w-4" />
                  Admin
                </Button>
              </Link>
            )}
            {user && !isAdmin && !isModerator && (
              <Link to="/profile">
                <Button className="hidden 2xl:flex" size="sm" variant="ghost">
                  <User className="mr-2 h-4 w-4" />
                  Profile
                </Button>
              </Link>
            )}
            {!user && (
              <Link to="/auth">
                <Button className="hidden 2xl:flex" size="sm" variant="ghost">
                  Login
                </Button>
              </Link>
            )}
            <Link to="/contact">
              <Button className="hidden 2xl:flex" size="sm">
                Plan Your Visit
              </Button>
            </Link>

            {/* Mobile Menu Button */}
            <Button
              aria-controls="mobile-site-menu"
              aria-expanded={isOpen}
              aria-label={isOpen ? "Close menu" : "Open menu"}
              className="2xl:hidden"
              onClick={() => setIsOpen(!isOpen)}
              size="icon"
              variant="ghost"
            >
              {isOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </Button>
          </div>
        </div>

        {/* Mobile Nav */}
        {isOpen && (
          <div
            className="max-h-[calc(100vh-4rem)] overflow-y-auto border-t bg-background py-4 2xl:hidden"
            id="mobile-site-menu"
          >
            <div className="flex flex-col space-y-2 px-4">
              <Accordion className="w-full" collapsible type="single">
                {navGroups.map((group) => (
                  <AccordionItem
                    className="border-b-0"
                    key={group.label}
                    value={group.label}
                  >
                    <AccordionTrigger className="py-2 font-medium text-base hover:no-underline">
                      {group.label}
                    </AccordionTrigger>
                    <AccordionContent>
                      <ul className="flex flex-col space-y-2 pl-4">
                        {group.subLinks.map((subLink) => (
                          <li key={subLink.href}>
                            <Link
                              className="block py-2 text-muted-foreground text-sm hover:text-foreground"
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
                ))}
              </Accordion>

              <div className="py-2">
                <Link
                  className={`flex flex-1 items-center justify-between py-2 font-medium text-base transition-all hover:underline ${
                    location.pathname.startsWith("/giving")
                      ? "text-primary"
                      : "text-foreground"
                  }`}
                  onClick={() => setIsOpen(false)}
                  to="/giving"
                >
                  Give
                </Link>
              </div>

              {(isAdmin || isModerator) && (
                <Link
                  className="flex items-center px-0 py-4 font-medium text-base text-muted-foreground hover:text-foreground"
                  onClick={() => setIsOpen(false)}
                  to="/admin"
                >
                  <Settings className="mr-2 h-4 w-4" />
                  Admin Dashboard
                </Link>
              )}
              {user && !isAdmin && !isModerator && (
                <Link
                  className="flex items-center px-0 py-4 font-medium text-base text-muted-foreground hover:text-foreground"
                  onClick={() => setIsOpen(false)}
                  to="/profile"
                >
                  <User className="mr-2 h-4 w-4" />
                  My Profile
                </Link>
              )}
              {!user && (
                <Link
                  className="px-0 py-2 font-medium text-base text-muted-foreground hover:text-foreground"
                  onClick={() => setIsOpen(false)}
                  to="/auth"
                >
                  Login
                </Link>
              )}
              <Link onClick={() => setIsOpen(false)} to="/contact">
                <Button className="mt-4 w-full" size="sm">
                  Plan Your Visit
                </Button>
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
