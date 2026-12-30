"use client"

import Image from "next/image"
import Link from "next/link"
import { motion, useInView, useReducedMotion } from "framer-motion"
import { useEffect, useRef, useState, type ReactNode } from "react"
import { Sun, Coffee, Moon, Mail, Signal, Wifi, BatteryFull } from "lucide-react"
import { appStoreUrl, googlePlayUrl, webAppUrl } from "@/lib/subscription"
import { brand, pageHref, pages, type Locale as Lang } from "@/lib/site"

// i18n content
const i18n = {
  "zh-Hans": {
    nav: [
      { label: "特色", href: "#what" },
      { label: "每日相遇", href: "#slot" },
      { label: "阅读模式", href: "#mode" },
      { label: "年轮", href: "#rings" },
      { label: "小组件", href: "#widget" },
      { label: "节奏", href: "#rhythm" },
    ],
    hero: {
      plans: "会员",
      title: "独木成林 · Banyan Day",
      video: "独木成林宣传片",
      subtitle: "每天翻开艺术与知识卡片",
      tagline: "献给热爱艺术、文学、电影、音乐和天文的你",
      download: "iOS 下载",
      android: "Android 下载",
      web: "Web 版",
      membership: "会员与订阅",
      membershipLink: "免费与订阅",
    },
    what: {
      cards: [
        {
          title: "视觉，重新观看世界",
          description: "我们偏爱那些先打动你、再被你理解的作品——触动，比任何流派定义都先抵达。",
        },
        {
          title: "文字，拓宽认知边界",
          description: "一段歌曲、一首译诗、一个答案——未来的某个傍晚，你也许会忽然记起。",
        },
        {
          title: "时间，人在世间为客",
          description: "世界各地曾经发生过的——那些闪闪发光的日子，和闪闪发光的人。",
        },
        {
          preview: "roots" as const,
          title: "标签，找回那幅画",
          description: "在「年轮」里打开「根系」，按七个标签回看卡片。点「艺术」看画，点「知识」看星空。",
        },
        {
          preview: "lucky" as const,
          title: "重逢，每天一支幸运签",
          description: "轻点「根系」里的「幸运」，从收到过的卡片中抽一张。当天再翻开，还是这一张。",
        },
        {
          preview: "share" as const,
          title: "分享，寄给想起的人",
          description: "看见一片晚霞，忽然想起一个人。轻点分享，把画和故事存成图片，或复制卡片链接。",
        },
      ],
    },
    slot: {
      title: "微风吹来的四片叶子",
      slots: [
        { label: "A", title: "感性", subtitle: "Sensory", description: "一幅画、一段音乐，先于解释而抵达。" },
        { label: "B", title: "文化", subtitle: "Culture", description: "一部电影，一首诗歌，点缀你的今天。" },
        { label: "C", title: "知识", subtitle: "Knowledge", description: "一件不必背诵、却愿意记住的小事。" },
        { label: "D", title: "惊喜", subtitle: "Serendipity", description: "一个你不会主动寻找、却恰好遇见的 Hi。" },
      ],
    },
    mode: {
      title: "沉浸，\n或退后一步。",
      subtitle: "沉浸于画作之中，或以画廊视角品味",
      immersive: "沉浸模式",
      canvas: "画廊模式",
    },
    rings: {
      explanation: ["每棵树的年轮都不同", "所以每个人每天收到的内容也不同", "日积月累，长成独一无二的自己"],
      title: "坚持，是一种被看见的耐心",
      description:
        "一年 365 天，树木也会多一圈。年轮是时间留下的温柔印记，见证你与自己相处的耐心。",
      note: "年轮勋章——刻录生长的痕迹。",
    },
    widget: {
      phone: "直板手机小组件",
      duo: "Duo 双屏手机小组件",
      title: "在主屏幕遇见今天",
      subtitle: "四种尺寸的小组件，让艺术自然融入你的日常",
      appName: "独木成林",
    },
    rhythm: {
      title: "与你的节奏同步",
      subtitle: "三个时段，三次轻盈的相遇",
      slots: [
        { en: "MORNING", zh: "早晨" },
        { en: "NOON", zh: "午间" },
        { en: "EVENING", zh: "夜晚" },
      ],
    },
    footer: {
      legalLabel: "条款",
      connectLabel: "联系",
      companyName: "合肥阿博木科技有限责任公司",
      brandTagline: "让每一天都值得记录。",
      membership: "会员与订阅",
      privacy: "隐私政策",
      terms: "服务条款",
      refund: "退款政策",
      copyright: "© {year} 合肥阿博木科技有限责任公司 版权所有",
    },
  },
  "zh-Hant": {
    nav: [
      { label: "特色", href: "#what" },
      { label: "每日相遇", href: "#slot" },
      { label: "閱讀模式", href: "#mode" },
      { label: "年輪", href: "#rings" },
      { label: "小組件", href: "#widget" },
      { label: "節奏", href: "#rhythm" },
    ],
    hero: {
      plans: "會員",
      title: "獨木成林 · Banyan Day",
      video: "獨木成林宣傳片",
      subtitle: "每天翻開藝術與知識卡片",
      tagline: "獻給熱愛藝術、文學、電影、音樂和天文的你",
      download: "iOS 下載",
      android: "Android 下載",
      web: "Web 版",
      membership: "會員與訂閱",
      membershipLink: "免費與訂閱",
    },
    what: {
      cards: [
        {
          title: "視覺，重新觀看世界",
          description: "我們偏愛那些先打動你、再被你理解的作品 ——觸動，比任何流派定義都先抵達。",
        },
        {
          title: "文字，拓寬認知邊界",
          description: "一段歌曲、一首譯詩、一個答案—— 未來的某個傍晚你也許會忽然記起。",
        },
        {
          title: "時間，人在世間為客",
          description: "世界各地曾經發生過的 —— 那些閃閃發光的日子，和閃閃發光的人。",
        },
        {
          preview: "roots" as const,
          title: "標籤，找回那幅畫",
          description: "在「年輪」裡打開「根系」，按七個標籤回看卡片。點「藝術」看畫，點「知識」看星空。",
        },
        {
          preview: "lucky" as const,
          title: "重逢，每天一支幸運籤",
          description: "輕點「根系」裡的「幸運」，從收到過的卡片中抽一張。當天再翻開，還是這一張。",
        },
        {
          preview: "share" as const,
          title: "分享，寄給想起的人",
          description: "看見一片晚霞，忽然想起一個人。輕點分享，把畫和故事存成圖片，或複製卡片連結。",
        },
      ],
    },
    slot: {
      title: "微風吹來的四片葉子",
      slots: [
        { label: "A", title: "感性", subtitle: "Sensory", description: "一幅畫、一段音樂，先於解釋而抵達。" },
        { label: "B", title: "文化", subtitle: "Culture", description: "一部電影，一首詩歌，點綴你的今天。" },
        { label: "C", title: "知識", subtitle: "Knowledge", description: "一個不必背誦、卻願意記住的小事。" },
        { label: "D", title: "驚喜", subtitle: "Serendipity", description: "一個你不會主動尋找、卻恰好遇見的Hi。" },
      ],
    },
    mode: {
      title: "沉浸，\n或退後一步。",
      subtitle: "沉浸於畫作之中，或以畫廊視角品味",
      immersive: "沉浸模式",
      canvas: "畫廊模式",
    },
    rings: {
      explanation: ["每棵樹的年輪都不同", "所以每個人每天收到的內容也不同", "日積月累，長成獨一無二的自己"],
      title: "堅持，是一種被看見的耐心",
      description:
        "一年 365 天，樹木也會多一圈。年輪是時間留下的溫柔印記，見證你與自己相處的耐心。",
      note: "年輪勳章——刻錄生長的痕跡。",
    },
    widget: {
      phone: "直板手機小組件",
      duo: "Duo 雙屏手機小組件",
      title: "在主畫面遇見今天",
      subtitle: "四種尺寸的小組件，讓藝術自然融入你的日常",
      appName: "獨木成林",
    },
    rhythm: {
      title: "與你的節奏同步",
      subtitle: "三個時段，三次輕盈的相遇",
      slots: [
        { en: "MORNING", zh: "早晨" },
        { en: "NOON", zh: "午間" },
        { en: "EVENING", zh: "夜晚" },
      ],
    },
    footer: {
      legalLabel: "條款",
      connectLabel: "聯繫",
      companyName: "合肥阿博木科技有限責任公司",
      brandTagline: "讓每一天都值得記錄。",
      membership: "會員與訂閱",
      privacy: "隱私政策",
      terms: "服務條款",
      refund: "退款政策",
      copyright: "© {year} 合肥阿博木科技有限責任公司 版權所有",
    },
  },
  en: {
    nav: [
      { label: "Features", href: "#what" },
      { label: "Daily", href: "#slot" },
      { label: "Modes", href: "#mode" },
      { label: "Rings", href: "#rings" },
      { label: "Widget", href: "#widget" },
      { label: "Rhythm", href: "#rhythm" },
    ],
    hero: {
      plans: "Plans",
      title: "Banyan Day",
      video: "Banyan Day promotional video",
      subtitle: "Daily art and knowledge cards",
      tagline: "For those who love art, literature, film, music, and astronomy",
      download: "iOS Download",
      android: "Android",
      web: "Web",
      membership: "Membership & pricing",
      membershipLink: "Free & Membership",
    },
    what: {
      cards: [
        {
          title: "Vision, see the world anew",
          description:
            "We favor works that move you first, and are understood later — the touch arrives before any genre definition.",
        },
        {
          title: "Words, expand the boundaries of thought",
          description:
            "A song, a translated poem, an answer — on some future evening, you may suddenly remember.",
        },
        {
          title: "Time, a guest in this world",
          description:
            "What once happened across the world — those luminous days, and luminous people.",
        },
        {
          preview: "roots" as const,
          title: "Find a familiar card by tag",
          description: "Open Roots in Growth Rings to browse past cards by seven tags. Choose Art for paintings or Knowledge for a look at the stars.",
        },
        {
          preview: "lucky" as const,
          title: "Draw a daily lucky card",
          description: "Tap Lucky in Roots to rediscover a card you’ve received. Come back later that day and you’ll find the same one.",
        },
        {
          preview: "share" as const,
          title: "Share a card with a friend",
          description: "A painted sunset brings a friend to mind. Tap Share to save the painting and its story as one image, or copy the card link.",
        },
      ],
    },
    slot: {
      title: "Four leaves carried in by the breeze",
      slots: [
        { label: "A", title: "Sensory", subtitle: "感性", description: "A painting, a piece of music — arriving before explanation." },
        { label: "B", title: "Culture", subtitle: "文化", description: "A film, a poem — adorning your today." },
        { label: "C", title: "Knowledge", subtitle: "知識", description: "A small thing you don't need to memorize, yet are willing to remember." },
        { label: "D", title: "Serendipity", subtitle: "驚喜", description: "A Hi you wouldn't have sought, yet happen to meet." },
      ],
    },
    mode: {
      title: "Immerse,\nor step back.",
      subtitle: "Lose yourself in the work, or savor it from a gallery's distance.",
      immersive: "Immersive Mode",
      canvas: "Canvas Mode",
    },
    rings: {
      explanation: ["Every tree has its own rings.", "So everyone receives something different each day.", "Day by day, you grow into someone unique."],
      title: "Persistence is patience made visible",
      description:
        "365 days a year, a tree gains another ring. The rings are time's gentle imprint, witnessing the patience of being with yourself.",
      note: "Annual Ring Badge — engraving the traces of growth.",
    },
    widget: {
      phone: "Phone widgets",
      duo: "Duo phone widgets",
      title: "Meet today on your Home Screen",
      subtitle: "Four widget sizes, letting art naturally blend into your daily life",
      appName: "BanyanDay",
    },
    rhythm: {
      title: "In sync with your rhythm",
      subtitle: "Three moments, three light encounters",
      slots: [
        { en: "MORNING", zh: "Morning" },
        { en: "NOON", zh: "Noon" },
        { en: "EVENING", zh: "Evening" },
      ],
    },
    footer: {
      legalLabel: "Legal",
      connectLabel: "Connect",
      companyName: "Hefei ArborM Technology Co., Ltd.",
      brandTagline: "Make every day worth remembering.",
      membership: "Membership & pricing",
      privacy: "Privacy Policy",
      terms: "Terms of Service",
      refund: "Refund Policy",
      copyright: "© {year} Hefei ArborM Technology Co., Ltd. All rights reserved.",
    },
  },
}

