import { useLayoutEffect, useRef, useState } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import {
  ArrowUpRight,
  Camera,
  Check,
  ChevronDown,
  Download,
  Fingerprint,
  Globe,
  Lightbulb,
  MapPin,
  MessageCircle,
  MessagesSquare,
  PenTool,
  ShieldCheck,
  Sparkles,
  Star,
  Target,
} from "lucide-react"
import {
  BROCHURE_URL,
  CASES,
  FAQS,
  PROCESS,
  SERVICES,
  STATS,
  TESTIMONIALS,
  UI,
  VALUES,
  waLink,
  type Lang,
  type Service,
} from "../data/content"
import { AVATARS, CLIENT_LOGOS } from "../data/images"
import {
  IMG_ADS,
  IMG_BRANDING,
  IMG_GRAPHIC,
  IMG_MAESTROS,
  IMG_MULTIMEDIA,
  IMG_ROSEWATER,
  IMG_SOCIAL,
  IMG_STUDIO,
  IMG_WHY_LIGHT,
  IMG_WEBSITE,
} from "../assets/generated"
import "./v5.css"

gsap.registerPlugin(ScrollTrigger)

type T = (v: Record<Lang, string>) => string

const SERVICE_IMG: Record<string, string> = {
  "branding-rebranding": IMG_BRANDING,
  "graphic-design": IMG_GRAPHIC,
  "multimedia-content-creation": IMG_MULTIMEDIA,
  "website-development-seo": IMG_WEBSITE,
  "social-media-marketing": IMG_SOCIAL,
  "paid-advertising-services": IMG_ADS,
}

const INDUSTRIES: [string, string][] = [
  ["Restaurants & Cafes", "مطاعم ومقاهي"],
  ["Clinics & Beauty", "عيادات وتجميل"],
  ["Real Estate", "عقارات"],
  ["Education", "تعليم"],
  ["Sports & Fitness", "رياضة ولياقة"],
  ["Events & Venues", "فعاليات وأماكن"],
]

/** Whole-word mask reveal. Never splits characters, so Arabic joining is safe. */
function MaskedWords({ text, gradFrom }: { text: string; gradFrom?: number }) {
  const words = text.split(" ")
  return (
    <>
      {words.map((w, i) => (
        <span key={i} className="v5-mask me-[0.22em] last:me-0">
          <span
            data-v5-word
            className={`v5-word ${gradFrom !== undefined && i >= gradFrom ? "v5-grad" : ""}`}
          >
            {w}
          </span>
        </span>
      ))}
    </>
  )
}


const SERVICE_ICONS: Record<Service["icon"], typeof Fingerprint> = {
  branding: Fingerprint,
  design: PenTool,
  media: Camera,
  web: Globe,
  social: MessagesSquare,
  ads: Target,
}

