import type { MetadataRoute } from "next";
import publicRoutes from "@/shared/seo/public-routes.json";
import seoConfig from "@/shared/seo/seo-config.json";

export default function sitemap(): MetadataRoute.Sitemap {
  return publicRoutes.map((route) => ({
    changeFrequency: route.changefreq as MetadataRoute.Sitemap[number]["changeFrequency"],
    priority: Number(route.priority),
    url: `${seoConfig.siteUrl}${route.path}`,
  }));
}
