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
import "./v4.css"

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

const HERO_SLIDES = [IMG_STUDIO, IMG_SOCIAL, IMG_BRANDING, IMG_WEBSITE, IMG_ADS]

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
        <span key={i} className="v4-mask">
          <span
            data-v4-word
            className={`v4-word ${gradFrom !== undefined && i >= gradFrom ? "v4-grad" : ""}`}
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

/** Same 7 points, icons, center image and text as V1/V2 WhyChooseUs. */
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
    <ul data-v4-group className="flex flex-col justify-center gap-7">
      {list.map((pt) => {
        const Icon = pt.icon
        return (
          <li key={pt.title.en} className={`why-point flex items-start gap-4 ${align === "end" ? "lg:flex-row-reverse lg:text-end" : ""}`}>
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
      <div data-v4-reveal className="mx-auto max-w-2xl text-center">
        <h2 className="font-display text-2xl font-extrabold tracking-tight sm:text-3xl lg:text-4xl lg:text-5xl">{lang === "ar" ? "لماذا تختارنا؟" : "Why choose us?"}</h2>
        <p className="mt-5 text-lg text-muted-foreground">
          {lang === "ar"
            ? "لدينا سجل يفوق 85% من العملاء العائدين. نقاط تميزنا تضعنا في المقدمة في سوق دائم النمو."
            : "We have a track record of over 85% returning clients. Our unique selling points set us apart in this ever-growing market."}
        </p>
      </div>
      <div className="mt-14 grid items-center gap-10 lg:grid-cols-[1fr_auto_1fr]">
        {side(points.slice(0, 3), "end")}
        <div data-v4-reveal className="relative mx-auto w-full max-w-sm">
          <img
            data-v4-parallax
            src={IMG_WHY_LIGHT}
            alt={lang === "ar" ? "إبداع بألوان الهوية" : "Creative mind in brand violet"}
            loading="lazy"
            className="relative w-full object-contain will-change-transform"
          />
        </div>
        {side(points.slice(3), "start")}
      </div>
    </section>
  )
}

function SectionHead({ title, sub }: { title: string; sub?: string }) {
  return (
    <div data-v4-reveal className="mb-10 max-w-2xl sm:mb-14">
      <h2 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
        {title}
      </h2>
      {sub ? <p className="mt-4 text-lg text-muted-foreground">{sub}</p> : null}
    </div>
  )
}

export default function HomeV4({ lang, t }: { lang: Lang; t: T }) {
  const root = useRef<HTMLDivElement>(null)
  const ar = lang === "ar"
  const heroTitle = t(UI.heroTitle)

  useLayoutEffect(() => {
    const el = root.current
    if (!el) return
    const cleanups: (() => void)[] = []

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia()

      mm.add(
        {
          motion: "(prefers-reduced-motion: no-preference)",
          desktop: "(min-width: 1024px) and (pointer: fine)",
          fine: "(pointer: fine)",
        },
        (context) => {
          const { motion, desktop, fine } = context.conditions as {
            motion: boolean
            desktop: boolean
            fine: boolean
          }
          // Reduced motion: leave everything in its natural visible state.
          if (!motion) return

          /* ---------- Reveal safety ----------
             Content must never stay invisible. Reveals use immediateRender:false
             (natural visible state until triggered). forceVisible() completes
             any reveal that a jump-scroll carried into/past the viewport
             without its trigger firing, and finalises counters the same way.
             It runs on load, after 1200ms, and on scroll (rAF-throttled). */
          const revealTweens: { node: HTMLElement; tween: gsap.core.Tween }[] = []
          const counters: { node: HTMLElement; end: number; tween: gsap.core.Tween }[] = []

          const forceVisible = () => {
            const vh = window.innerHeight
            revealTweens.forEach(({ node, tween }) => {
              if (tween.progress() >= 1) return
              const r = node.getBoundingClientRect()
              const past = r.bottom <= 0
              const jumpedIn = r.top < vh * 0.9 && !tween.isActive()
              if (past || jumpedIn) {
                tween.progress(1)
                gsap.set(node, { clearProps: "opacity,transform" })
              }
            })
            counters.forEach(({ node, end, tween }) => {
              if (tween.progress() >= 1 || tween.isActive()) return
              if (node.getBoundingClientRect().top < vh * 0.9) {
                tween.progress(1)
                node.textContent = String(end)
              }
            })
          }

          let raf = 0
          const onScroll = () => {
            if (raf) return
            raf = requestAnimationFrame(() => {
              raf = 0
              forceVisible()
            })
          }
          window.addEventListener("scroll", onScroll, { passive: true })
          const safetyTimer = window.setTimeout(forceVisible, 1200)
          const onLoad = () => {
            ScrollTrigger.refresh()
            forceVisible()
          }
          window.addEventListener("load", onLoad)
          cleanups.push(() => {
            window.removeEventListener("scroll", onScroll)
            window.removeEventListener("load", onLoad)
            window.clearTimeout(safetyTimer)
            if (raf) cancelAnimationFrame(raf)
          })

          /* ---------- Hero entrance (kept under ~1.1s) ---------- */
          gsap
            .timeline({ defaults: { ease: "power3.out" } })
            .from("[data-v4-badge]", { y: 16, duration: 0.45, clearProps: "transform" })
            .from("[data-v4-word]", { yPercent: 115, duration: 0.7, stagger: 0.06 }, "-=0.2")
            .from("[data-v4-hero-sub]", { y: 24, duration: 0.55, clearProps: "transform" }, "-=0.4")
            .from("[data-v4-hero-cta] > *", { y: 20, duration: 0.45, stagger: 0.08, clearProps: "transform" }, "-=0.3")
            .from("[data-v4-panel]", { x: 48, duration: 0.7, ease: "power2.out", clearProps: "transform" }, 0)
            .from("[data-v4-chip]", { y: 24, duration: 0.5, clearProps: "transform" }, "-=0.35")

          /* ---------- Hero panel: rotating slides, clip-path wipe ----------
             Each next slide wipes over the current one from the text side.
             First slide is visible by default in CSS, so no-JS still shows it. */
          const slides = gsap.utils.toArray<HTMLElement>("[data-v4-slide]", el)
          if (slides.length > 1) {
            const hidden = ar ? "inset(0% 0% 0% 100%)" : "inset(0% 100% 0% 0%)"
            const shown = "inset(0% 0% 0% 0%)"
            let z = 1
            gsap.set(slides[0], { clipPath: shown, zIndex: z })
            const rot = gsap.timeline({ repeat: -1, delay: 0.6 })
            for (let i = 1; i <= slides.length; i++) {
              const next = slides[i % slides.length]
              const prev = slides[(i - 1) % slides.length]
              rot
                .to({}, { duration: 3.6 }) // hold current slide
                .fromTo(
                  next,
                  { clipPath: hidden, zIndex: ++z },
                  { clipPath: shown, duration: 1.1, ease: "power3.inOut" },
                )
                .set(prev, { clipPath: hidden })
            }
            // Pause rotation while the hero is off screen.
            ScrollTrigger.create({
              trigger: "[data-v4-hero]",
              start: "top bottom",
              end: "bottom top",
              onToggle: (self) => (self.isActive ? rot.play() : rot.pause()),
            })
          }

          /* ---------- Scroll reveals (jump-scroll safe, see forceVisible) ---------- */
          const revealTargets = [
            ...gsap.utils.toArray<HTMLElement>("[data-v4-reveal]", el),
            ...gsap.utils.toArray<HTMLElement>("[data-v4-group] > *", el),
          ]
          revealTargets.forEach((node, i) => {
            const tween = gsap.from(node, {
              y: 28,
              opacity: 0,
              duration: 0.7,
              delay: (i % 3) * 0.07,
              ease: "power3.out",
              immediateRender: false,
              scrollTrigger: { trigger: node, start: "top 95%", once: true },
              onComplete: () => gsap.set(node, { clearProps: "opacity,transform" }),
            })
            revealTweens.push({ node, tween })
          })

          /* ---------- Stats counters ---------- */
          gsap.utils.toArray<HTMLElement>("[data-v4-count]", el).forEach((node) => {
            const end = Number(node.dataset.v4Count || 0)
            const obj = { v: 0 }
            node.textContent = "0"
            const tween = gsap.to(obj, {
              v: end,
              duration: 1.6,
              ease: "power2.out",
              scrollTrigger: { trigger: node, start: "top 95%", once: true },
              onUpdate: () => {
                node.textContent = String(Math.round(obj.v))
              },
              onComplete: () => {
                node.textContent = String(end)
              },
            })
            counters.push({ node, end, tween })
          })

          /* ---------- Marquees: GSAP loop, scroll velocity steers services ----------
             xPercent -50 over two identical halves = seamless. Scroll velocity
             raises speed and flips direction with scroll direction (clamped),
             then eases back to the base pace. */
          const makeMarquee = (selector: string, duration: number) => {
            const track = el.querySelector<HTMLElement>(selector)
            if (!track) return null
            return gsap.fromTo(
              track,
              { xPercent: 0 },
              { xPercent: -50, duration, ease: "none", repeat: -1 },
            )
          }
          const servicesMq = makeMarquee("[data-v4-mq-services]", 26)
          const testimonialsMq = makeMarquee("[data-v4-mq-testimonials]", 55)

          if (servicesMq) {
            ScrollTrigger.create({
              start: 0,
              end: "max",
              onUpdate: (self) => {
                const v = self.getVelocity()
                if (!v) return
                const dir = v < 0 ? -1 : 1
                const speed = gsap.utils.clamp(1, 4, 1 + Math.abs(v) / 900)
                gsap.to(servicesMq, {
                  timeScale: dir * speed,
                  duration: 0.25,
                  overwrite: "auto",
                  onComplete: () => {
                    gsap.to(servicesMq, {
                      timeScale: dir,
                      duration: 0.9,
                      ease: "power2.out",
                      overwrite: "auto",
                    })
                  },
                })
              },
            })
          }
          if (testimonialsMq && fine) {
            const wrap = el.querySelector<HTMLElement>("[data-v4-tm-wrap]")
            if (wrap) {
              const pause = () => testimonialsMq.pause()
              const play = () => testimonialsMq.play()
              wrap.addEventListener("mouseenter", pause)
              wrap.addEventListener("mouseleave", play)
              cleanups.push(() => {
                wrap.removeEventListener("mouseenter", pause)
                wrap.removeEventListener("mouseleave", play)
              })
            }
          }

          /* ---------- Parallax: About/Venn + WhyChoose image (scrub) ---------- */
          gsap.utils.toArray<HTMLElement>("[data-v4-parallax]", el).forEach((img) => {
            gsap.fromTo(
              img,
              { yPercent: -5 },
              {
                yPercent: 5,
                ease: "none",
                scrollTrigger: {
                  trigger: img,
                  start: "top bottom",
                  end: "bottom top",
                  scrub: 0.4,
                },
              },
            )
          })

          /* ---------- Process progression ---------- */
          gsap.to("[data-v4-progress]", {
            scaleX: 1,
            ease: "none",
            scrollTrigger: {
              trigger: "[data-v4-process]",
              start: "top 75%",
              end: "bottom 55%",
              scrub: 0.4,
            },
          })

          /* ---------- Hero mouse parallax (desktop, subtle, transform only) ---------- */
          if (desktop) {
            const hero = el.querySelector<HTMLElement>("[data-v4-hero]")
            if (hero) {
              const layers = gsap.utils
                .toArray<HTMLElement>("[data-v4-depth]", hero)
                .map((layer) => ({
                  depth: Number(layer.dataset.v4Depth || 10),
                  x: gsap.quickTo(layer, "x", { duration: 0.6, ease: "power3.out" }),
                  y: gsap.quickTo(layer, "y", { duration: 0.6, ease: "power3.out" }),
                }))
              // Overscale the slide stack so parallax never exposes an edge.
              const stack = hero.querySelector<HTMLElement>("[data-v4-stack]")
              if (stack) gsap.set(stack, { scale: 1.08 })
              const onMove = (e: MouseEvent) => {
                const r = hero.getBoundingClientRect()
                const nx = (e.clientX - r.left) / r.width - 0.5
                const ny = (e.clientY - r.top) / r.height - 0.5
                layers.forEach((l) => {
                  l.x(nx * l.depth)
                  l.y(ny * l.depth)
                })
              }
              const onLeave = () => layers.forEach((l) => { l.x(0); l.y(0) })
              hero.addEventListener("mousemove", onMove, { passive: true })
              hero.addEventListener("mouseleave", onLeave)
              cleanups.push(() => {
                hero.removeEventListener("mousemove", onMove)
                hero.removeEventListener("mouseleave", onLeave)
              })
            }
          }

          /* ---------- Card tilt: service + work, max 6deg, pointer:fine only ---------- */
          if (fine) {
            el.querySelectorAll<HTMLElement>("[data-v4-tilt]").forEach((card) => {
              gsap.set(card, { transformPerspective: 900 })
              const rx = gsap.quickTo(card, "rotationX", { duration: 0.5, ease: "power3.out" })
              const ry = gsap.quickTo(card, "rotationY", { duration: 0.5, ease: "power3.out" })
              const onMove = (e: MouseEvent) => {
                // Re-assert perspective: reveal clearProps may have removed it.
                gsap.set(card, { transformPerspective: 900 })
                const r = card.getBoundingClientRect()
                ry(((e.clientX - r.left) / r.width - 0.5) * 12)
                rx(-((e.clientY - r.top) / r.height - 0.5) * 12)
              }
              const onLeave = () => {
                rx(0)
                ry(0)
              }
              card.addEventListener("mousemove", onMove, { passive: true })
              card.addEventListener("mouseleave", onLeave)
              cleanups.push(() => {
                card.removeEventListener("mousemove", onMove)
                card.removeEventListener("mouseleave", onLeave)
              })
            })
          }

          ScrollTrigger.refresh()
          requestAnimationFrame(forceVisible)
        },
      )
    }, el)

    return () => {
      cleanups.forEach((fn) => fn())
      ctx.revert() // kills ScrollTriggers, matchMedia and inline styles
    }
  }, [lang, ar])

  return (
    <div ref={root}>
      {/* ================= HERO: split text / rotating image panel =================
          Text side follows the site theme (dark text on light, white on dark);
          the image panel keeps white text on a dark overlay. In RTL the grid
          flips, so text stays on the start side and the panel on the end side. */}
      <section data-v4-hero className="relative grid overflow-hidden lg:min-h-[92svh] lg:grid-cols-[1.05fr_0.95fr]">
        <div className="relative flex items-center justify-end px-5 pb-8 pt-24 sm:pt-28 lg:py-20 lg:pe-14">
          <div aria-hidden data-v4-depth="8" className="v4-pixels absolute -inset-4 opacity-20" />
          <div className="relative w-full max-w-[38rem]">
            <p
              data-v4-badge
              className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-1.5 text-sm font-medium"
            >
              <span aria-hidden className="h-2 w-2 animate-pulse bg-brand" />
              {t(UI.heroBadge)}
            </p>
            <h1
              className="mt-5 font-display text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl"
              aria-label={heroTitle}
            >
              <span aria-hidden>
                <MaskedWords
                  text={heroTitle}
                  gradFrom={Math.max(0, heroTitle.split(" ").length - 2)}
                />
              </span>
            </h1>
            <p data-v4-hero-sub className="mt-4 max-w-2xl text-lg text-muted-foreground">
              {t(UI.heroSub)}
            </p>
            <div data-v4-hero-cta className="mt-6 flex flex-wrap items-center gap-3">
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
                className="inline-flex min-h-12 items-center gap-2 rounded-full border border-border bg-surface px-7 font-semibold transition hover:border-brand"
              >
                {t(UI.heroCta2)}
                <ArrowUpRight className="flip h-4 w-4 text-accent" aria-hidden />
              </a>
              <a
                href={BROCHURE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center gap-2 rounded-full border border-border bg-surface px-7 font-semibold transition hover:border-brand"
              >
                <Download className="h-4 w-4" aria-hidden />
                {t(UI.brochure)}
              </a>
            </div>
          </div>
        </div>

        <div data-v4-panel className="relative min-h-[28svh] overflow-hidden lg:min-h-full">
          <div data-v4-stack data-v4-depth="12" className="absolute inset-0 will-change-transform">
            {HERO_SLIDES.map((src, i) => (
              <img
                key={src}
                data-v4-slide
                src={src}
                alt=""
                width={1400}
                height={1400}
                fetchPriority={i === 0 ? "high" : undefined}
                loading={i === 0 ? undefined : "lazy"}
                decoding="async"
                className="v4-slide absolute inset-0 h-full w-full object-cover"
              />
            ))}
          </div>
          <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-[#0d051f]/85 via-transparent to-[#0d051f]/25" />
          <div
            data-v4-chip
            data-v4-depth="-16"
            className="absolute bottom-6 start-6 flex items-center gap-4 rounded-3xl bg-[#0d051f]/80 px-6 py-4 text-white will-change-transform"
          >
            <span className="font-display text-4xl font-extrabold">
              {STATS[0].value}
              {STATS[0].suffix}
            </span>
            <span className="max-w-[10rem] text-sm font-medium text-white/85">
              {t(STATS[0].label)}
            </span>
          </div>
        </div>
      </section>

      {/* Services marquee (scroll velocity steers speed/direction) */}
      <div className="v4-mq border-y border-border py-5" dir="ltr" aria-hidden="true">
        <div data-v4-mq-services className="v4-mq-track">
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
      <section className="bg-[#e6defc] text-[#241547]">
        <dl data-v4-group className="mx-auto grid w-full max-w-6xl grid-cols-2 gap-x-4 gap-y-10 px-5 py-10 text-center sm:py-14 lg:grid-cols-4">
          {STATS.map((s) => (
            <div key={s.label.en}>
              <dd className="whitespace-nowrap font-display text-4xl font-extrabold text-[#6d28d9] sm:text-5xl">
                <span data-v4-count={s.value}>{s.value}</span>
                {s.suffix}
              </dd>
              <dt className="mt-2 text-[#554e6b]">{t(s.label)}</dt>
            </div>
          ))}
        </dl>
      </section>

      {/* ================= SERVICES ================= */}
      <section className="mx-auto w-full max-w-6xl px-5 py-14 sm:py-20">
        <SectionHead title={t(UI.servicesTitle)} sub={t(UI.servicesSub)} />
        <div data-v4-group className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s, i) => {
            const Icon = SERVICE_ICONS[s.icon]
            return (
              <a
                key={s.slug}
                href={`#/services/${s.slug}`}
                data-v4-tilt
                className="v4-card group flex flex-col overflow-hidden rounded-[1.75rem] border border-border bg-surface transition-colors hover:border-brand/60"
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

      {/* ================= ABOUT / VALUES (Venn, no box) ================= */}
      <section className="mx-auto w-full max-w-6xl px-5 py-14 sm:py-20">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div data-v4-reveal>
            <img
              data-v4-parallax
              src="/marketinginpixels/images/venn.webp"
              alt=""
              width={1248}
              height={1029}
              loading="lazy"
              decoding="async"
              className="mx-auto aspect-[1248/1029] w-full max-w-md object-contain will-change-transform dark:hidden"
            />
            <img
              data-v4-parallax
              src="/marketinginpixels/images/venn-dark.webp"
              alt=""
              width={1248}
              height={1029}
              loading="lazy"
              decoding="async"
              className="mx-auto hidden aspect-[1248/1029] w-full max-w-md object-contain will-change-transform dark:block"
            />
          </div>
          <div>
            <div data-v4-reveal>
              <h2 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
                {t(UI.aboutTitle)}
              </h2>
              <p className="mt-4 text-lg text-muted-foreground">{t(UI.aboutSub)}</p>
            </div>
            <ul data-v4-group className="mt-8 grid gap-5 sm:grid-cols-2">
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
              data-v4-reveal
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
        <SectionHead title={t(UI.workTitle)} />
        <div data-v4-group className="grid gap-5 md:grid-cols-2">
          {CASES.map((c, i) => (
            <article
              key={c.client}
              data-v4-tilt
              className="v4-card group overflow-hidden rounded-[1.75rem] border border-border bg-surface"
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
          data-v4-reveal
          href="#/portfolio"
          className="mt-8 inline-flex min-h-12 items-center gap-2 rounded-full bg-brand px-7 font-semibold text-white shadow-lg shadow-[var(--glow)] transition hover:brightness-110"
        >
          {ar ? "شاهد أعمالنا" : "See our work"}
          <ArrowUpRight className="flip h-4 w-4" aria-hidden />
        </a>
      </section>

      {/* ================= CLIENTELE ================= */}
      <section className="mx-auto w-full max-w-6xl px-5 py-14 sm:py-20">
        <p data-v4-reveal className="mb-8 text-center text-sm font-semibold uppercase tracking-wide text-muted-foreground">
          {t(UI.clienteleTitle)}
        </p>
        <ul data-v4-group className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {CLIENT_LOGOS.map((logo) => (
            <li key={logo.name} className="flex flex-col items-center justify-center gap-2 rounded-3xl border border-border bg-white px-4 py-5">
              <img src={logo.src} alt={`${logo.name} logo`} loading="lazy" decoding="async" className="h-14 w-full object-contain" />
              <span className="text-center text-xs font-medium text-[#5b5470]">{logo.name}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* ================= TESTIMONIALS (auto-moving) ================= */}
      <section className="mx-auto w-full max-w-6xl px-5 py-14 sm:py-20" aria-label={t(UI.testimonialsTitle)}>
        <SectionHead title={t(UI.testimonialsTitle)} />
        <div data-v4-tm-wrap className="v4-mq" dir="ltr">
          <div data-v4-mq-testimonials className="v4-mq-track">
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
      <section data-v4-process className="mx-auto w-full max-w-6xl px-5 py-14 sm:py-20">
        <SectionHead title={t(UI.processTitle)} />
        <div aria-hidden className="relative mb-10 h-1 rounded-full bg-border">
          <div data-v4-progress className="v4-progress absolute inset-0 rounded-full bg-brand" />
        </div>
        <ol data-v4-group className="grid gap-8 sm:grid-cols-2 lg:grid-cols-5 lg:gap-5">
          {PROCESS.map((step, i) => (
            <li key={step.title.en}>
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
        <div data-v4-group className="grid grid-cols-2 gap-3 lg:grid-cols-3">
          {INDUSTRIES.map(([en, arName]) => (
            <a
              key={en}
              href="#/portfolio"
              className="group flex min-h-16 items-center justify-between gap-3 rounded-3xl border border-border bg-surface px-5 py-4 font-display font-bold transition hover:border-brand/60"
            >
              {ar ? arName : en}
              <ArrowUpRight
                className="flip h-4 w-4 shrink-0 text-accent transition group-hover:brightness-125"
                aria-hidden
              />
            </a>
          ))}
        </div>
      </section>

      {/* ================= FAQ ================= */}
      <section className="mx-auto w-full max-w-6xl px-5 py-14 sm:py-20">
        <SectionHead title={t(UI.faqTitle)} />
        <div data-v4-group className="mx-auto max-w-3xl space-y-3">
          {FAQS.map((f) => (
            <details
              key={f.q.en}
              name="faq-v4"
              className="group rounded-3xl border border-border bg-surface px-6 py-2"
            >
              <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-4 py-3 font-display font-semibold [&::-webkit-details-marker]:hidden">
                {t(f.q)}
                <ChevronDown
                  className="h-5 w-5 shrink-0 text-accent transition group-open:rotate-180"
                  aria-hidden
                />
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
          data-v4-reveal
          className="relative overflow-hidden rounded-[2rem] border border-border bg-surface px-6 py-14 text-center sm:px-12"
        >
          <div aria-hidden className="v4-pixels absolute inset-0 opacity-25" />
          <div aria-hidden className="v4-fade absolute inset-0" />
          <div className="relative">
            <h2 className="mx-auto max-w-2xl font-display text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
              {t(UI.contactTitle)}
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-lg text-muted-foreground">
              {t(UI.contactSub)}
            </p>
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
          {ar ? "هذه نسخة تجريبية (V4). " : "This is the experimental V4 homepage. "}
          <a href="#/" className="font-semibold text-accent underline underline-offset-2">
            {ar ? "العودة إلى النسخة الحالية" : "Back to the current homepage"}
          </a>
        </p>
      </section>
    </div>
  )
}
