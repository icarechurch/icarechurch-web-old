"use client";

import NextLink from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import type { AnchorHTMLAttributes, ReactNode } from "react";

export interface LinkProps
  extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> {
  to: string;
  children?: ReactNode;
}

export function Link({ to, children, ...props }: LinkProps) {
  return (
    <NextLink href={to} {...props}>
      {children}
    </NextLink>
  );
}

export function useNavigate() {
  const router = useRouter();

  return useCallback((to: string) => router.push(to), [router]);
}

export function useLocation() {
  const pathname = usePathname() ?? "/";
  const [hash, setHash] = useState("");

  useEffect(() => {
    const updateHash = () => setHash(window.location.hash);
    updateHash();
    window.addEventListener("hashchange", updateHash);

    return () => window.removeEventListener("hashchange", updateHash);
  }, [pathname]);

  return { hash, pathname };
}

interface NavigateProps {
  replace?: boolean;
  to: string;
}

export function Navigate({ replace = false, to }: NavigateProps) {
  const router = useRouter();

  useEffect(() => {
    if (replace) {
      router.replace(to);
      return;
    }

    router.push(to);
  }, [replace, router, to]);

  return null;
}

interface NavLinkProps extends LinkProps {
  activeClassName?: string;
}

export function NavLink({ activeClassName, className, to, ...props }: NavLinkProps) {
  const pathname = usePathname() ?? "/";
  const isActive = pathname === to || (to !== "/" && pathname.startsWith(`${to}/`));
  const resolvedClassName = [className, isActive ? activeClassName : ""]
    .filter(Boolean)
    .join(" ");

  return <Link className={resolvedClassName || undefined} to={to} {...props} />;
}
