import type { Metadata } from "next";
import { NextRouterBridge } from "../NextRouterBridge";
import publicRoutes from "@/shared/seo/public-routes.json";
import seoConfig from "@/shared/seo/seo-config.json";

export const dynamic = "force-dynamic";

interface PageProps {
  params: Promise<{ slug?: string[] }>;
}

function getPathname(slug?: string[]) {
  return slug?.length ? `/${slug.join("/")}` : "/";
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const pathname = getPathname(slug);
  const route = publicRoutes.find((entry) => entry.path === pathname);
  const title = route?.title ?? `Page not found | ${seoConfig.brandName}`;
  const description =
    route?.description ?? "The requested page could not be found.";
  const canonicalPath = route?.path ?? pathname;

  return {
    title,
    description,
    alternates: { canonical: canonicalPath },
    robots: route ? { index: true, follow: true } : { index: false, follow: false },
    openGraph: {
      description,
      images: [{ url: seoConfig.socialImagePath }],
      siteName: seoConfig.brandName,
      title,
      type: "website",
      url: canonicalPath,
    },
    twitter: {
      card: "summary_large_image",
      description,
      images: [seoConfig.socialImagePath],
      title,
    },
  };
}

export default async function Page({ params }: PageProps) {
  const { slug } = await params;
  const path = getPathname(slug);

  return <NextRouterBridge url={path} />;
}
