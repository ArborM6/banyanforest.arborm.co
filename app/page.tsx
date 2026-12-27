import { pageMetadata, type LocalizedPageProps } from "@/lib/seo"
import { brand, pageLocale, siteOrigin, type Locale } from "@/lib/site"
import { appStoreUrl, googlePlayUrl, webAppUrl } from "@/lib/subscription"
import HomeContent from "./home-content"

const home = {
  "zh-Hant": {
    title: "獨木成林 Banyan Day｜每日藝術、詩歌與知識卡片",
    description: "獨木成林（Banyan Day）每天送來藝術、詩歌、電影、音樂與天文卡片。收藏喜歡的作品，在年輪裡回看。可在 iPhone、iPad、Android 或網頁上使用。",
    heading: "關於獨木成林",
    questions: [
      ["每天會遇見什麼？", "今天可能是莫內筆下的海岸，明天可能是一首譯詩，或是一張行星的照片。每個人收到的卡片都可能不同。你可以收藏喜歡的卡片，也可以在「年輪」裡按日期回看。"],
      ["在哪裡可以找到獨木成林？", "繁體中文名稱是「獨木成林」，簡體中文是「独木成林」。在英文版 App Store 搜尋 BanyanDay，在 Google Play 搜尋 Banyan Day。也可以直接開啟網頁版。"],
      ["需要訂閱嗎？", "註冊後可體驗完整功能 30 天。未訂閱也能繼續使用基礎版，每天收到一張卡片，回看最近 365 天的內容。年度會員可收到當日全部卡片，瀏覽完整年輪。"],
    ],
  },
  "zh-Hans": {
    title: "独木成林 Banyan Day｜每日艺术、诗歌与知识卡片",
    description: "独木成林（Banyan Day）每天送来艺术、诗歌、电影、音乐与天文卡片。收藏喜欢的作品，在年轮里回看。可在 iPhone、iPad、Android 或网页上使用。",
    heading: "关于独木成林",
    questions: [
      ["每天会遇见什么？", "今天可能是莫奈笔下的海岸，明天可能是一首译诗，或是一张行星的照片。每个人收到的卡片都可能不同。你可以收藏喜欢的卡片，也可以在「年轮」里按日期回看。"],
      ["在哪里可以找到独木成林？", "简体中文名称是「独木成林」，繁体中文是「獨木成林」。在英文版 App Store 搜索 BanyanDay，在 Google Play 搜索 Banyan Day。也可以直接打开网页版。"],
      ["需要订阅吗？", "注册后可体验完整功能 30 天。未订阅也能继续使用基础版，每天收到一张卡片，回看最近 365 天的内容。年度会员可收到当日全部卡片，浏览完整年轮。"],
    ],
  },
  en: {
    title: "Banyan Day (BanyanDay) | Daily art, poetry and science cards",
    description: "Discover art, poetry, film, music and astronomy with Banyan Day. Save your favorite cards and revisit them in Growth Rings on iPhone, iPad, Android or the web.",
    heading: "About Banyan Day",
    questions: [
      ["What will I see each day?", "Today you might get a seascape by Monet. Tomorrow it could be a translated poem or a photograph of a planet. Different people can receive different cards. Save your favorites or use Growth Rings to look back by date."],
      ["Where can I find the app?", "Look for BanyanDay on the App Store and Banyan Day on Google Play. The Chinese name is 独木成林 in simplified Chinese and 獨木成林 in traditional Chinese. You can also open the web app in your browser."],
      ["Do I need a subscription?", "New accounts get 30 days of full access. Without a subscription, Basic gives you one card a day and access to the last 365 days of your history. Annual members receive all of the day’s cards and can browse their full history."],
    ],
  },
}

export async function generateMetadata({ searchParams }: LocalizedPageProps) {
  const locale = pageLocale("/", (await searchParams).lang)
  const { title, description } = home[locale]
  return {
    ...pageMetadata("/", locale, title, description),
    // Public ownership tag for ArborM's Search Console URL-prefix property.
    verification: { google: "3xTEYWVCB9PL28w8WzCN3X9xu2my7upAYlUw5VdVh3o" },
  }
}

function structuredData(locale: Locale) {
  const url = siteOrigin + "/"
  const publisher = {
    "@type": "Organization",
    name: "Hefei ArborM Technology Co., Ltd.",
    alternateName: "合肥阿博木科技有限责任公司",
    url: "https://www.arborm.co/",
  }
  const names = [...Object.values(brand), "BanyanDay"]
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": url + "#website",
        url,
        name: brand["zh-Hant"],
        alternateName: names.filter((name) => name !== brand["zh-Hant"]),
        inLanguage: Object.keys(brand),
        publisher,
        about: { "@id": url + "#app" },
      },
      {
        "@type": "SoftwareApplication",
        "@id": url + "#app",
        url,
        name: brand[locale],
        alternateName: names.filter((name) => name !== brand[locale]),
        description: home[locale].description,
        image: url + "images/icon-1024.png",
        applicationCategory: "LifestyleApplication",
        operatingSystem: ["iOS", "iPadOS", "Android", "Web"],
        downloadUrl: [appStoreUrl, googlePlayUrl],
        sameAs: [appStoreUrl, googlePlayUrl, webAppUrl],
        offers: { "@type": "Offer", name: "Basic", price: 0, priceCurrency: "USD" },
        publisher,
      },
    ],
  }
}

export default async function Home({ searchParams }: LocalizedPageProps) {
  const lang = pageLocale("/", (await searchParams).lang)
  const { heading, questions } = home[lang]
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData(lang)).replace(/</g, "\\u003c") }}
      />
      <HomeContent lang={lang}>
        <section id="about" className="mx-auto max-w-3xl px-6 py-20">
          <h2 className="mb-10 text-center font-serif text-3xl md:text-4xl">{heading}</h2>
          <dl className="divide-y divide-white/10">
            {questions.map(([question, answer]) => (
              <div key={question} className="py-6">
                <dt className="mb-2 text-lg font-medium">{question}</dt>
                <dd className="leading-7 text-[#B5B3B0]">{answer}</dd>
              </div>
            ))}
          </dl>
        </section>
      </HomeContent>
    </>
  )
}