/** Ported exactly from V1 WhyChooseUs in App.tsx: same 7 points, icons, center image, layout, EN+AR text. */
function WhyChooseUs({ lang }: { lang: Lang }) {
  const points: { icon: typeof Target; title: Record<Lang, string>; sub: Record<Lang, string> }[] = [
    { icon: MessagesSquare, title: { en: "One-stop shop", ar: "كل شيء في مكان واحد" }, sub: { en: "for all your digital marketing solutions", ar: "لكل حلول التسويق الرقمي" } },
    { icon: Target, title: { en: "Prioritizing business needs", ar: "أولوية لاحتياجات عملك" }, sub: { en: "and meeting deadlines", ar: "واحترام المواعيد" } },
    { icon: MapPin, title: { en: "Operations based in Abu Dhabi", ar: "عملياتنا من أبوظبي" }, sub: { en: "serving the UAE and beyond", ar: "نخدم الإمارات وخارجها" } },
    { icon: Lightbulb, title: { en: "Creativity and precision", ar: "إبداع ودقة" }, sub: { en: "a hallmark of our work", ar: "علامة مميزة لعملنا" } },
    { icon: Globe, title: { en: "Multiplying returning clients", ar: "عملاء يعودون ويتزايدون" }, sub: { en: "all around the globe", ar: "من كل أنحاء العالم" } },
    { icon: Sparkles, title: { en: "Always updated", ar: "دائماً محدّثون" }, sub: { en: "with the latest trends and best software", ar: "بأحدث الاتجاهات وأفضل الأدوات" } },
    { icon: ShieldCheck, title: { en: "Quality assured", ar: "جودة مضمونة" }, sub: { en: "services across all domains", ar: "خدمات في كل المجالات" } },
  ]
  const side = (list: typeof points, align: "start" | "end") => (
    <ul className="flex flex-col justify-center gap-7">
      {list.map((pt) => {
        const Icon = pt.icon
        return (
          <li key={pt.title.en} data-v5-reveal className={`why-point flex items-start gap-4 ${align === "end" ? "lg:flex-row-reverse lg:text-end" : ""}`}>
            <span className="why-icon grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-brand/15 text-accent shadow-[0_0_24px_var(--glow)]">
              <Icon className="h-6 w-6" aria-hidden />
            </span>
            <span>
              <span className="block font-display text-lg font-extrabold uppercase tracking-tight text-accent">{pt.title[lang]}</span>
              <span className="mt-0.5 block text-muted-foreground">{pt.sub[lang]}</span>
            </span>
          </li>
        )
      })}
    </ul>
  )
  return (
    <section className="relative mx-auto w-full max-w-6xl px-5 py-14 sm:py-20">
      <span aria-hidden data-v5-num className="v5-num">03</span>
      <div data-v5-reveal className="relative mx-auto max-w-2xl text-center">
        <h2 className="font-display text-2xl font-extrabold tracking-tight sm:text-3xl lg:text-4xl lg:text-5xl">{lang === "ar" ? "لماذا تختارنا؟" : "Why choose us?"}</h2>
        <p className="mt-5 text-lg text-muted-foreground">
          {lang === "ar"
            ? "لدينا سجل يفوق 85% من العملاء العائدين. نقاط تميزنا تضعنا في المقدمة في سوق دائم النمو."
            : "We have a track record of over 85% returning clients. Our unique selling points set us apart in this ever-growing market."}
        </p>
      </div>
      <div className="mt-14 grid items-center gap-10 lg:grid-cols-[1fr_auto_1fr]">
        {side(points.slice(0, 3), "end")}
        <div data-v5-reveal className="relative mx-auto w-full max-w-sm">
          <img
            src={IMG_WHY_LIGHT}
            alt={lang === "ar" ? "إبداع بألوان الهوية" : "Creative mind in brand violet"}
            loading="lazy"
            className="relative w-full object-contain"
          />
        </div>
        {side(points.slice(3), "start")}
      </div>
    </section>
  )
}

function SectionHead({ title, sub, num }: { title: string; sub?: string; num: string }) {
  return (
    <div data-v5-reveal className="relative mb-10 max-w-2xl sm:mb-14">
      <span aria-hidden data-v5-num className="v5-num">{num}</span>
      <h2 className="relative font-display text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
        {title}
      </h2>
      {sub ? <p className="relative mt-4 text-lg text-muted-foreground">{sub}</p> : null}
    </div>
  )
}

