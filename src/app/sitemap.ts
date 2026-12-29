import type { MetadataRoute } from "next";
import { businessConfig } from "@/config/business";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: `${businessConfig.siteUrl}/` }];
}
