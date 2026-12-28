import { useLayoutEffect, useRef } from "react"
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
  MoveRight,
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
import "./v3.css"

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

const SERVICE_ICONS: Record<Service["icon"], typeof Fingerprint> = {
  branding: Fingerprint,
  design: PenTool,
  media: Camera,
  web: Globe,
  social: MessagesSquare,
  ads: Target,
}

/** Whole-word mask reveal. Never splits characters, so Arabic joining is safe. */
function MaskedWords({ text }: { text: string }) {
  return (
    <>
      {text.split(" ").map((w, i) => (
        <span key={i} className="v3-mask">
          <span data-v3-word className="v3-word">
            {w}
          </span>
        </span>
      ))}
    </>
  )
}

/** Heading that slides in inside an overflow clip (data-reveal="head"). */
function SectionHead({ title, sub }: { title: string; sub?: string }) {
  return (
    <div className="v3-headclip mb-10 max-w-2xl sm:mb-14">
      <div data-reveal="head">
        <h2 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
          {title}
        </h2>
        {sub ? <p className="mt-4 text-lg text-muted-foreground">{sub}</p> : null}
      </div>
    </div>
  )
}

/** Same 7 points, icons, center image and EN+AR text as V1/V2 WhyChooseUs. */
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
          <li key={pt.title.en} data-reveal className={`why-point flex items-start gap-4 ${align === "end" ? "lg:flex-row-reverse lg:text-end" : ""}`}>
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
    <section className="mx-auto w-full max-w-6xl px-5 py-14 sm:py-20">
      <div className="mx-auto max-w-2xl text-center">
        <div className="v3-headclip">
          <h2 data-reveal="head" className="font-display text-2xl font-extrabold tracking-tight sm:text-3xl lg:text-5xl">
            {lang === "ar" ? "لماذا تختارنا؟" : "Why choose us?"}
          </h2>
        </div>
        <p data-reveal className="mt-5 text-lg text-muted-foreground">
          {lang === "ar"
            ? "لدينا سجل يفوق 85% من العملاء العائدين. نقاط تميزنا تضعنا في المقدمة في سوق دائم النمو."
            : "We have a track record of over 85% returning clients. Our unique selling points set us apart in this ever-growing market."}
        </p>
      </div>
      <div className="mt-14 grid items-center gap-10 lg:grid-cols-[1fr_auto_1fr]">
        {side(points.slice(0, 3), "end")}
        <div data-reveal className="relative mx-auto w-full max-w-sm">
          <img
            src={IMG_WHY_LIGHT}
            alt={lang === "ar" ? "إبداع بألوان الهوية" : "Creative mind in brand violet"}
            loading="lazy"
            decoding="async"
            className="relative w-full object-contain"
          />
        </div>
        {side(points.slice(3), "start")}
      </div>
    </section>
  )
}

