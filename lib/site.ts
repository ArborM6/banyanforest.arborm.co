export const siteOrigin = "https://banyanforest.arborm.co"
export const brand = { "zh-Hant": "獨木成林", "zh-Hans": "独木成林", en: "Banyan Day" }
export type Locale = keyof typeof brand

// Keep the original public URLs, including the default simplified Chinese refund policy.
const bilingual = ["zh-Hant", "en"] as const
export const pages = {
  "/": ["zh-Hant", "zh-Hans", "en"],
  "/pricing": bilingual,
  "/privacy": bilingual,
  "/terms": bilingual,
  "/refund": ["zh-Hans", "zh-Hant", "en"],
} as const
export type PagePath = keyof typeof pages

export function pageLocale(path: PagePath, lang?: string | string[] | null): Locale {
  const raw = Array.isArray(lang) ? lang[0] : lang
  if (raw === "en") return "en"
  if (raw === "zh" || raw === "zh-Hant" || raw === "zh-TW" || raw === "zh-HK") return "zh-Hant"
  if (path === "/" && (raw === "zh-Hans" || raw === "zh-CN")) return "zh-Hans"
  return pages[path][0]
}

export function pageHref(path: PagePath, locale: Locale) {
  const lang = pageLocale(path, locale)
  return lang === pages[path][0] ? path : `${path}?lang=${lang}`
}
