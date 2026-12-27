import type { Metadata } from "next"
import { brand, pageHref, pages, siteOrigin, type Locale, type PagePath } from "./site"

export type LocalizedPageProps = {
  searchParams: Promise<{ lang?: string | string[] }>
}

export function languageUrls(path: PagePath) {
  const languages: Record<string, string> = {}
  for (const locale of pages[path]) {
    languages[locale] = siteOrigin + pageHref(path, locale)
  }
  languages["x-default"] = siteOrigin + path
  return languages
}

export function pageMetadata(
  path: PagePath,
  locale: Locale,
  title: string,
  description: string,
): Metadata {
  const languages = languageUrls(path)
  const canonical = languages[locale]
  const image = siteOrigin + "/images/icon-1024.png"
  return {
    title,
    description,
    alternates: { canonical, languages },
    openGraph: {
      type: "website",
      url: canonical,
      siteName: brand[locale],
      title,
      description,
      locale: { en: "en_US", "zh-Hans": "zh_CN", "zh-Hant": "zh_TW" }[locale],
      images: [{ url: image, width: 1024, height: 1024, alt: brand[locale] }],
    },
    twitter: { card: "summary", title, description, images: [image] },
  }
}