export default function HomeV5({ lang, t }: { lang: Lang; t: T }) {
  const root = useRef<HTMLDivElement>(null)
  const ar = lang === "ar"
  const [openFaq, setOpenFaq] = useState<number | null>(null)
  const faqPanels = useRef<(HTMLDivElement | null)[]>([])

  /** Smooth height accordion (GSAP height:auto). Reduced motion = instant. */
  const toggleFaq = (i: number) => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const closePanel = (panel: HTMLDivElement | null) => {
      if (!panel) return
      gsap.killTweensOf(panel)
      if (reduce) {
        panel.style.display = "none"
        panel.style.height = ""
        return
      }
      gsap.to(panel, {
        height: 0,
        duration: 0.4,
        ease: "power3.inOut",
        onComplete: () => {
          panel.style.display = "none"
          panel.style.height = ""
        },
      })
    }
    if (openFaq === i) {
      closePanel(faqPanels.current[i])
      setOpenFaq(null)
      return
    }
    if (openFaq !== null) closePanel(faqPanels.current[openFaq])
    const panel = faqPanels.current[i]
    if (panel) {
      gsap.killTweensOf(panel)
      panel.style.display = "block"
      if (reduce) {
        panel.style.height = ""
      } else {
        gsap.fromTo(
          panel,
          { height: 0 },
          {
            height: "auto",
            duration: 0.45,
            ease: "power3.inOut",
            onComplete: () => {
              panel.style.height = ""
            },
          },
        )
      }
    }
    setOpenFaq(i)
  }

  useLayoutEffect(() => {
    const el = root.current
    if (!el) return
    // Fresh language render: FAQ panels start closed in markup.
    setOpenFaq(null)
    faqPanels.current.forEach((panel) => {
      if (panel) {
        gsap.killTweensOf(panel)
        panel.style.display = "none"
        panel.style.height = ""
      }
    })

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia()
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        /* ---------- Hero entrance (words whole, Arabic-safe) ---------- */
        const tl = gsap.timeline({ defaults: { ease: "power3.out" } })
        tl.from("[data-v5-badge]", { y: 16, duration: 0.5, clearProps: "transform" })
          .from("[data-v5-word]", { yPercent: 115, duration: 0.85, stagger: 0.07 }, "-=0.25")
          .from("[data-v5-hero-sub]", { y: 24, duration: 0.6, clearProps: "transform" }, "-=0.45")
          .from("[data-v5-hero-cta] > *", { y: 20, duration: 0.5, stagger: 0.09, clearProps: "transform" }, "-=0.35")

        /* ---------- Pinned hero scrub: ~60vh extra, then release ----------
           pinSpacing:true keeps flow (no overlap, no trap); end is modest.
           Inner content scales/fades, headline words stagger up out of
           their masks, background zooms slightly. Fully reversible. */
        gsap
          .timeline({
            defaults: { ease: "none" },
            scrollTrigger: {
              trigger: "[data-v5-hero]",
              start: "top top",
              end: "+=60%",
              pin: true,
              pinSpacing: true,
              anticipatePin: 1,
              scrub: 0.4,
              invalidateOnRefresh: true,
              onUpdate: (self) => {
                // Scrub takes over the headline words from the entrance.
                if (self.progress > 0.001 && tl.isActive()) tl.progress(1)
              },
            },
          })
          .fromTo(
            "[data-v5-word]",
            { yPercent: 0 },
            { yPercent: -118, stagger: 0.06, immediateRender: false },
            0,
          )
          .fromTo(
            "[data-v5-hero-inner]",
            { scale: 1, opacity: 1, y: 0 },
            { scale: 0.94, opacity: 0.15, y: -48, immediateRender: false },
            0,
          )
          .fromTo(
            "[data-v5-hero-bg]",
            { scale: 1, opacity: 1 },
            { scale: 1.1, opacity: 0.55, immediateRender: false },
            0,
          )

        /* ---------- Reveal safety pattern ----------
           Every reveal: immediateRender:false (element stays in its natural
           visible state until its trigger fires), once:true, start top 95%.
           onComplete clears inline clip/opacity/transform so hover CSS and
           layout are never left overridden. */
        const clear = (node: HTMLElement) =>
          gsap.set(node, { clearProps: "clipPath,opacity,transform" })

        // Staggered clip-path reveals for cards (inset from bottom).
        gsap.utils.toArray<HTMLElement>("[data-v5-clip]").forEach((node, i) => {
          gsap.fromTo(
            node,
            { y: 44, opacity: 0, clipPath: "inset(100% 0% 0% 0% round 1.75rem)" },
            {
              y: 0,
              opacity: 1,
              clipPath: "inset(0% 0% 0% 0% round 1.75rem)",
              duration: 0.85,
              delay: (i % 3) * 0.08,
              ease: "power3.out",
              immediateRender: false,
              scrollTrigger: { trigger: node, start: "top 95%", once: true },
              onComplete: () => clear(node),
            },
          )
        })

        // Plain fade-up reveals (heads, points, values, steps, FAQ rows).
        gsap.utils
          .toArray<HTMLElement>("[data-v5-reveal], [data-v5-step]")
          .forEach((node, i) => {
            gsap.fromTo(
              node,
              { y: 32, opacity: 0 },
              {
                y: 0,
                opacity: 1,
                duration: 0.7,
                delay: (i % 4) * 0.05,
                ease: "power3.out",
                immediateRender: false,
                scrollTrigger: { trigger: node, start: "top 95%", once: true },
                onComplete: () => clear(node),
              },
            )
          })

        // Industries pills: stagger pop.
        gsap.utils.toArray<HTMLElement>("[data-v5-pill]").forEach((node, i) => {
          gsap.fromTo(
            node,
            { scale: 0.6, y: 18, opacity: 0 },
            {
              scale: 1,
              y: 0,
              opacity: 1,
              duration: 0.55,
              delay: i * 0.07,
              ease: "back.out(1.9)",
              immediateRender: false,
              scrollTrigger: { trigger: node, start: "top 95%", once: true },
              onComplete: () => clear(node),
            },
          )
        })

        /* ---------- Big section numbers: scrub parallax ---------- */
        gsap.utils.toArray<HTMLElement>("[data-v5-num]").forEach((node) => {
          gsap.fromTo(
            node,
            { y: 36 },
            {
              y: -36,
              ease: "none",
              immediateRender: false,
              scrollTrigger: {
                trigger: node.parentElement ?? node,
                start: "top bottom",
                end: "bottom top",
                scrub: 0.4,
              },
            },
          )
        })

        /* ---------- Stats counters: scrubbed to scroll ---------- */
        gsap.utils.toArray<HTMLElement>("[data-v5-count]").forEach((node) => {
          const end = Number(node.dataset.v5Count || 0)
          const obj = { v: 0 }
          node.textContent = "0"
          gsap.to(obj, {
            v: end,
            ease: "none",
            scrollTrigger: {
              trigger: "[data-v5-stats]",
              start: "top 92%",
              end: "top 40%",
              scrub: 0.4,
            },
            onUpdate: () => {
              node.textContent = String(Math.round(obj.v))
            },
          })
        })

        /* ---------- Process progression line ---------- */
        gsap.fromTo(
          "[data-v5-progress]",
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: "none",
            immediateRender: false,
            scrollTrigger: {
              trigger: "[data-v5-process]",
              start: "top 75%",
              end: "bottom 55%",
              scrub: 0.4,
            },
          },
        )
      })
    }, el)

    /* Reveal safety net: refresh after mount + window load (fonts/images
       settling, jump-scroll, restored scroll position), then at 1200ms
       force-clear clip/opacity/transform on any reveal element already
       in or above the viewport so nothing can stay invisible. Elements
       still below the fold keep their pending reveal. */
    const refresh = () => ScrollTrigger.refresh()
    const raf = requestAnimationFrame(refresh)
    window.addEventListener("load", refresh)
    if (document.fonts?.ready) document.fonts.ready.then(refresh).catch(() => {})
    const safety = window.setTimeout(() => {
      el.querySelectorAll<HTMLElement>(
        "[data-v5-reveal], [data-v5-clip], [data-v5-pill], [data-v5-step]",
      ).forEach((node) => {
        if (node.getBoundingClientRect().top < window.innerHeight) {
          gsap.killTweensOf(node)
          gsap.set(node, { clearProps: "clipPath,opacity,transform" })
        }
      })
    }, 1200)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener("load", refresh)
      window.clearTimeout(safety)
      ctx.revert() // kills pin, ScrollTriggers, matchMedia, inline styles
    }
  }, [lang])

  return (
    <div ref={root}>
      {/* ================= HERO ================= */}
      <section
        data-v5-hero
        className="relative flex min-h-[92svh] items-center overflow-hidden px-5 pb-10 pt-24 text-white sm:pt-28"
      >
        <div aria-hidden data-v5-hero-bg className="absolute inset-0">
          {[IMG_STUDIO, IMG_SOCIAL, IMG_BRANDING, IMG_WEBSITE, IMG_ADS].map((src, i) => (
            <img
              key={src}
              src={src}
              alt=""
              width={1920}
              height={1200}
              fetchPriority={i === 0 ? "high" : undefined}
              loading={i === 0 ? undefined : "lazy"}
              decoding="async"
              className="v5-slide absolute inset-0 h-full w-full object-cover"
              style={{ animationDelay: `${i * 5}s` }}
            />
          ))}
          <div className="absolute inset-0 bg-gradient-to-b from-[#0d051f]/90 via-[#1c0a42]/82 to-[#0d051f]/94" />
          <div className="v5-pixels absolute inset-0 opacity-25" />
        </div>

        <div data-v5-hero-inner className="relative mx-auto w-full max-w-6xl">
          <div>
            <p
              data-v5-badge
              className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-4 py-1.5 text-sm font-medium text-white"
            >
              <span aria-hidden className="h-2 w-2 animate-pulse bg-brand" />
              {t(UI.heroBadge)}
            </p>
            <h1
              className="mt-5 font-display text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl"
              aria-label={t(UI.heroTitle)}
            >
              <span aria-hidden>
                <MaskedWords
                  text={t(UI.heroTitle)}
                  gradFrom={undefined}
                />
              </span>
            </h1>
            <p
              data-v5-hero-sub
              className="mt-4 max-w-2xl text-lg text-white/85"
            >
              {t(UI.heroSub)}
            </p>
            <div data-v5-hero-cta className="mt-6 flex flex-wrap items-center gap-3">
              <span>
                <a
                  href={waLink(t(UI.waHero))}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-12 items-center gap-2 rounded-full bg-brand px-7 font-semibold text-white shadow-lg shadow-[var(--glow)] transition hover:brightness-110"
                >
                  <MessageCircle className="h-5 w-5" aria-hidden />
                  {t(UI.heroCta)}
                </a>
              </span>
              <a
                href="#/services"
                className="inline-flex min-h-12 items-center gap-2 rounded-full border border-white/40 bg-white/10 px-7 font-semibold text-white transition hover:border-white"
              >
                {t(UI.heroCta2)}
                <ArrowUpRight className="flip h-4 w-4 text-accent" aria-hidden />
              </a>
              <a
                href={BROCHURE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center gap-2 rounded-full border border-white/40 bg-white/10 px-7 font-semibold text-white transition hover:border-white"
              >
                <Download className="h-4 w-4" aria-hidden />
                {t(UI.brochure)}
              </a>
            </div>
          </div>

        </div>
      </section>

      {/* Services marquee */}
      <div className="v5-mq border-y border-border py-5" dir="ltr" aria-hidden="true">
        <div className="v5-mq-track">
          {[0, 1].map((half) => (
            <div key={half} className="flex items-center">
              {SERVICES.map((s) => (
                <span
                  key={`${half}-${s.slug}`}
                  className="flex items-center gap-6 pe-6 font-display text-lg font-semibold text-muted-foreground"
                >
                  {t(s.title)}
                  <span className="h-2 w-2 shrink-0 bg-brand" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* ================= STATS ================= */}
      <section data-v5-stats className="v5-stats">
        <dl data-v5-group className="mx-auto grid w-full max-w-6xl grid-cols-2 gap-x-4 gap-y-10 px-5 py-10 sm:py-14 lg:grid-cols-4">
          {STATS.map((s) => (
            <div key={s.label.en} data-v5-reveal className="text-center">
              <dd className="whitespace-nowrap font-display text-4xl font-extrabold text-[#6d28d9] sm:text-5xl">
                <span data-v5-count={s.value}>{s.value}</span>
                {s.suffix}
              </dd>
              <dt className="mt-2 font-medium text-[#4c3a75]">{t(s.label)}</dt>
            </div>
          ))}
        </dl>
      </section>

      {/* ================= SERVICES ================= */}
      <section className="mx-auto w-full max-w-6xl px-5 py-14 sm:py-20">
        <SectionHead num="01" title={t(UI.servicesTitle)} sub={t(UI.servicesSub)} />
        <div data-v5-group className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s, i) => {
            const Icon = SERVICE_ICONS[s.icon]
            return (
            <a
              key={s.slug}
              href={`#/services/${s.slug}`}
              data-v5-clip
              className="v5-card group flex flex-col overflow-hidden rounded-[1.75rem] border border-border bg-surface"
            >
              <div className="relative overflow-hidden">
                <img
                  src={SERVICE_IMG[s.slug]}
                  alt={t(s.title)}
                  width={1280}
                  height={800}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[16/10] w-full object-cover"
                />
                <span className="absolute start-4 top-4 rounded-full bg-background/85 px-3 py-1 font-display text-sm font-extrabold text-accent">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-6">
                <span className="grid h-11 w-11 place-items-center rounded-2xl bg-brand/15 text-accent shadow-[0_0_24px_var(--glow)]">
                  <Icon className="h-5 w-5" aria-hidden />
                </span>
                <h3 className="mt-4 font-display text-xl font-bold">{t(s.title)}</h3>
                <p className="mt-1 font-medium text-accent">{t(s.headline)}</p>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {t(s.desc)}
                </p>
                <span className="mt-auto inline-flex min-h-11 items-center gap-1.5 pt-4 text-sm font-semibold text-accent transition group-hover:brightness-125">
                  {ar ? "اكتشف الخدمة" : "Explore service"}
                  <ArrowUpRight className="flip h-4 w-4" aria-hidden />
                </span>
              </div>
            </a>
            )
          })}
        </div>
      </section>

      {/* ================= ABOUT / VALUES ================= */}
      <section className="relative mx-auto w-full max-w-6xl px-5 py-14 sm:py-20">
        <span aria-hidden data-v5-num className="v5-num">02</span>
        <div className="relative grid items-center gap-12 lg:grid-cols-2">
          <div data-v5-reveal>
            <img
              src="/marketinginpixels/images/venn.webp"
              alt=""
              width={1248}
              height={1029}
              loading="lazy"
              decoding="async"
              className="mx-auto aspect-[1248/1029] w-full max-w-md object-contain dark:hidden"
            />
            <img
              src="/marketinginpixels/images/venn-dark.webp"
              alt=""
              width={1248}
              height={1029}
              loading="lazy"
              decoding="async"
              className="mx-auto hidden aspect-[1248/1029] w-full max-w-md object-contain dark:block"
            />
          </div>
          <div>
            <div data-v5-reveal>
              <h2 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
                {t(UI.aboutTitle)}
              </h2>
              <p className="mt-4 text-lg text-muted-foreground">{t(UI.aboutSub)}</p>
            </div>
            <ul data-v5-group className="mt-8 grid gap-5 sm:grid-cols-2">
              {VALUES.map((v) => (
                <li key={v.title.en} data-v5-reveal className="flex items-start gap-3">
                  <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-brand/15 text-accent">
                    <Check className="h-3.5 w-3.5" aria-hidden />
                  </span>
                  <span>
                    <strong className="font-display">{t(v.title)}.</strong>{" "}
                    <span className="text-muted-foreground">{t(v.desc)}</span>
                  </span>
                </li>
              ))}
            </ul>
            <a
              data-v5-reveal
              href="#/about"
              className="mt-8 inline-flex min-h-12 items-center gap-2 rounded-full border border-border bg-surface px-6 font-semibold transition hover:border-brand"
            >
              {ar ? "تعرف علينا أكثر" : "More about us"}
              <ArrowUpRight className="flip h-4 w-4 text-accent" aria-hidden />
            </a>
          </div>
        </div>
      </section>

      <WhyChooseUs lang={lang} />

      {/* ================= PORTFOLIO TEASER ================= */}
      <section className="mx-auto w-full max-w-6xl px-5 py-14 sm:py-20">
        <SectionHead num="04" title={t(UI.workTitle)} />
        <div data-v5-group className="grid gap-5 md:grid-cols-2">
          {CASES.map((c, i) => (
            <article
              key={c.client}
              data-v5-clip
              className="v5-card group overflow-hidden rounded-[1.75rem] border border-border bg-surface"
            >
              <div className="overflow-hidden">
                <img
                  src={i === 0 ? IMG_MAESTROS : IMG_ROSEWATER}
                  alt={c.client}
                  width={1280}
                  height={720}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[16/9] w-full scale-[1.12] object-cover"
                />
              </div>
              <div className="p-7">
                <p className="text-sm font-semibold uppercase tracking-wide text-accent">
                  {t(c.tag)}
                </p>
                <p className="mt-3 font-display text-5xl font-extrabold tracking-tight sm:text-6xl">
                  {c.metric}
                  <span className="ms-3 align-middle font-display text-xl font-semibold text-muted-foreground">
                    {t(c.result)}
                  </span>
                </p>
                <p className="mt-3 font-medium">{c.client}</p>
              </div>
            </article>
          ))}
        </div>
        <a
          data-v5-reveal
          href="#/portfolio"
          className="mt-8 inline-flex min-h-12 items-center gap-2 rounded-full bg-brand px-7 font-semibold text-white shadow-lg shadow-[var(--glow)] transition hover:brightness-110"
        >
          {ar ? "شاهد أعمالنا" : "See our work"}
          <ArrowUpRight className="flip h-4 w-4" aria-hidden />
        </a>
      </section>

      {/* ================= CLIENTELE (same as V1 home) ================= */}
      <section className="relative mx-auto w-full max-w-6xl px-5 py-14 sm:py-20">
        <span aria-hidden data-v5-num className="v5-num">05</span>
        <p data-v5-reveal className="relative mb-8 text-center text-sm font-semibold uppercase tracking-wide text-muted-foreground">
          {t(UI.clienteleTitle)}
        </p>
        <ul data-v5-group className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {CLIENT_LOGOS.map((logo) => (
            <li key={logo.name} data-v5-clip className="v5-card flex flex-col items-center justify-center gap-2 rounded-3xl border border-border bg-white px-4 py-5">
              <img src={logo.src} alt={`${logo.name} logo`} loading="lazy" decoding="async" className="h-14 w-full object-contain" />
              <span className="text-center text-xs font-medium text-[#5b5470]">{logo.name}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* ================= TESTIMONIALS (same as V1 home) ================= */}
      <section className="mx-auto w-full max-w-6xl px-5 py-14 sm:py-20" aria-label={t(UI.testimonialsTitle)}>
        <SectionHead num="06" title={t(UI.testimonialsTitle)} />
        <div className="v5-mq" dir="ltr">
          <div className="v5-mq-track v5-tm-track">
            {[0, 1].map((half) => (
              <div key={half} className="flex gap-5 pe-5" aria-hidden={half === 1}>
                {TESTIMONIALS.map((tm) => (
                  <figure key={`${half}-${tm.name}`} className="flex w-[85vw] max-w-md shrink-0 flex-col rounded-[1.75rem] border border-border bg-surface p-7" dir={ar ? "rtl" : "ltr"}>
                    <span role="img" className="flex gap-1 text-accent" aria-label="5 stars">
                      {[0, 1, 2, 3, 4].map((i) => (
                        <Star key={i} className="h-4 w-4 fill-current" aria-hidden />
                      ))}
                    </span>
                    <blockquote className="mt-4 flex-1 leading-relaxed">“{t(tm.quote)}”</blockquote>
                    <figcaption className="mt-5 flex items-center gap-3">
                      {AVATARS[tm.name] ? (
                        <img src={AVATARS[tm.name]} alt="" loading="lazy" decoding="async" className="h-11 w-11 rounded-2xl object-cover" />
                      ) : (
                        <span aria-hidden className="grid h-11 w-11 place-items-center rounded-2xl bg-brand/15 font-display font-bold text-accent">
                          {tm.name.replace("Ms. ", "").charAt(0)}
                        </span>
                      )}
                      <span>
                        <span className="block font-display font-bold">{tm.name}</span>
                        <span className="text-sm text-muted-foreground">{tm.role}</span>
                      </span>
                    </figcaption>
                  </figure>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= PROCESS ================= */}
      <section data-v5-process className="mx-auto w-full max-w-6xl px-5 py-14 sm:py-20">
        <SectionHead num="07" title={t(UI.processTitle)} />
        <div aria-hidden className="relative mb-10 h-1 rounded-full bg-border">
          <div
            data-v5-progress
            className="v5-progress absolute inset-0 rounded-full bg-brand"
          />
        </div>
        <ol className="grid gap-8 sm:grid-cols-2 lg:grid-cols-5 lg:gap-5">
          {PROCESS.map((step, i) => (
            <li key={step.title.en} data-v5-step>
              <span
                aria-hidden
                className="grid h-11 w-11 place-items-center bg-brand font-display text-lg font-extrabold text-white shadow-[0_0_20px_var(--glow)]"
              >
                {i + 1}
              </span>
              <h3 className="mt-4 font-display text-lg font-bold">{t(step.title)}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {t(step.desc)}
              </p>
            </li>
          ))}
        </ol>
      </section>

      {/* ================= INDUSTRIES ================= */}
      <section className="mx-auto w-full max-w-6xl px-5 py-14 sm:py-20">
        <SectionHead
          num="08"
          title={
            ar
              ? "قطاعات نعرف كيف نخاطب جمهورها."
              : "Sectors whose audiences we know how to reach."
          }
          sub={
            ar
              ? "محتوى وإعلانات مبنية على طريقة شراء كل قطاع، لا قالب واحد للجميع."
              : "Content and ads built around how each sector buys, not one template for everyone."
          }
        />
        <div className="flex flex-wrap gap-3">
          {INDUSTRIES.map(([en, arName]) => (
            <a
              key={en}
              href="#/portfolio"
              data-v5-pill
              className="v5-pill group inline-flex min-h-14 items-center gap-3 rounded-full border border-border bg-surface px-6 py-3 font-display text-base font-bold sm:text-lg"
            >
              {ar ? arName : en}
              <ArrowUpRight
                className="flip h-4 w-4 shrink-0 text-accent transition group-hover:text-white"
                aria-hidden
              />
            </a>
          ))}
        </div>
      </section>

      {/* ================= FAQ ================= */}
      <section className="mx-auto w-full max-w-6xl px-5 py-14 sm:py-20">
        <SectionHead num="09" title={t(UI.faqTitle)} />
        <div className="mx-auto max-w-3xl space-y-3">
          {FAQS.map((f, i) => {
            const open = openFaq === i
            return (
              <div
                key={f.q.en}
                data-v5-reveal
                className="rounded-3xl border border-border bg-surface px-6 py-2"
              >
                <h3>
                  <button
                    type="button"
                    aria-expanded={open}
                    aria-controls={`faq-v5-panel-${i}`}
                    onClick={() => toggleFaq(i)}
                    className="flex min-h-12 w-full cursor-pointer items-center justify-between gap-4 py-3 text-start font-display font-semibold"
                  >
                    {t(f.q)}
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-accent transition-transform duration-300 ${open ? "rotate-180" : ""}`}
                      aria-hidden
                    />
                  </button>
                </h3>
                <div
                  id={`faq-v5-panel-${i}`}
                  ref={(node) => {
                    faqPanels.current[i] = node
                  }}
                  className="overflow-hidden"
                  style={{ display: "none" }}
                >
                  <p className="pb-5 text-sm leading-relaxed text-muted-foreground">
                    {t(f.a)}{" "}
                    {f.q.en.includes("brochure") ? (
                      <a
                        href={BROCHURE_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold text-accent underline underline-offset-2 hover:brightness-125"
                      >
                        {t(UI.brochure)}
                      </a>
                    ) : null}
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      </section>

      {/* ================= CONTACT CTA ================= */}
      <section className="mx-auto w-full max-w-6xl px-5 py-14 sm:py-20">
        <div
          data-v5-clip
          className="relative overflow-hidden rounded-[2rem] border border-border bg-surface px-6 py-14 text-center sm:px-12"
        >
          <span aria-hidden data-v5-num className="v5-num v5-num-cta">10</span>
          <div aria-hidden className="v5-pixels absolute inset-0 opacity-25" />
          <div aria-hidden className="v5-fade absolute inset-0" />
          <div className="relative">
            <h2 className="mx-auto max-w-2xl font-display text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
              {t(UI.contactTitle)}
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-lg text-muted-foreground">
              {t(UI.contactSub)}
            </p>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
              <span>
                <a
                  href={waLink(t(UI.waHero))}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-12 items-center gap-2 rounded-full bg-brand px-7 font-semibold text-white shadow-lg shadow-[var(--glow)] transition hover:brightness-110"
                >
                  <MessageCircle className="h-5 w-5" aria-hidden />
                  {t(UI.heroCta)}
                </a>
              </span>
              <a
                href="#/contact"
                className="inline-flex min-h-12 items-center gap-2 rounded-full border border-border bg-background px-7 font-semibold transition hover:border-brand"
              >
                {t(UI.nav.contact)}
                <ArrowUpRight className="flip h-4 w-4 text-accent" aria-hidden />
              </a>
            </div>
          </div>
        </div>
        <p className="mt-8 text-center text-sm text-muted-foreground">
          {ar ? "هذه نسخة تجريبية (V5). " : "This is the experimental V5 homepage. "}
          <a href="#/" className="font-semibold text-accent underline underline-offset-2">
            {ar ? "العودة إلى النسخة الحالية" : "Back to the current homepage"}
          </a>
        </p>
      </section>
    </div>
  )
}