export default function HomeV3({ lang, t }: { lang: Lang; t: T }) {
  const root = useRef<HTMLDivElement>(null)
  const ar = lang === "ar"

  useLayoutEffect(() => {
    const el = root.current
    if (!el) return
    // Reduced motion: leave everything in its natural, fully visible state.
    // (CSS also stops marquees/hero rotation and un-pins the services track.)
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

    const ctx = gsap.context(() => {
      /* ---------- Hero entrance (above the fold, runs immediately) ---------- */
      gsap
        .timeline({ defaults: { ease: "power3.out" } })
        .from("[data-v3-badge]", { y: 16, opacity: 0, duration: 0.5 })
        .from("[data-v3-word]", { yPercent: 115, duration: 0.85, stagger: 0.07 }, "-=0.25")
        .from("[data-v3-hero-sub]", { y: 24, opacity: 0, duration: 0.6 }, "-=0.45")
        .from("[data-v3-hero-cta] > *", { y: 20, opacity: 0, duration: 0.5, stagger: 0.09, clearProps: "opacity,transform" }, "-=0.35")

      /* ---------- Reveals: NEVER stay invisible ----------
         immediateRender:false means nothing is hidden before its trigger;
         start "top 95%" + once:true; jump-scroll fires the trigger too. */
      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((node) => {
        const head = node.dataset.reveal === "head"
        gsap.from(node, {
          x: head ? (ar ? 56 : -56) : 0,
          y: head ? 0 : 28,
          duration: 0.75,
          ease: "power3.out",
          immediateRender: false,
          clearProps: "opacity,transform",
          scrollTrigger: {
            trigger: node,
            start: "top 95%",
            once: true,
            onEnter: () => { node.dataset.revealed = "1" },
          },
        })
      })
      gsap.utils.toArray<HTMLElement>("[data-reveal-group]").forEach((group) => {
        gsap.from(group.children, {
          y: 28,
          duration: 0.65,
          ease: "power3.out",
          stagger: 0.08,
          immediateRender: false,
          clearProps: "opacity,transform",
          scrollTrigger: {
            trigger: group,
            start: "top 95%",
            once: true,
            onEnter: () => { group.dataset.revealed = "1" },
          },
        })
      })

      /* ---------- Stats counters (final value is the JSX text) ---------- */
      gsap.utils.toArray<HTMLElement>("[data-v3-count]").forEach((node) => {
        const end = Number(node.dataset.v3Count || 0)
        const obj = { v: 0 }
        gsap.to(obj, {
          v: end,
          duration: 1.6,
          ease: "power2.out",
          immediateRender: false,
          scrollTrigger: {
            trigger: node,
            start: "top 95%",
            once: true,
            onEnter: () => { node.textContent = "0" },
          },
          onUpdate: () => { node.textContent = String(Math.round(obj.v)) },
          onComplete: () => { node.textContent = String(end) },
        })
      })

      const mm = gsap.matchMedia()

      /* ---------- Desktop >=768px: pinned horizontal services +
         pinned process. Track wrapper is dir=ltr, so x goes negative
         identically in EN and AR; each card restores its own direction. */
      mm.add("(min-width: 768px)", () => {
        const track = el.querySelector<HTMLElement>("[data-v3-htrack]")
        const hSection = el.querySelector<HTMLElement>("[data-v3-hsection]")
        if (track && hSection) {
          const viewport = hSection.querySelector<HTMLElement>(".v3-hviewport")
          const distance = () =>
            Math.max(0, track.scrollWidth - (viewport?.clientWidth || document.documentElement.clientWidth))
          gsap.to(track, {
            x: () => -distance(),
            ease: "none",
            scrollTrigger: {
              trigger: hSection,
              start: "top top",
              end: () => `+=${distance()}`,
              pin: true,
              pinSpacing: true,
              pinType: "fixed",
              scrub: true,
              anticipatePin: 1,
              invalidateOnRefresh: true,
              refreshPriority: 2,
            },
          })
          gsap.to("[data-v3-hprogress]", {
            scaleX: 1,
            ease: "none",
            scrollTrigger: {
              trigger: hSection,
              start: "top top",
              end: () => `+=${distance()}`,
              scrub: true,
              invalidateOnRefresh: true,
              refreshPriority: 2,
            },
          })
        }

        const steps = gsap.utils.toArray<HTMLElement>("[data-v3-step]")
        gsap.set(steps, { opacity: 0.4 })
        gsap.to("[data-v3-progress]", {
          scaleX: 1,
          ease: "none",
          scrollTrigger: {
            trigger: "[data-v3-process]",
            start: "top top",
            end: "+=1000",
            pin: true,
            pinSpacing: true,
            pinType: "fixed",
            scrub: true,
            anticipatePin: 1,
            refreshPriority: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => activateSteps(steps, self.progress),
            onLeave: () => activateSteps(steps, 1),
            onLeaveBack: () => activateSteps(steps, 0),
          },
        })
      })

      /* ---------- Mobile <768px: no pins at all. Services are a plain
         vertical grid (CSS); process progress/activation scrubs in place. */
      mm.add("(max-width: 767.98px)", () => {
        const steps = gsap.utils.toArray<HTMLElement>("[data-v3-step]")
        gsap.set(steps, { opacity: 0.4 })
        gsap.to("[data-v3-progress]", {
          scaleX: 1,
          ease: "none",
          scrollTrigger: {
            trigger: "[data-v3-process]",
            start: "top 80%",
            end: "bottom 55%",
            scrub: 0.5,
            invalidateOnRefresh: true,
            onUpdate: (self) => activateSteps(steps, self.progress),
            onLeave: () => activateSteps(steps, 1),
          },
        })
      })

      function activateSteps(steps: HTMLElement[], progress: number) {
        const active = Math.min(steps.length, Math.floor(progress * steps.length) + (progress > 0 ? 1 : 0))
        steps.forEach((step, i) => {
          const on = i < active
          step.classList.toggle("v3-step-on", on)
          gsap.to(step, { opacity: on ? 1 : 0.4, duration: 0.35, overwrite: "auto" })
        })
      }
    }, el)

    /* ---------- Reveal safety net ----------
       Refresh after mount and again on window load (late images/fonts can
       shift trigger positions). After 1200ms, force-clear opacity/transform
       on any reveal that has not triggered: with immediateRender:false the
       tween still plays when scrolled to, but nothing can sit invisible. */
    const raf = requestAnimationFrame(() => ScrollTrigger.refresh())
    const onLoad = () => ScrollTrigger.refresh()
    window.addEventListener("load", onLoad)
    const safety = window.setTimeout(() => {
      el.querySelectorAll<HTMLElement>("[data-reveal]:not([data-revealed])").forEach((node) => {
        gsap.set(node, { clearProps: "opacity,transform" })
      })
      el.querySelectorAll<HTMLElement>("[data-reveal-group]:not([data-revealed])").forEach((group) => {
        gsap.set(group.children, { clearProps: "opacity,transform" })
      })
      // Jump-scrolled past the counters/process before they ran: settle them.
      el.querySelectorAll<HTMLElement>("[data-v3-count]").forEach((node) => {
        if (node.getBoundingClientRect().bottom < 0) node.textContent = node.dataset.v3Count || node.textContent
      })
      // Services fail-safe: cards/head always visible, pin recalculated.
      el.querySelectorAll<HTMLElement>("[data-v3-hsection] [data-reveal], [data-v3-htrack] > *").forEach((node) => {
        gsap.set(node, { clearProps: "opacity,visibility" })
        node.style.opacity = "1"
        node.style.visibility = "visible"
      })
      ScrollTrigger.refresh()
      const process = el.querySelector<HTMLElement>("[data-v3-process]")
      if (process && process.getBoundingClientRect().bottom < 0) {
        el.querySelectorAll<HTMLElement>("[data-v3-step]").forEach((s) => {
          s.classList.add("v3-step-on")
          gsap.set(s, { opacity: 1 })
        })
      }
    }, 1200)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener("load", onLoad)
      window.clearTimeout(safety)
      ctx.revert() // kills ScrollTriggers, matchMedia pins and inline styles
    }
  }, [lang, ar])

  return (
    <div ref={root}>
      {/* ================= HERO ================= */}
      <section
        data-v3-hero
        className="relative flex min-h-svh items-center overflow-hidden px-5 pb-20 pt-32 text-white sm:pt-36"
      >
        <div aria-hidden className="absolute inset-0">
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
              className="v3-slide absolute inset-0 h-full w-full object-cover"
              style={{ animationDelay: `${i * 5}s` }}
            />
          ))}
          <div className="absolute inset-0 bg-gradient-to-b from-[#0d051f]/90 via-[#1c0a42]/82 to-[#0d051f]/94" />
          <div className="v3-pixels absolute inset-0 opacity-25" />
        </div>

        <div className="relative mx-auto w-full max-w-6xl">
          <p
            data-v3-badge
            className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-4 py-1.5 text-sm font-medium text-white"
          >
            <span aria-hidden className="h-2 w-2 animate-pulse bg-brand" />
            {t(UI.heroBadge)}
          </p>
          <h1
            className="mt-6 font-display text-5xl font-extrabold leading-[1.08] tracking-tight sm:text-6xl lg:text-7xl"
            aria-label={t(UI.heroTitle)}
          >
            <span aria-hidden>
              <MaskedWords text={t(UI.heroTitle)} />
            </span>
          </h1>
          <p data-v3-hero-sub className="mt-6 max-w-2xl text-lg text-white/85">
            {t(UI.heroSub)}
          </p>
          <div data-v3-hero-cta className="mt-9 flex flex-wrap items-center gap-3">
            <a
              href={waLink(t(UI.waHero))}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center gap-2 rounded-full bg-brand px-7 font-semibold text-white shadow-lg shadow-[var(--glow)] transition hover:brightness-110"
            >
              <MessageCircle className="h-5 w-5" aria-hidden />
              {t(UI.heroCta)}
            </a>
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
      </section>

      {/* Services marquee */}
      <div className="v3-mq border-y border-border py-5" dir="ltr" aria-hidden="true">
        <div className="v3-mq-track">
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

      {/* ================= STATS: lavender band, centered, no splitting lines ================= */}
      <section className="v3-stats">
        <dl className="mx-auto grid w-full max-w-6xl grid-cols-2 gap-x-4 gap-y-10 px-5 py-10 text-center sm:py-14 lg:grid-cols-4">
          {STATS.map((s) => (
            <div key={s.label.en} data-reveal className="text-center">
              <dd className="v3-stat-num whitespace-nowrap font-display text-4xl font-extrabold sm:text-5xl">
                <span data-v3-count={s.value}>{s.value}</span>
                {s.suffix}
              </dd>
              <dt className="v3-stat-label mt-2">{t(s.label)}</dt>
            </div>
          ))}
        </dl>
      </section>

      {/* ================= SERVICES: horizontal scroll (desktop) / grid (mobile) ================= */}
      <section data-v3-hsection className="v3-hsection overflow-hidden py-14 sm:py-20">
        <div className="mx-auto w-full max-w-6xl px-5">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionHead title={t(UI.servicesTitle)} sub={t(UI.servicesSub)} />
            <p aria-hidden className="mb-10 hidden items-center gap-2 text-sm font-semibold text-muted-foreground sm:mb-14 md:inline-flex">
              {ar ? "مرّر للاستكشاف" : "Scroll to explore"}
              <MoveRight className="flip h-4 w-4 text-accent" />
            </p>
          </div>
          <div aria-hidden className="relative mb-8 hidden h-1 rounded-full bg-border md:block">
            <div data-v3-hprogress className="v3-hprogress absolute inset-0 rounded-full bg-brand" />
          </div>
        </div>
        {/* dir=ltr wrapper: track always translates negative-x, EN and AR alike.
            Each card restores the page direction for its own text. */}
        <div dir="ltr" className="v3-hviewport">
          <div data-v3-htrack className="v3-htrack">
            {SERVICES.map((s, i) => {
              const Icon = SERVICE_ICONS[s.icon]
              return (
                <a
                  key={s.slug}
                  href={`#/services/${s.slug}`}
                  dir={ar ? "rtl" : "ltr"}
                  className="v3-card v3-hcard group flex flex-col overflow-hidden rounded-[1.75rem] border border-border bg-surface transition-colors hover:border-brand/60"
                >
                  <div className="relative overflow-hidden">
                    <img
                      src={SERVICE_IMG[s.slug]}
                      alt={t(s.title)}
                      width={1280}
                      height={800}
                      loading="lazy"
                      decoding="async"
                      className="aspect-[16/10] w-full object-cover md:aspect-auto"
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
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{t(s.desc)}</p>
                    <span className="mt-auto inline-flex min-h-11 items-center gap-1.5 pt-4 text-sm font-semibold text-accent transition group-hover:brightness-125">
                      {ar ? "اكتشف الخدمة" : "Explore service"}
                      <ArrowUpRight className="v3-arrow h-4 w-4" aria-hidden />
                    </span>
                  </div>
                </a>
              )
            })}
          </div>
        </div>
      </section>

      {/* ================= ABOUT / VALUES (Venn, no box) ================= */}
      <section className="mx-auto w-full max-w-6xl px-5 py-14 sm:py-20">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div data-reveal>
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
            <SectionHead title={t(UI.aboutTitle)} sub={t(UI.aboutSub)} />
            <ul data-reveal-group className="-mt-4 grid gap-5 sm:grid-cols-2">
              {VALUES.map((v) => (
                <li key={v.title.en} className="flex items-start gap-3">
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
              data-reveal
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

      {/* ================= WORK / CASES ================= */}
      <section className="mx-auto w-full max-w-6xl px-5 py-14 sm:py-20">
        <SectionHead title={t(UI.workTitle)} />
        <div data-reveal-group className="grid gap-5 md:grid-cols-2">
          {CASES.map((c, i) => (
            <article
              key={c.client}
              className="v3-card group overflow-hidden rounded-[1.75rem] border border-border bg-surface"
            >
              <div className="overflow-hidden">
                <img
                  src={i === 0 ? IMG_MAESTROS : IMG_ROSEWATER}
                  alt={c.client}
                  width={1280}
                  height={720}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[16/9] w-full object-cover"
                />
              </div>
              <div className="p-7">
                <p className="text-sm font-semibold uppercase tracking-wide text-accent">{t(c.tag)}</p>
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
          data-reveal
          href="#/portfolio"
          className="mt-8 inline-flex min-h-12 items-center gap-2 rounded-full bg-brand px-7 font-semibold text-white shadow-lg shadow-[var(--glow)] transition hover:brightness-110"
        >
          {ar ? "شاهد أعمالنا" : "See our work"}
          <ArrowUpRight className="flip h-4 w-4" aria-hidden />
        </a>
      </section>

      {/* ================= CLIENTELE LOGOS ================= */}
      <section className="mx-auto w-full max-w-6xl px-5 py-14 sm:py-20">
        <p data-reveal className="mb-8 text-center text-sm font-semibold uppercase tracking-wide text-muted-foreground">
          {t(UI.clienteleTitle)}
        </p>
        <ul data-reveal-group className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {CLIENT_LOGOS.map((logo) => (
            <li
              key={logo.name}
              className="v3-logo flex flex-col items-center justify-center gap-2 rounded-3xl border border-border bg-white px-4 py-5"
            >
              <img src={logo.src} alt={`${logo.name} logo`} loading="lazy" decoding="async" className="h-14 w-full object-contain" />
              <span className="text-center text-xs font-medium text-[#5b5470]">{logo.name}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* ================= TESTIMONIALS (auto-moving) ================= */}
      <section className="mx-auto w-full max-w-6xl px-5 py-14 sm:py-20" aria-label={t(UI.testimonialsTitle)}>
        <SectionHead title={t(UI.testimonialsTitle)} />
        <div className="v3-mq" dir="ltr">
          <div className="v3-mq-track v3-tm-track">
            {[0, 1].map((half) => (
              <div key={half} className="flex gap-5 pe-5" aria-hidden={half === 1}>
                {TESTIMONIALS.map((tm) => (
                  <figure
                    key={`${half}-${tm.name}`}
                    className="flex w-[85vw] max-w-md shrink-0 flex-col rounded-[1.75rem] border border-border bg-surface p-7"
                    dir={ar ? "rtl" : "ltr"}
                  >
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

      {/* ================= PROCESS (pinned on desktop, steps activate on scroll) ================= */}
      <section data-v3-process className="flex flex-col justify-center px-5 py-14 sm:py-20 md:min-h-svh">
        <div className="mx-auto w-full max-w-6xl">
          <SectionHead title={t(UI.processTitle)} />
          <div aria-hidden className="relative mb-10 h-1 rounded-full bg-border">
            <div data-v3-progress className="v3-progress absolute inset-0 rounded-full bg-brand" />
          </div>
          <ol className="grid gap-8 sm:grid-cols-2 lg:grid-cols-5 lg:gap-5">
            {PROCESS.map((step, i) => (
              <li key={step.title.en} data-v3-step>
                <span
                  aria-hidden
                  className="v3-step-num grid h-11 w-11 place-items-center bg-brand font-display text-lg font-extrabold text-white shadow-[0_0_20px_var(--glow)]"
                >
                  {i + 1}
                </span>
                <h3 className="mt-4 font-display text-lg font-bold">{t(step.title)}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{t(step.desc)}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ================= INDUSTRIES (pills) ================= */}
      <section className="mx-auto w-full max-w-6xl px-5 py-14 sm:py-20">
        <SectionHead
          title={ar ? "قطاعات نعرف كيف نخاطب جمهورها." : "Sectors whose audiences we know how to reach."}
          sub={
            ar
              ? "محتوى وإعلانات مبنية على طريقة شراء كل قطاع، لا قالب واحد للجميع."
              : "Content and ads built around how each sector buys, not one template for everyone."
          }
        />
        <div data-reveal-group className="flex flex-wrap gap-3">
          {INDUSTRIES.map(([en, arName]) => (
            <a
              key={en}
              href="#/portfolio"
              className="group inline-flex min-h-14 items-center gap-3 rounded-full border border-border bg-surface px-6 py-3 font-display font-bold transition hover:border-brand/60"
            >
              {ar ? arName : en}
              <ArrowUpRight className="flip h-4 w-4 shrink-0 text-accent transition group-hover:brightness-125" aria-hidden />
            </a>
          ))}
        </div>
      </section>

      {/* ================= FAQ ================= */}
      <section className="mx-auto w-full max-w-6xl px-5 py-14 sm:py-20">
        <SectionHead title={t(UI.faqTitle)} />
        <div data-reveal-group className="mx-auto max-w-3xl space-y-3">
          {FAQS.map((f) => (
            <details key={f.q.en} name="faq-v3" className="group rounded-3xl border border-border bg-surface px-6 py-2">
              <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-4 py-3 font-display font-semibold [&::-webkit-details-marker]:hidden">
                {t(f.q)}
                <ChevronDown className="h-5 w-5 shrink-0 text-accent transition group-open:rotate-180" aria-hidden />
              </summary>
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
            </details>
          ))}
        </div>
      </section>

      {/* ================= CONTACT CTA ================= */}
      <section className="mx-auto w-full max-w-6xl px-5 py-14 sm:py-20">
        <div
          data-reveal
          className="relative overflow-hidden rounded-[2rem] border border-border bg-surface px-6 py-14 text-center sm:px-12"
        >
          <div aria-hidden className="v3-pixels absolute inset-0 opacity-25" />
          <div aria-hidden className="v3-fade absolute inset-0" />
          <div className="relative">
            <h2 className="mx-auto max-w-2xl font-display text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
              {t(UI.contactTitle)}
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-lg text-muted-foreground">{t(UI.contactSub)}</p>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
              <a
                href={waLink(t(UI.waHero))}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center gap-2 rounded-full bg-brand px-7 font-semibold text-white shadow-lg shadow-[var(--glow)] transition hover:brightness-110"
              >
                <MessageCircle className="h-5 w-5" aria-hidden />
                {t(UI.heroCta)}
              </a>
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
          {ar ? "هذه نسخة تجريبية (V3). " : "This is the experimental V3 homepage. "}
          <a href="#/" className="font-semibold text-accent underline underline-offset-2">
            {ar ? "العودة إلى النسخة الحالية" : "Back to the current homepage"}
          </a>
        </p>
      </section>
    </div>
  )
}