const languageLabels = { "zh-Hans": "简", "zh-Hant": "繁", en: "EN" }

// Animation variants
const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
}

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
}

// Header Component (sticky top nav)
function Header({ lang }: { lang: Lang }) {
  const t = i18n[lang]
  const brandName = brand[lang]

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[rgba(12,12,14,0.7)] backdrop-blur-md border-b border-[rgba(245,242,236,0.06)]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-2 sm:gap-6">
        {/* Brand */}
        <a href="#top" className="flex items-center gap-3 shrink-0 group">
          <Image
            src="/images/icon-1024.png"
            alt=""
            width={28}
            height={28}
            className="w-7 h-7 rounded-lg"
          />
          <span className="font-sans text-base font-medium text-[#F5F2EC] group-hover:text-[#81C784] transition-colors">
            {brandName}
          </span>
        </a>

        {/* Nav links (hidden on small screens) */}
        <nav className="hidden lg:flex items-center gap-7">
          {t.nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-[rgba(245,242,236,0.65)] font-sans text-sm hover:text-[#81C784] transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-3 sm:gap-5">
          <Link
            href={pageHref("/pricing", lang)}
            aria-label={t.hero.membership}
            className="font-sans text-xs text-[#81C784] transition-colors hover:text-[#A7D6A5] sm:text-sm"
          >
            <span className="hidden sm:inline">{t.hero.membership}</span>
            <span className="sm:hidden">{t.hero.plans}</span>
          </Link>
          <nav aria-label="Language" className="flex items-center rounded-full border border-white/15 px-1">
            {pages["/"].filter((locale) => locale !== lang).map((locale) => (
              <a
                key={locale}
                href={pageHref("/", locale)}
                hrefLang={locale}
                lang={locale}
                aria-label={{ "zh-Hans": "简体中文", "zh-Hant": "繁體中文", en: "English" }[locale]}
                className="px-2 py-2 text-xs hover:text-[#81C784]"
              >
                {languageLabels[locale]}
              </a>
            ))}
          </nav>
        </div>
      </div>
    </header>
  )
}

// Hero Section
function HeroSection({ lang }: { lang: Lang }) {
  const t = i18n[lang].hero
  const promo = {
    "zh-Hans": "/videos/banyanday-promo",
    "zh-Hant": "/videos/banyanday-promo-zh-hant",
    en: "/videos/banyanday-promo-en",
  }[lang]

  return (
    <section id="top" className="min-h-svh flex flex-col items-center px-4 pt-20 pb-6 sm:px-6 sm:pt-24">
      <video
        aria-label={t.video}
        className="aspect-[3/4] w-full max-w-[calc((100svh-7rem)*0.75)] rounded-2xl object-contain ring-1 ring-white/10 sm:max-w-[calc((100svh-8rem)*0.75)]"
        controls
        playsInline
        preload="none"
        key={promo}
        poster={`${promo}.jpg`}
        src={`${promo}.mp4`}
      />

      <div className="mt-10 w-full max-w-[24rem] sm:mt-14">
        <div className="flex items-start gap-3 sm:gap-4">
          <Image
            src="/images/icon-1024.png"
            alt=""
            width={76}
            height={76}
            className="size-16 shrink-0 rounded-2xl shadow-lg sm:size-[76px]"
            priority
          />

          <div className="space-y-1 text-left font-serif text-balance">
            <h1 className="text-xl leading-tight font-semibold sm:text-2xl">{t.title}</h1>
            <p className="text-lg leading-snug text-[#F5F2EC] sm:text-xl">{t.subtitle}</p>
            <p className="text-base leading-relaxed text-foreground-muted">{t.tagline}</p>
          </div>
        </div>

        {/* Buttons */}
        <div className="mt-7 flex w-full max-w-[22rem] gap-2 sm:gap-3">
          <a
            href={appStoreUrl}
            className="flex flex-1 min-w-0 items-center justify-center whitespace-nowrap px-1 sm:px-2 py-3 bg-[#81C784] text-[#0C0C0E] rounded-[16px] font-sans text-[13px] sm:text-sm font-medium hover:bg-[#9CCC9F] transition-colors duration-300 text-center"
          >
            {t.download}
          </a>
          <a
            href={googlePlayUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-1 min-w-0 items-center justify-center whitespace-nowrap px-1 sm:px-2 py-3 bg-[#81C784] text-[#0C0C0E] rounded-[16px] font-sans text-[13px] sm:text-sm font-medium hover:bg-[#9CCC9F] transition-colors duration-300 text-center"
          >
            {t.android}
          </a>
          <a
            href={webAppUrl}
            className="flex flex-1 min-w-0 items-center justify-center whitespace-nowrap px-1 sm:px-2 py-3 bg-[#81C784] text-[#0C0C0E] rounded-[16px] font-sans text-[13px] sm:text-sm font-medium hover:bg-[#9CCC9F] transition-colors duration-300 text-center"
          >
            {t.web}
          </a>
        </div>
      </div>

      <div className="mt-3 w-full max-w-[24rem]">
        <Link
          href={pageHref("/pricing", lang)}
          className="block w-full max-w-[22rem] px-2 py-3 bg-[#E09088] text-[#0C0C0E] rounded-[16px] font-sans text-sm font-medium hover:bg-[#E89F97] transition-colors duration-300 text-center"
        >
          {t.membershipLink}
        </Link>
      </div>

      {/* Scroll hint */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 1.2 }}
        className="mt-auto pt-8 motion-reduce:hidden"
      >
        <motion.span
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="text-[rgba(245,242,236,0.4)]"
        >
          ↓
        </motion.span>
      </motion.div>
    </section>
  )
}

function PhoneFrame({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`relative mx-auto w-[240px] max-w-full aspect-[1206/2622] bg-[#0C0C0E] rounded-[36px] p-2 shadow-2xl ${className}`}>
      <div className="relative w-full h-full rounded-[28px] overflow-hidden bg-[#1A1A1D]">
        {children}
      </div>
    </div>
  )
}

function DuoPhoneFrame({ screens }: { screens: ReactNode[] }) {
  return (
    <div className="duo-phone">
      {screens.map((screen, index) => (
        <div key={index} className={`duo-phone-panel duo-phone-panel-${index === 0 ? "left" : "right"}`}>
          <div className="duo-phone-bezel">
            <div className="duo-phone-screen">
              {index === 1 && (
                <>
                  <div aria-hidden="true" className="absolute top-[4.5%] left-[12%] size-[3cqw] rounded-full bg-black/15 ring-1 ring-white/5" />
                  <div aria-hidden="true" className="absolute top-[4%] right-[8%] flex items-center gap-[1.4cqw] text-[2.8cqw] font-semibold text-white/90">
                    <span>9:41</span>
                    <Wifi className="size-[3cqw]" />
                    <BatteryFull className="h-[3cqw] w-[4.5cqw]" />
                  </div>
                  <div aria-hidden="true" className="absolute bottom-[2%] left-1/2 h-[0.6%] w-[28%] -translate-x-1/2 rounded-full bg-white/70" />
                </>
              )}
              {screen}
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}

function WidgetPreview({
  name, slides, activeIndex, className, duo = false,
}: {
  name: string
  slides: readonly { src: string; position: string; caption: string }[]
  activeIndex: number
  className: string
  duo?: boolean
}) {
  return (
    <div className={`relative overflow-hidden bg-black shadow-lg ring-1 ring-white/10 ${duo ? "rounded-[5cqw]" : "rounded-[7cqw]"} ${className}`}>
      {slides.map((slide, index) => {
        const isActive = index === activeIndex
        return (
          <div
            key={slide.src}
            className={`absolute inset-0 transition-opacity duration-500 ease-in-out ${
              isActive ? "opacity-100" : "opacity-0"
            }`}
            style={{ zIndex: isActive ? 1 : 0 }}
          >
            <Image
              src={slide.src}
              alt={isActive ? `${name} Widget` : ""}
              fill
              priority={index === 0}
              loading={index === 0 ? undefined : "eager"}
              className={`object-cover ${slide.position}`}
              sizes={name === "Small" ? "94px" : "210px"}
            />
            {slide.caption && (
              <>
                <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/60 to-transparent" />
                <p className={`absolute font-sans leading-relaxed text-white [text-shadow:0_1px_4px_black] ${duo ? "inset-x-[3cqw] bottom-[3cqw] text-[2.8cqw]" : "inset-x-[4cqw] bottom-[4cqw] text-[4cqw]"} ${name === "Medium" ? "text-center" : ""}`}>
                  {slide.caption}
                </p>
              </>
            )}
          </div>
        )
      })}
    </div>
  )
}

function WidgetAppIcon({ name, duo = false }: { name: string; duo?: boolean }) {
  return (
    <div className={`flex flex-col items-center justify-center ${duo ? "gap-[1.4cqw]" : "gap-[2cqw]"}`}>
      <Image src="/images/icon-1024.png" alt="" width={40} height={40} className={`shadow-md ${duo ? "size-[12cqw] rounded-[2.8cqw]" : "size-[17cqw] rounded-[4cqw]"}`} />
      <span className={`whitespace-nowrap leading-tight text-white/90 [text-shadow:0_1px_3px_#0006] ${duo ? "text-[2.8cqw]" : "text-[4cqw]"}`}>{name}</span>
    </div>
  )
}

// What Section
function CardFeaturePreview({ preview, lang, alt }: {
  preview: "roots" | "lucky" | "share"
  lang: Lang
  alt: string
}) {
  const screenLang = lang === "en" ? "en" : "zh"
  // The store artwork shows Roots and Lucky slightly folded, and Share fully open.
  const open = preview === "share"
  const mask = open ? "/images/explore/open.svg" : "/images/explore/folded.svg"

  return (
    <div className="mx-auto mb-8 flex aspect-[32/27] w-full max-w-[352px] justify-center drop-shadow-2xl transition-transform duration-500 group-hover:-translate-y-1">
      <Image
        src={`/images/explore/${preview}-${screenLang}.webp`}
        alt={alt}
        width={open ? 984 : 1152}
        height={open ? 1272 : 972}
        className="h-full w-auto"
        style={{ maskImage: `url(${mask})`, maskSize: "100% 100%" }}
      />
    </div>
  )
}

function WhatSection({ lang }: { lang: Lang }) {
  const t = i18n[lang].what
  const images = [
    "/images/what-visual-screenshot.png",
    "/images/what-text-screenshot.png",
    "/images/what-time-screenshot.png",
  ]

  return (
    <section id="what" className="py-32 px-6 bg-[#1A1A1D] scroll-mt-16">
      <div className="max-w-6xl mx-auto">
        <motion.div
          data-reveal variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 lg:grid-cols-3 gap-12"
        >
          {t.cards.map((card, index) => (
            <motion.div key={index} data-reveal variants={fadeInUp} transition={{ duration: 0.8 }} className="group">
              {card.preview ? (
                <CardFeaturePreview preview={card.preview} lang={lang} alt={card.title} />
              ) : (
                <PhoneFrame className="mb-8 transition-transform duration-500 group-hover:-translate-y-1">
                  <Image
                    src={images[index]}
                    alt={card.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                    sizes="240px"
                  />
                </PhoneFrame>
              )}
              <h3 className="font-serif text-xl mb-4 text-[#F5F2EC]">{card.title}</h3>
              <p className="text-[rgba(245,242,236,0.6)] font-serif leading-relaxed">{card.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

// Slot Grid Section
function SlotSection({ lang }: { lang: Lang }) {
  const t = i18n[lang].slot
  const images = [
    "/images/slot-sensory-monet-low-tide.jpg",
    "/images/slot-culture-daisy-lantern.jpg",
    "/images/slot-knowledge-deep-space.jpg",
    "/images/slot-surprise-flamenco.jpg",
  ]

  return (
    <section id="slot" className="py-32 px-6 bg-[#161619] scroll-mt-16">
      <div className="max-w-5xl mx-auto">
        <motion.h2
          data-reveal variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="font-serif text-3xl md:text-4xl text-center mb-16 text-balance"
        >
          {t.title}
        </motion.h2>

        <motion.div
          data-reveal variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {t.slots.map((slot, index) => (
            <motion.div
              key={slot.label}
              data-reveal variants={fadeInUp}
              transition={{ duration: 0.8 }}
              whileHover={{ y: -4, boxShadow: "0 8px 30px rgba(129, 199, 132, 0.15)" }}
              className="relative bg-[#1A1A1D] rounded-[16px] p-6 overflow-hidden group cursor-default"
            >
              {/* Background image */}
              <div className="absolute inset-0 opacity-75 group-hover:opacity-90 transition-opacity duration-500">
                <Image src={images[index]} alt="" fill className="object-cover" sizes="(min-width: 768px) 50vw, 100vw" />
              </div>
              <div className="absolute inset-y-0 left-0 w-[82%] bg-gradient-to-r from-[rgba(12,12,14,0.82)] via-[rgba(12,12,14,0.56)] to-transparent" />

              {/* Content */}
              <div className="relative z-10">
                <span className="inline-block px-2 py-1 bg-[rgba(129,199,132,0.2)] text-[#81C784] text-xs font-sans rounded mb-4">
                  {slot.label}
                </span>
                <h3 className="font-serif text-2xl mb-1 text-[#F5F2EC]">{slot.title}</h3>
                <p className="text-[rgba(245,242,236,0.5)] text-sm font-sans mb-3">{slot.subtitle}</p>
                <p className="text-[rgba(245,242,236,0.7)] font-serif text-sm">{slot.description}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

// Mode Comparison Section
const MODE_SLIDES = [
  {
    immersive: "/images/mode-immersive-screenshot.webp",
    gallery: "/images/mode-gallery-screenshot.webp",
  },
  {
    immersive: "/images/mode-immersive-window.webp",
    gallery: "/images/mode-gallery-window.webp",
  },
  {
    immersive: "/images/mode-immersive-lotus.webp",
    gallery: "/images/mode-gallery-lotus.webp",
  },
] as const

const MODE_IMAGE_SRCS = MODE_SLIDES.flatMap((slide) => [slide.immersive, slide.gallery])

function ModePhoneFrame({
  alt,
  sources,
  activeIndex,
}: {
  alt: string
  sources: readonly string[]
  activeIndex: number
}) {
  return (
    <div className="relative w-[280px] h-[590px] bg-[#0C0C0E] rounded-[40px] p-2 shadow-2xl mb-8">
      <div className="relative w-full h-full rounded-[32px] overflow-hidden">
        {sources.map((src, index) => {
          const isActive = index === activeIndex
          return (
            <Image
              key={src}
              src={src}
              alt={isActive ? alt : ""}
              fill
              priority={index === 0}
              loading={index === 0 ? undefined : "eager"}
              className={`object-cover transition-opacity duration-500 ease-in-out ${
                isActive ? "opacity-100" : "opacity-0"
              }`}
              style={{ zIndex: isActive ? 1 : 0 }}
              sizes="280px"
            />
          )
        })}
      </div>
    </div>
  )
}

function ModeSection({ lang }: { lang: Lang }) {
  const t = i18n[lang].mode
  const [activeMode, setActiveMode] = useState(0)
  const readyRef = useRef(new Set<string>())

  useEffect(() => {
    let cancelled = false
    const markReady = (src: string) => {
      if (!cancelled) readyRef.current.add(src)
    }

    const preloaders = MODE_IMAGE_SRCS.map((src) => {
      const img = new window.Image()
      const onReady = () => {
        if (typeof img.decode === "function") {
          img.decode().then(() => markReady(src)).catch(() => markReady(src))
        } else {
          markReady(src)
        }
      }
      img.onload = onReady
      img.onerror = () => markReady(src)
      img.src = src
      if (img.complete && img.naturalWidth > 0) onReady()
      return img
    })

    return () => {
      cancelled = true
      preloaders.forEach((img) => {
        img.onload = null
        img.onerror = null
      })
    }
  }, [])

  useEffect(() => {
    const interval = window.setInterval(() => {
      setActiveMode((current) => {
        const next = (current + 1) % MODE_SLIDES.length
        const slide = MODE_SLIDES[next]
        if (readyRef.current.has(slide.immersive) && readyRef.current.has(slide.gallery)) {
          return next
        }
        return current
      })
    }, 2000)

    return () => window.clearInterval(interval)
  }, [])

  return (
    <section id="mode" className="py-32 px-6 bg-[#1A1A1D] scroll-mt-16">
      <div className="max-w-6xl mx-auto">
        <motion.h2
          data-reveal variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="font-serif text-3xl md:text-4xl text-center mb-6 text-balance whitespace-pre-line"
        >
          {t.title}
        </motion.h2>
        <motion.p
          data-reveal variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="text-[rgba(245,242,236,0.6)] text-center font-serif mb-16 max-w-xl mx-auto"
        >
          {t.subtitle}
        </motion.p>

        <motion.div
          data-reveal variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16"
        >
          {/* Immersive Mode */}
          <motion.div data-reveal variants={fadeInUp} transition={{ duration: 0.8 }} className="flex flex-col items-center">
            <ModePhoneFrame
              alt={t.immersive}
              sources={MODE_SLIDES.map((slide) => slide.immersive)}
              activeIndex={activeMode}
            />
            <h3 className="font-serif text-xl mb-2 text-[#F5F2EC]">{t.immersive}</h3>
            <p className="text-[rgba(245,242,236,0.5)] text-sm font-sans">Immersive</p>
          </motion.div>

          {/* Canvas Mode */}
          <motion.div data-reveal variants={fadeInUp} transition={{ duration: 0.8 }} className="flex flex-col items-center">
            <ModePhoneFrame
              alt={t.canvas}
              sources={MODE_SLIDES.map((slide) => slide.gallery)}
              activeIndex={activeMode}
            />
            <h3 className="font-serif text-xl mb-2 text-[#F5F2EC]">{t.canvas}</h3>
            <p className="text-[rgba(245,242,236,0.5)] text-sm font-sans">Canvas</p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

const RING_COLORS = ["#52895B", "#659A65", "#78AB71", "#8DBB81", "#A5CA94", "#BDD8A9"]
const DAYS_PER_RING = 365
const RING_GROWTH_MS = 900
const RING_SEQUENCE_MS = RING_COLORS.length * RING_GROWTH_MS
const RING_FADE_MS = 400
const RING_LOOP_MS = RING_SEQUENCE_MS + 800 + RING_FADE_MS

function AnimatedRings() {
  const svgRef = useRef<SVGSVGElement>(null)
  const isInView = useInView(svgRef, { amount: 0.25 })
  const reduceMotion = useReducedMotion()
  const [elapsed, setElapsed] = useState(0)

  useEffect(() => {
    if (!isInView || reduceMotion) return

    let frame: number
    let startedAt: number | undefined
    const tick = (now: number) => {
      startedAt ??= now
      setElapsed((now - startedAt) % RING_LOOP_MS)
      frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [isInView, reduceMotion])

  const time = reduceMotion ? RING_SEQUENCE_MS : elapsed
  const progress = Math.min(time / RING_GROWTH_MS, RING_COLORS.length)
  const day = Math.max(1, Math.floor(progress * DAYS_PER_RING))
  const opacity = Math.min(1, (RING_LOOP_MS - time) / RING_FADE_MS)

  return (
    <svg
      ref={svgRef}
      aria-hidden="true"
      className="w-64 h-64 md:w-80 md:h-80"
      viewBox="0 0 200 200"
      fill="none"
    >
      <g opacity={opacity}>
        {RING_COLORS.map((color, index) => {
          const radius = 20 + index * 14
          const ringProgress = Math.min(1, Math.max(0, progress - index))
          const trackOpacity = index === 0 ? 1 : Math.min(1, ringProgress * 8)

          return (
            <g key={color} opacity={trackOpacity}>
              <circle cx="100" cy="100" r={radius} stroke="rgba(245, 242, 236, 0.15)" />
              {ringProgress > 0 && (
                <circle
                  cx="100"
                  cy="100"
                  r={radius}
                  stroke={color}
                  pathLength={1}
                  strokeDasharray={ringProgress < 1 ? "1 1" : undefined}
                  strokeDashoffset={1 - ringProgress}
                  transform="rotate(-90 100 100)"
                />
              )}
            </g>
          )
        })}
        <text
          x="100"
          y="100"
          textAnchor="middle"
          dominantBaseline="central"
          fill="#81C784"
          fontSize={day >= 1000 ? 13 : 16}
          fontFamily="var(--font-display), serif"
          fontWeight="500"
          style={{ filter: "drop-shadow(0 0 8px rgba(129, 199, 132, 0.4))", fontVariantNumeric: "tabular-nums" }}
        >
          {day}
        </text>
      </g>
    </svg>
  )
}

function RingsSection({ lang }: { lang: Lang }) {
  const t = i18n[lang].rings

  return (
    <section id="rings" className="py-32 px-6 bg-[#161619] scroll-mt-16">
      <div className="max-w-6xl mx-auto">
        <motion.div
          data-reveal variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center"
        >
          <motion.div data-reveal variants={fadeInUp} transition={{ duration: 0.8 }} className="flex flex-col items-center justify-center">
            <AnimatedRings />
            <div className="mt-6 text-center font-serif text-base leading-8 text-[rgba(245,242,236,0.7)]">
              {t.explanation.map((line) => <p key={line}>{line}</p>)}
            </div>
          </motion.div>

          {/* Text content */}
          <motion.div data-reveal variants={fadeInUp} transition={{ duration: 0.8, delay: 0.2 }}>
            <h2 className="font-serif text-3xl md:text-4xl mb-6 text-[#F5F2EC] text-balance">{t.title}</h2>
            <p className="text-[rgba(245,242,236,0.7)] font-serif leading-relaxed mb-6">{t.description}</p>
            <p className="text-[rgba(245,242,236,0.5)] font-serif text-sm">{t.note}</p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

// Widget Section
const WIDGET_SLIDES = [
  {
    src: "/images/widget-egyptian-boat.jpg",
    mediumText: {
      zh: "纸草与河流环绕亡者",
      en: "Papyrus and water encircle the departed",
    },
    largeText: {
      zh: "古埃及墓室中的船、树和水，像一张静默的地图。",
      en: "Boats, trees, and water form a quiet map from an ancient Egyptian tomb.",
    },
    smallPosition: "object-[50%_50%]",
    mediumPosition: "object-[50%_50%]",
    largePosition: "object-[50%_50%]",
  },
  {
    src: "/images/widget-japanese-robe.jpg",
    mediumText: {
      zh: "镜中一瞬，衣袍如水",
      en: "A mirrored pause, a robe like water",
    },
    largeText: {
      zh: "蓝色织物、镜面和凝视，安静地把时间留住。",
      en: "Blue fabric, reflection, and gaze quietly hold time in place.",
    },
    smallPosition: "object-[50%_42%]",
    mediumPosition: "object-[48%_36%]",
    largePosition: "object-[50%_40%]",
  },
  {
    src: "/images/widget-crater-slopes.jpg",
    mediumText: {
      zh: "山坡重复着风的痕迹",
      en: "Slopes repeat the traces of wind",
    },
    largeText: {
      zh: "从另一颗星球望见纹理、坡面和时间的力量。",
      en: "Texture, slope, and the force of time seen from another world.",
    },
    smallPosition: "object-[45%_50%]",
    mediumPosition: "object-[44%_52%]",
    largePosition: "object-[45%_50%]",
  },
  {
    src: "/images/widget-curtain-light.jpg",
    mediumText: {
      zh: "窗帘收住一束下午",
      en: "A curtain catches the afternoon",
    },
    largeText: {
      zh: "光穿过纱帘，房间在一瞬间变得柔软。",
      en: "Light passes through lace, and the room softens for a moment.",
    },
    smallPosition: "object-[42%_50%]",
    mediumPosition: "object-[42%_52%]",
    largePosition: "object-[43%_50%]",
  },
] as const

function WidgetSection({ lang }: { lang: Lang }) {
  const t = i18n[lang].widget
  const [activeWidget, setActiveWidget] = useState(0)
  const phoneWidgets = [
    {
      name: "Small",
      className: "w-full aspect-square",
      slides: WIDGET_SLIDES.map((slide) => ({
        src: slide.src,
        position: slide.smallPosition,
        caption: "",
      })),
    },
    {
      name: "Medium",
      className: "col-span-2 w-full aspect-[329/155]",
      slides: WIDGET_SLIDES.map((slide) => ({
        src: slide.src,
        position: slide.mediumPosition,
        caption: slide.mediumText[lang === "en" ? "en" : "zh"],
      })),
    },
  ]
  // Compensate for the Duo's perspective so the Large preview reads as a square.
  const duoWidgets = [
    {
      name: "Large",
      className: "w-full aspect-[9/8]",
      slides: WIDGET_SLIDES.map((slide) => ({
        src: slide.src,
        position: slide.largePosition,
        caption: slide.largeText[lang === "en" ? "en" : "zh"],
      })),
    },
    {
      name: "Extra Large",
      className: "w-full aspect-[7/10]",
      slides: WIDGET_SLIDES.map((slide) => ({
        src: slide.src,
        position: slide.largePosition,
        caption: slide.largeText[lang === "en" ? "en" : "zh"],
      })),
    },
  ]

  useEffect(() => {
    let cancelled = false
    let interval: number | undefined

    void Promise.all(WIDGET_SLIDES.map(async (slide, index) => {
      const image = new window.Image()
      image.src = slide.src
      try {
        await image.decode()
        return index
      } catch {
        return null
      }
    })).then((results) => {
      if (cancelled) return
      const ready = results.filter((index): index is number => index !== null)
      if (ready.length === 0) return
      setActiveWidget((current) => ready.includes(current) ? current : ready[0])
      if (ready.length < 2) return
      interval = window.setInterval(() => {
        setActiveWidget((current) => ready[(ready.indexOf(current) + 1) % ready.length])
      }, 1800)
    })

    return () => {
      cancelled = true
      window.clearInterval(interval)
    }
  }, [])

  return (
    <section id="widget" className="py-32 px-6 bg-[#1A1A1D] scroll-mt-16">
      <div className="max-w-6xl mx-auto">
        <motion.h2 data-reveal variants={fadeInUp} initial="hidden" whileInView="visible" viewport={{ once: true }} transition={{ duration: 0.8 }} className="font-serif text-3xl md:text-4xl text-center mb-6 text-balance">
          {t.title}
        </motion.h2>
        <motion.p data-reveal variants={fadeInUp} initial="hidden" whileInView="visible" viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.1 }} className="text-[rgba(245,242,236,0.6)] text-center font-serif mb-16 max-w-xl mx-auto">
          {t.subtitle}
        </motion.p>
        <motion.div data-reveal variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} className="mx-auto grid max-w-[980px] grid-cols-1 items-end gap-12 lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-20">
          <motion.div data-reveal variants={fadeInUp} transition={{ duration: 0.8 }} className="min-w-0">
            <figure aria-label={t.phone} className="flex flex-col items-center gap-6">
              <PhoneFrame>
                <div className="widget-phone-wallpaper absolute inset-0 [container-type:inline-size]">
                  <div aria-hidden="true" className="absolute inset-x-[7%] top-[3.4%] flex items-center justify-between text-[4cqw] font-semibold text-white/90">
                    <span>9:41</span>
                    <div className="flex items-center gap-[1cqw]">
                      <Signal className="size-[4cqw]" />
                      <Wifi className="size-[4cqw]" />
                      <BatteryFull className="h-[4cqw] w-[6cqw]" />
                    </div>
                  </div>
                  <div aria-hidden="true" className="absolute top-[1.5%] left-1/2 h-[4.2%] w-[33%] -translate-x-1/2 rounded-full bg-black" />
                  <div className="absolute inset-x-[6%] top-[13%] grid grid-cols-2 gap-[6cqw]">
                    <WidgetPreview {...phoneWidgets[0]} activeIndex={activeWidget} />
                    <WidgetAppIcon name={t.appName} />
                    <WidgetPreview {...phoneWidgets[1]} activeIndex={activeWidget} />
                  </div>
                  <div aria-hidden="true" className="absolute bottom-[1.5%] left-1/2 h-[0.6%] w-[32%] -translate-x-1/2 rounded-full bg-white/70" />
                </div>
              </PhoneFrame>
              <figcaption className="grid w-[240px] max-w-full grid-cols-2 gap-4 text-center text-sm font-sans text-[rgba(245,242,236,0.5)]">
                {phoneWidgets.map((size) => <span key={size.name}>{size.name}</span>)}
              </figcaption>
            </figure>
          </motion.div>
          <motion.div data-reveal variants={fadeInUp} transition={{ duration: 0.8 }} className="min-w-0">
            <figure aria-label={t.duo} className="mx-auto flex w-full max-w-[660px] flex-col items-center gap-6">
              <DuoPhoneFrame screens={[
                <div key="large-app" className="absolute inset-x-[13%] top-[11%] flex flex-col gap-[7cqw]">
                  <WidgetPreview {...duoWidgets[0]} activeIndex={activeWidget} duo />
                  <WidgetAppIcon name={t.appName} duo />
                </div>,
                <div key="extra-large" className="absolute inset-x-[13%] top-1/2 -translate-y-1/2">
                  <WidgetPreview {...duoWidgets[1]} activeIndex={activeWidget} duo />
                </div>,
              ]} />
              <figcaption className="grid w-full grid-cols-2 gap-4 text-center text-sm font-sans text-[rgba(245,242,236,0.5)]">
                <span>Large</span>
                <span>Extra Large</span>
              </figcaption>
            </figure>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

// Daily Rhythm Section
function RhythmSection({ lang }: { lang: Lang }) {
  const t = i18n[lang].rhythm
  const Icons = [Sun, Coffee, Moon]

  return (
    <section id="rhythm" className="py-32 px-6 bg-[#161619] scroll-mt-16">
      <div className="max-w-4xl mx-auto">
        <motion.h2
          data-reveal variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="font-serif text-3xl md:text-4xl text-center mb-6 text-balance"
        >
          {t.title}
        </motion.h2>
        <motion.p
          data-reveal variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="text-[rgba(245,242,236,0.6)] text-center font-serif mb-20 max-w-xl mx-auto"
        >
          {t.subtitle}
        </motion.p>

        <motion.div
          data-reveal variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="relative"
        >
          {/* Timeline line */}
          <div className="absolute top-2 left-[16.66%] right-[16.66%] h-px bg-[rgba(245,242,236,0.1)]" />

          <div className="grid grid-cols-3 relative">
            {t.slots.map((slot, index) => {
              const Icon = Icons[index]
              return (
                <motion.div
                  key={index}
                  data-reveal variants={fadeInUp}
                  transition={{ duration: 0.8, delay: index * 0.1 }}
                  className="flex flex-col items-center"
                >
                  {/* Dot */}
                  <div className="w-4 h-4 rounded-full bg-[#81C784] mb-12 shadow-[0_0_12px_rgba(129,199,132,0.5)]" />

                  {/* Icon */}
                  <Icon className="w-7 h-7 text-[#81C784] mb-6" strokeWidth={1.5} />

                  {/* English label */}
                  <span className="text-[rgba(245,242,236,0.4)] font-sans text-xs tracking-[0.2em] mb-3">
                    {slot.en}
                  </span>

                  {/* Chinese / primary label */}
                  <span className="text-[#F5F2EC] font-serif text-2xl">{slot.zh}</span>
                </motion.div>
              )
            })}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

// Footer Section (two parts: content footer + compliance bar)
function Footer({ lang }: { lang: Lang }) {
  const t = i18n[lang]
  const f = t.footer
  const brandName = brand[lang]
  const { brandTagline, connectLabel, companyName, legalLabel } = f

  return (
    <footer className="bg-[#161619] border-t border-[rgba(245,242,236,0.1)]">
      {/* Content footer */}
      <div className="max-w-6xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-12">
        {/* Brand */}
        <div className="md:col-span-1">
          <div className="flex items-center gap-3 mb-4">
            <Image
              src="/images/icon-1024.png"
              alt=""
              width={32}
              height={32}
              className="w-8 h-8 rounded-lg"
            />
            <span className="font-sans text-lg font-medium text-[#F5F2EC]">{brandName}</span>
          </div>
          <p className="text-[rgba(245,242,236,0.5)] font-sans text-sm leading-relaxed max-w-xs">
            {brandTagline}
          </p>
        </div>

        {/* Connect */}
        <div>
          <h4 className="text-[rgba(245,242,236,0.4)] font-sans text-xs tracking-[0.18em] uppercase mb-4">
            {connectLabel}
          </h4>
          <div className="flex flex-col items-start gap-3">
            <a
              href="mailto:hello@arborm.com"
              className="inline-flex items-center gap-2 text-[rgba(245,242,236,0.65)] font-sans text-sm hover:text-[#81C784] transition-colors"
            >
              <Mail
                aria-hidden="true"
                className="w-4 h-4 shrink-0 text-[#81C784]"
                strokeWidth={1.5}
              />
              hello@arborm.com
            </a>
            <a
              href="https://www.arborm.co"
              className="text-[rgba(245,242,236,0.65)] font-sans text-sm hover:text-[#81C784] transition-colors"
            >
              {companyName}
            </a>
          </div>
        </div>

        {/* Legal */}
        <div>
          <h4 className="text-[rgba(245,242,236,0.4)] font-sans text-xs tracking-[0.18em] uppercase mb-4">
            {legalLabel}
          </h4>
          <ul className="flex flex-col gap-3">
            <li>
              <Link
                href={pageHref("/pricing", lang)}
                className="text-[rgba(245,242,236,0.65)] font-sans text-sm hover:text-[#81C784] transition-colors"
              >
                {f.membership}
              </Link>
            </li>
            <li>
              <Link
                href={pageHref("/privacy", lang)}
                className="text-[rgba(245,242,236,0.65)] font-sans text-sm hover:text-[#81C784] transition-colors"
              >
                {f.privacy}
              </Link>
            </li>
            <li>
              <Link
                href={pageHref("/terms", lang)}
                className="text-[rgba(245,242,236,0.65)] font-sans text-sm hover:text-[#81C784] transition-colors"
              >
                {f.terms}
              </Link>
            </li>
            <li>
              <Link
                href={pageHref("/refund", lang)}
                className="text-[rgba(245,242,236,0.65)] font-sans text-sm hover:text-[#81C784] transition-colors"
              >
                {f.refund}
              </Link>
            </li>
          </ul>
        </div>
      </div>

      {/* Compliance bar — China-mandated info */}
      <div className="border-t border-[rgba(245,242,236,0.08)] bg-[#0C0C0E]">
        <div className="max-w-6xl mx-auto px-6 py-6 flex flex-col md:flex-row items-center justify-between gap-3 text-[rgba(245,242,236,0.45)] font-sans text-xs">
          <div className="text-center md:text-left">
            {f.copyright.replace("{year}", new Date().getFullYear().toString())}
          </div>
        </div>
      </div>
    </footer>
  )
}

export default function HomeContent({ lang, children }: { lang: Lang; children: ReactNode }) {
  return (
    <main lang={lang} className="min-h-screen bg-[#161619]">
      <Header lang={lang} />
      <HeroSection lang={lang} />
      <WhatSection lang={lang} />
      <SlotSection lang={lang} />
      <ModeSection lang={lang} />
      <RingsSection lang={lang} />
      <WidgetSection lang={lang} />
      <RhythmSection lang={lang} />
      {children}
      <Footer lang={lang} />
    </main>
  )
}
