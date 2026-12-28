import { useLayoutEffect, useRef } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import {
  ArrowUpRight,
  Check,
  ChevronDown,
  Download,
  MessageCircle,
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
} from "../data/content"
import { CLIENT_LOGOS, LOGO_PORTFOLIO } from "../data/images"
import {
  IMG_ADS,
  IMG_BRANDING,
  IMG_GRAPHIC,
  IMG_MAESTROS,
  IMG_MULTIMEDIA,
  IMG_ROSEWATER,
  IMG_SOCIAL,
  IMG_STUDIO,
  IMG_WEBSITE,
} from "../assets/generated"
import "./v2.css"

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
        <span key={i} className="v2-mask me-[0.26em] last:me-0">
          <span
            data-v2-word
            className={`v2-word ${gradFrom !== undefined && i >= gradFrom ? "v2-grad" : ""}`}
          >
            {w}
          </span>
        </span>
      ))}
    </>
  )
}

function SectionHead({ title, sub }: { title: string; sub?: string }) {
  return (
    <div data-v2-reveal className="mb-10 max-w-2xl sm:mb-14">
      <h2 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
        {title}
      </h2>
      {sub ? <p className="mt-4 text-lg text-muted-foreground">{sub}</p> : null}
    </div>
  )
}

export default function HomeV2({ lang, t }: { lang: Lang; t: T }) {
  const root = useRef<HTMLDivElement>(null)
  const ar = lang === "ar"

  useLayoutEffect(() => {
    const el = root.current
    if (!el) return
    const cleanups: (() => void)[] = []

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia()

      mm.add(
        {
          motion: "(min-width: 0px)",
          desktop: "(min-width: 1024px) and (pointer: fine)",
        },
        (context) => {
          const { motion, desktop } = context.conditions as {
            motion: boolean
            desktop: boolean
          }
          // Reduced motion: leave everything in its natural visible state.
          if (!motion) return

          /* ---------- Hero entrance ---------- */
          const tl = gsap.timeline({ defaults: { ease: "power3.out" } })
          tl.from("[data-v2-badge]", { y: 16, opacity: 0, duration: 0.5 })
            .from(
              "[data-v2-word]",
              { yPercent: 115, duration: 0.85, stagger: 0.07 },
              "-=0.25",
            )
            .from("[data-v2-hero-sub]", { y: 24, opacity: 0, duration: 0.6 }, "-=0.45")
            .from(
              "[data-v2-hero-cta] > *",
              { y: 20, opacity: 0, duration: 0.5, stagger: 0.09 },
              "-=0.35",
            )
            .from(
              "[data-v2-hero]",
              { opacity: 0.4, duration: 0.8, ease: "power2.out" },
              0,
            )
            .from(
              "[data-v2-float]",
              { y: 28, opacity: 0, duration: 0.6, stagger: 0.12 },
              "-=0.55",
            )

          /* ---------- Scroll reveals (staggered per group) ---------- */
          gsap.utils.toArray<HTMLElement>("[data-v2-reveal]").forEach((node) => {
            gsap.from(node, {
              y: 36,
              opacity: 0,
              duration: 0.8,
              ease: "power3.out",
              immediateRender: false,
              scrollTrigger: { trigger: node, start: "top 92%", once: true },
            })
          })
          gsap.utils.toArray<HTMLElement>("[data-v2-group]").forEach((group) => {
            gsap.from(group.children, {
              y: 40,
              opacity: 0,
              duration: 0.75,
              stagger: 0.09,
              ease: "power3.out",
              immediateRender: false,
              scrollTrigger: { trigger: group, start: "top 92%", once: true },
            })
          })

          /* ---------- Image clip reveals + parallax (desktop) ---------- */
          gsap.utils.toArray<HTMLElement>("[data-v2-clip]").forEach((node) => {
            gsap.from(node, {
              clipPath: "inset(0% 0% 100% 0%)",
              duration: 1,
              ease: "power4.inOut",
              scrollTrigger: { trigger: node, start: "top 85%", once: true },
            })
            if (desktop) {
              const img = node.querySelector("img")
              if (img) {
                gsap.fromTo(
                  img,
                  { yPercent: -6 },
                  {
                    yPercent: 6,
                    ease: "none",
                    scrollTrigger: {
                      trigger: node,
                      start: "top bottom",
                      end: "bottom top",
                      scrub: true,
                    },
                  },
                )
              }
            }
          })

          /* ---------- Stats counters ---------- */
          gsap.utils.toArray<HTMLElement>("[data-v2-count]").forEach((node) => {
            const end = Number(node.dataset.v2Count || 0)
            const obj = { v: 0 }
            node.textContent = "0"
            gsap.to(obj, {
              v: end,
              duration: 1.6,
              ease: "power2.out",
              scrollTrigger: { trigger: node, start: "top 88%", once: true },
              onUpdate: () => {
                node.textContent = String(Math.round(obj.v))
              },
            })
          })

          /* ---------- Process progression ---------- */
          gsap.to("[data-v2-progress]", {
            scaleX: 1,
            ease: "none",
            scrollTrigger: {
              trigger: "[data-v2-process]",
              start: "top 75%",
              end: "bottom 55%",
              scrub: 0.4,
            },
          })
          gsap.utils.toArray<HTMLElement>("[data-v2-step]").forEach((step) => {
            gsap.from(step, {
              opacity: 0.25,
              y: 24,
              duration: 0.6,
              ease: "power2.out",
              scrollTrigger: { trigger: step, start: "top 82%", once: true },
            })
          })

          /* ---------- Desktop-only pointer work ---------- */
          if (!desktop) return

          // Hero mouse parallax (quickTo, transform only)
          const hero = el.querySelector<HTMLElement>("[data-v2-hero]")
          if (hero) {
            const layers = gsap.utils
              .toArray<HTMLElement>("[data-v2-depth]", hero)
              .map((layer) => ({
                depth: Number(layer.dataset.v2Depth || 10),
                x: gsap.quickTo(layer, "x", { duration: 0.6, ease: "power3.out" }),
                y: gsap.quickTo(layer, "y", { duration: 0.6, ease: "power3.out" }),
              }))
            const onMove = (e: MouseEvent) => {
              const r = hero.getBoundingClientRect()
              const nx = (e.clientX - r.left) / r.width - 0.5
              const ny = (e.clientY - r.top) / r.height - 0.5
              layers.forEach((l) => {
                l.x(nx * l.depth)
                l.y(ny * l.depth)
              })
            }
            hero.addEventListener("mousemove", onMove, { passive: true })
            cleanups.push(() => hero.removeEventListener("mousemove", onMove))
          }

          // Magnetic primary CTA
          el.querySelectorAll<HTMLElement>("[data-v2-magnetic]").forEach((btn) => {
            const xTo = gsap.quickTo(btn, "x", { duration: 0.4, ease: "power3.out" })
            const yTo = gsap.quickTo(btn, "y", { duration: 0.4, ease: "power3.out" })
            const onMove = (e: MouseEvent) => {
              const r = btn.getBoundingClientRect()
              xTo((e.clientX - (r.left + r.width / 2)) * 0.25)
              yTo((e.clientY - (r.top + r.height / 2)) * 0.35)
            }
            const onLeave = () => {
              xTo(0)
              yTo(0)
            }
            btn.addEventListener("mousemove", onMove, { passive: true })
            btn.addEventListener("mouseleave", onLeave)
            cleanups.push(() => {
              btn.removeEventListener("mousemove", onMove)
              btn.removeEventListener("mouseleave", onLeave)
            })
          })

          // Service card tilt
          el.querySelectorAll<HTMLElement>("[data-v2-tilt]").forEach((card) => {
            gsap.set(card, { transformPerspective: 900 })
            const rx = gsap.quickTo(card, "rotationX", { duration: 0.5, ease: "power3.out" })
            const ry = gsap.quickTo(card, "rotationY", { duration: 0.5, ease: "power3.out" })
            const onMove = (e: MouseEvent) => {
              const r = card.getBoundingClientRect()
              ry(((e.clientX - r.left) / r.width - 0.5) * 7)
              rx(-((e.clientY - r.top) / r.height - 0.5) * 7)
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
        },
      )
    }, el)

    return () => {
      cleanups.forEach((fn) => fn())
      ctx.revert() // kills ScrollTriggers, matchMedia and inline styles
    }
  }, [lang])

  return (
    <div ref={root}>
      {/* ================= HERO ================= */}
      <section
        data-v2-hero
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
              className="v2-slide absolute inset-0 h-full w-full object-cover"
              style={{ animationDelay: `${i * 5}s` }}
            />
          ))}
          <div className="absolute inset-0 bg-gradient-to-b from-[#0d051f]/90 via-[#1c0a42]/82 to-[#0d051f]/94" />
          <div className="v2-pixels absolute inset-0 opacity-25" />
        </div>

        <div className="relative mx-auto w-full max-w-6xl">
          <div>
            <p
              data-v2-badge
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
                <MaskedWords
                  text={t(UI.heroTitle)}
                  gradFrom={undefined}
                />
              </span>
            </h1>
            <p
              data-v2-hero-sub
              className="mt-6 max-w-2xl text-lg text-white/85"
            >
              {t(UI.heroSub)}
            </p>
            <div data-v2-hero-cta className="mt-9 flex flex-wrap items-center gap-3">
              <span className="v2-magnetic" data-v2-magnetic>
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
                className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-white/85 transition hover:text-white"
              >
                <Download className="h-4 w-4" aria-hidden />
                {t(UI.brochure)}
              </a>
            </div>
          </div>

          <div className="mt-12 flex flex-wrap gap-4">
            {[STATS[0], STATS[3]].map((st) => (
              <div
                key={st.label.en}
                data-v2-float
                className="rounded-3xl border border-white/25 bg-[#160a2e]/55 px-5 py-4"
              >
                <p className="font-display text-2xl font-extrabold text-[#c4b5fd]">
                  {st.value}
                  {st.suffix}
                </p>
                <p className="text-sm text-white/80">{t(st.label)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services marquee */}
      <div className="v2-mq border-y border-border py-5" dir="ltr" aria-hidden="true">
        <div className="v2-mq-track">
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
      <section className="mx-auto w-full max-w-6xl px-5 py-14 sm:py-20">
        <dl data-v2-group className="grid grid-cols-2 gap-x-4 gap-y-10 lg:grid-cols-4">
          {STATS.map((s) => (
            <div key={s.label.en} className="border-s-2 border-brand/50 ps-5">
              <dd className="whitespace-nowrap font-display text-4xl font-extrabold text-accent sm:text-5xl">
                <span data-v2-count={s.value}>{s.value}</span>
                {s.suffix}
              </dd>
              <dt className="mt-2 text-muted-foreground">{t(s.label)}</dt>
            </div>
          ))}
        </dl>
      </section>

      {/* ================= SERVICES ================= */}
      <section className="mx-auto w-full max-w-6xl px-5 py-14 sm:py-20">
        <SectionHead title={t(UI.servicesTitle)} sub={t(UI.servicesSub)} />
        <div data-v2-group className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s, i) => (
            <a
              key={s.slug}
              href={`#/services/${s.slug}`}
              data-v2-tilt
              className="v2-card group overflow-hidden rounded-[1.75rem] border border-border bg-surface transition-colors hover:border-brand/60"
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
              <div className="p-6">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-display text-xl font-bold">{t(s.title)}</h3>
                  <span className="v2-arrow grid h-9 w-9 shrink-0 place-items-center rounded-full border border-border text-accent">
                    <ArrowUpRight className="h-4 w-4" aria-hidden />
                  </span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {t(s.desc)}
                </p>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* ================= ABOUT / VALUES ================= */}
      <section className="mx-auto w-full max-w-6xl px-5 py-14 sm:py-20">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div data-v2-reveal>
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
            <div data-v2-reveal>
              <h2 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
                {t(UI.aboutTitle)}
              </h2>
              <p className="mt-4 text-lg text-muted-foreground">{t(UI.aboutSub)}</p>
            </div>
            <ul data-v2-group className="mt-8 grid gap-5 sm:grid-cols-2">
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
              data-v2-reveal
              href="#/about"
              className="mt-8 inline-flex min-h-12 items-center gap-2 rounded-full border border-border bg-surface px-6 font-semibold transition hover:border-brand"
            >
              {ar ? "تعرف علينا أكثر" : "More about us"}
              <ArrowUpRight className="flip h-4 w-4 text-accent" aria-hidden />
            </a>
          </div>
        </div>
      </section>

      {/* ================= PORTFOLIO TEASER ================= */}
      <section className="mx-auto w-full max-w-6xl px-5 py-14 sm:py-20">
        <SectionHead title={t(UI.workTitle)} />
        <div data-v2-group className="grid gap-5 md:grid-cols-2">
          {CASES.map((c, i) => (
            <article
              key={c.client}
              className="group overflow-hidden rounded-[1.75rem] border border-border bg-surface"
            >
              <div data-v2-clip className="overflow-hidden">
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
        <div data-v2-group className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {LOGO_PORTFOLIO.slice(0, 4).map((logo) => (
            <a
              key={logo.name}
              href="#/portfolio"
              className="grid place-items-center rounded-3xl border border-border bg-surface p-6 transition hover:border-brand/60"
            >
              <img
                src={logo.src}
                alt={logo.name}
                width={320}
                height={320}
                loading="lazy"
                decoding="async"
                className="aspect-square w-full max-w-28 object-contain"
              />
            </a>
          ))}
        </div>
        <a
          data-v2-reveal
          href="#/portfolio"
          className="mt-8 inline-flex min-h-12 items-center gap-2 rounded-full bg-brand px-7 font-semibold text-white shadow-lg shadow-[var(--glow)] transition hover:brightness-110"
        >
          {ar ? "شاهد أعمالنا" : "See our work"}
          <ArrowUpRight className="flip h-4 w-4" aria-hidden />
        </a>
      </section>

      {/* ================= CLIENTELE (same as V1 home) ================= */}
      <section className="mx-auto w-full max-w-6xl px-5 py-14 sm:py-20">
        <p data-v2-reveal className="mb-8 text-center text-sm font-semibold uppercase tracking-wide text-muted-foreground">
          {t(UI.clienteleTitle)}
        </p>
        <ul data-v2-group className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {CLIENT_LOGOS.map((logo) => (
            <li key={logo.name} className="flex flex-col items-center justify-center gap-2 rounded-3xl border border-border bg-white px-4 py-5">
              <img src={logo.src} alt={`${logo.name} logo`} loading="lazy" decoding="async" className="h-14 w-full object-contain" />
              <span className="text-center text-xs font-medium text-[#5b5470]">{logo.name}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* ================= TESTIMONIALS (same as V1 home) ================= */}
      <section className="mx-auto w-full max-w-6xl px-5 py-14 sm:py-20" aria-label={t(UI.testimonialsTitle)}>
        <SectionHead title={t(UI.testimonialsTitle)} />
        <div data-v2-group className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {TESTIMONIALS.map((tm) => (
            <figure key={tm.name} className="rounded-[1.75rem] border border-border bg-surface p-7">
              <blockquote className="leading-relaxed text-muted-foreground">{t(tm.quote)}</blockquote>
              <figcaption className="mt-5">
                <p className="font-display font-bold">{tm.name}</p>
                <p className="text-sm text-muted-foreground">{tm.role}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* ================= PROCESS ================= */}
      <section data-v2-process className="mx-auto w-full max-w-6xl px-5 py-14 sm:py-20">
        <SectionHead title={t(UI.processTitle)} />
        <div aria-hidden className="relative mb-10 h-1 rounded-full bg-border">
          <div
            data-v2-progress
            className="v2-progress absolute inset-0 rounded-full bg-brand"
          />
        </div>
        <ol className="grid gap-8 sm:grid-cols-2 lg:grid-cols-5 lg:gap-5">
          {PROCESS.map((step, i) => (
            <li key={step.title.en} data-v2-step>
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
        <div data-v2-group className="grid grid-cols-2 gap-3 lg:grid-cols-3">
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
        <div data-v2-group className="mx-auto max-w-3xl space-y-3">
          {FAQS.map((f) => (
            <details
              key={f.q.en}
              name="faq-v2"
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
          data-v2-reveal
          className="relative overflow-hidden rounded-[2rem] border border-border bg-surface px-6 py-14 text-center sm:px-12"
        >
          <div aria-hidden className="v2-pixels absolute inset-0 opacity-25" />
          <div aria-hidden className="v2-fade absolute inset-0" />
          <div className="relative">
            <h2 className="mx-auto max-w-2xl font-display text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
              {t(UI.contactTitle)}
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-lg text-muted-foreground">
              {t(UI.contactSub)}
            </p>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
              <span className="v2-magnetic" data-v2-magnetic>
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
                className="inline-flex min-h-12 items-center gap-2 rounded-full border border-white/40 bg-white/10 px-7 font-semibold text-white transition hover:border-white"
              >
                {t(UI.nav.contact)}
                <ArrowUpRight className="flip h-4 w-4 text-accent" aria-hidden />
              </a>
            </div>
          </div>
        </div>
        <p className="mt-8 text-center text-sm text-muted-foreground">
          {ar ? "هذه نسخة تجريبية (V2). " : "This is the experimental V2 homepage. "}
          <a href="#/" className="font-semibold text-accent underline underline-offset-2">
            {ar ? "العودة إلى النسخة الحالية" : "Back to the current homepage"}
          </a>
        </p>
      </section>
    </div>
  )
}
