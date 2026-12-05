"use client";

import { usePathname } from "next/navigation";
import AboutPage from "@/user/about/pages/AboutPage";
import AdminDashboardPage from "@/admin/dashboard/AdminDashboardPage";
import Auth from "@/user/auth/pages/AuthPage";
import ContactPage from "@/user/contact/pages/ContactPage";
import Events from "@/user/events/pages/EventsPage";
import Gallery from "@/user/gallery/pages/GalleryPage";
import Giving from "@/user/giving/pages/GivingPage";
import HomePage from "@/user/home/pages/HomePage";
import Ministries from "@/user/ministries/pages/MinistriesPage";
import ModeratorPage from "@/moderator/pages/ModeratorPage";
import NotFoundPage from "@/user/not-found/pages/NotFoundPage";
import Profile from "@/user/profile/pages/ProfilePage";
import Sermons from "@/user/sermons/pages/SermonsPage";
import Services from "@/user/service-times/pages/ServicesPage";
import UpdatePassword from "@/user/auth/pages/UpdatePasswordPage";

const routeComponents = {
  "/": HomePage,
  "/about": AboutPage,
  "/services": Services,
  "/ministries": Ministries,
  "/events": Events,
  "/sermons": Sermons,
  "/contact": ContactPage,
  "/giving": Giving,
  "/gallery": Gallery,
  "/auth": Auth,
  "/update-password": UpdatePassword,
  "/profile": Profile,
  "/admin": AdminDashboardPage,
  "/moderator": ModeratorPage,
} as const;

function normalizePathname(pathname: string) {
  if (pathname === "/") return pathname;
  return pathname.replace(/\/+$/, "");
}

export function AppRoutes({ initialUrl }: { initialUrl?: string }) {
  const pathname = normalizePathname(usePathname() ?? initialUrl ?? "/");
  const Page = routeComponents[pathname as keyof typeof routeComponents];

  return Page ? <Page /> : <NotFoundPage />;
}
