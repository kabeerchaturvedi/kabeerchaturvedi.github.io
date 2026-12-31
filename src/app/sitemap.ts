import type { MetadataRoute } from "next";
import { site } from "@/content";
import { alternatesFor, isLanguage, languages, pathFor } from "@/translations/languages";

export const dynamic = "force-static";

/** One entry per page. Add new pages here, so search engines hear about them. */
export default function sitemap(): MetadataRoute.Sitemap {
  const absolute = Object.fromEntries(Object.entries(alternatesFor()).map(([code, path]) => [code, site.url + path]));
  return Object.keys(languages)
    .filter(isLanguage)
    .map((code) => ({ url: site.url + pathFor(code), alternates: { languages: absolute } }));
}
