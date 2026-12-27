import type { MetadataRoute } from "next"
import { languageUrls } from "@/lib/seo"
import { pages, type PagePath } from "@/lib/site"

export default function sitemap(): MetadataRoute.Sitemap {
  return (Object.keys(pages) as PagePath[]).flatMap((path) => {
    const languages = languageUrls(path)
    return pages[path].map((locale) => ({
      url: languages[locale],
      alternates: { languages },
    }))
  })
}
