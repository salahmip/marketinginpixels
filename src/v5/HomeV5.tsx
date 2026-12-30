import { useEffect, useLayoutEffect, useRef } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import {
  ArrowUpRight,
  Check,
  
  MessageCircle,
  Star,
} from "lucide-react"
import {
  
  CASES,
  
  
  SERVICES,
  STATS,
  TESTIMONIALS,
  UI,
  VALUES,
  waLink,
  type Lang,
} from "../data/content"
import { AVATARS } from "../data/images"
import {
  IMG_MAESTROS,
  IMG_ROSEWATER,
} from "../assets/generated"
import "./v5.css"
import { AboutVenn, BlurImg, Clientele, Counter, CtaBand, FaqList, IndustriesSection, ProcessSection, Section, ServiceCard, StatsStrip, Testimonials, WhyChooseUs } from "../App"

gsap.registerPlugin(ScrollTrigger)

type T = (v: Record<Lang, string>) => string







/** Signature V5: word formed by moving pixels. Particles assemble into
    each word, reshape into the next, and scatter/reform around pointer. */
function PixelWord({ ar }: { ar: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const canvas = ref.current; if (!canvas) return
    const ctx = canvas.getContext("2d"); if (!ctx) return
    const words = ar ? ["رؤية", "علامات", "محتوى", "نمو"] : ["ideas", "vision", "brands", "content"]
    let W = 0, H = 0, raf = 0, visible = true, wi = 0, lastSwitch = performance.now()
    const pointer = { x: -9999, y: -9999 }
    type P = { x: number; y: number; tx: number; ty: number; vx: number; vy: number; s: number; c: string }
    let parts: P[] = []
    const colors = ["#c400e6", "#bf00ff", "#a21caf", "#9333ea", "#d400f5"]
    function targets(word: string) {
      const off = document.createElement("canvas"); off.width = W; off.height = H
      const o = off.getContext("2d"); if (!o) return []
      let fs = H * 0.96
      o.font = `900 ${fs}px Cairo, system-ui, sans-serif`
      const tw = o.measureText(word).width || 1
      fs = Math.min(fs, fs * (W * 0.94) / tw)
      o.font = `900 ${fs}px Cairo, system-ui, sans-serif`
      o.textAlign = "center"; o.textBaseline = "middle"; o.fillStyle = "#fff"
      o.fillText(word, W / 2, H / 2)
      const data = o.getImageData(0, 0, W, H).data
      const pts: [number, number][] = []
      const gap = W < 480 ? 4 : 5
      for (let y = 0; y < H; y += gap) for (let x = 0; x < W; x += gap)
        if (data[(y * W + x) * 4 + 3] > 140) pts.push([x, y])
      const cap = 3200
      if (pts.length > cap) { const step = pts.length / cap; return Array.from({length: cap}, (_, i) => pts[Math.floor(i * step)]) }
      return pts
    }
    function setWord(word: string, scatter: boolean) {
      const pts = targets(word)
      while (parts.length < pts.length) parts.push({ x: Math.random() * W, y: Math.random() * H, tx: 0, ty: 0, vx: 0, vy: 0, s: (W < 480 ? 3.4 : 4.3) + Math.random() * 0.5, c: colors[Math.floor(Math.random() * colors.length)] })
      parts = parts.slice(0, Math.max(pts.length, 1))
      pts.forEach(([x, y], i) => { parts[i].tx = x; parts[i].ty = y; parts[i].s = (W < 480 ? 3.4 : 4.3) + (i % 5) * 0.12; if (scatter) { parts[i].vx += (Math.random() - .5) * 7; parts[i].vy += (Math.random() - .5) * 7 } })
    }
    function resize() {
      const r = canvas!.getBoundingClientRect()
      W = Math.max(280, Math.floor(r.width)); H = Math.max(90, Math.floor(r.height))
      const dpr = Math.min(window.devicePixelRatio || 1, 1.6)
      canvas!.width = W * dpr; canvas!.height = H * dpr
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0)
      setWord(words[wi], false)
    }
    function frame(now: number) {
      raf = requestAnimationFrame(frame)
      if (!visible || document.hidden) return
      if (now - lastSwitch > 2600) { lastSwitch = now; wi = (wi + 1) % words.length; setWord(words[wi], true) }
      ctx!.clearRect(0, 0, W, H)
      for (const p of parts) {
        const dx = p.x - pointer.x, dy = p.y - pointer.y, d2 = dx * dx + dy * dy
        if (d2 < 8100) { const d = Math.sqrt(d2) || 1, f = (90 - d) / 90 * 2.6; p.vx += dx / d * f; p.vy += dy / d * f }
        p.vx += (p.tx - p.x) * 0.045; p.vy += (p.ty - p.y) * 0.045
        p.vx *= 0.82; p.vy *= 0.82; p.x += p.vx; p.y += p.vy
        ctx!.fillStyle = p.c; ctx!.fillRect(p.x - p.s / 2, p.y - p.s / 2, p.s, p.s)
      }
    }
    const move = (e: PointerEvent) => { const r = canvas!.getBoundingClientRect(); pointer.x = e.clientX - r.left; pointer.y = e.clientY - r.top }
    const leave = () => { pointer.x = -9999; pointer.y = -9999 }
    canvas.addEventListener("pointermove", move); canvas.addEventListener("pointerdown", move); canvas.addEventListener("pointerleave", leave)
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting }, { threshold: 0.05 }); io.observe(canvas)
    const ro = new ResizeObserver(resize); ro.observe(canvas)
    resize(); raf = requestAnimationFrame(frame)
    return () => { cancelAnimationFrame(raf); io.disconnect(); ro.disconnect(); canvas.removeEventListener("pointermove", move); canvas.removeEventListener("pointerdown", move); canvas.removeEventListener("pointerleave", leave) }
  }, [ar])
  return <canvas ref={ref} aria-hidden className="v5-pixel-word mx-auto block h-[clamp(150px,30vh,300px)] w-[min(1120px,96vw)] max-w-none touch-none" />
}


export default function HomeV5({ lang, t }: { lang: Lang; t: T }) {
  const root = useRef<HTMLDivElement>(null)
  const ar = lang === "ar"

  useLayoutEffect(() => {
    const el = root.current
    if (!el) return
    // Owner rule: no reduced-motion gate (it froze all animation on his device).

    const ctx = gsap.context(() => {
      /* ---------- Hero entrance (above the fold, runs immediately) ---------- */
      // Hero cards keep a slight mockup rotation at rest (data-v5-base-rot);
      // entrance and hover return to it, never to 0.
      gsap
        .timeline({ defaults: { ease: "power3.out" } })
        .from("[data-v5-badge]", { y: 16, duration: 0.5, clearProps: "transform" })
        .from("[data-v5-word]", { yPercent: 115, duration: 0.85, stagger: 0.07, clearProps: "transform" }, "-=0.25")
        .from("[data-v5-hero-sub]", { y: 24, duration: 0.6, clearProps: "transform" }, "-=0.45")
        .from("[data-v5-hero-cta] > *", { y: 20, duration: 0.5, stagger: 0.09, clearProps: "transform" }, "-=0.35")
        .from("[data-v5-hero-avatars]", { y: 16, duration: 0.5, clearProps: "transform" }, "-=0.3")

      /* ---------- Reveals: NEVER stay invisible ----------
         immediateRender:false means nothing is hidden before its trigger;
         start "top 95%" + once:true; jump-scroll fires the trigger too. */
      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((node) => {
        const head = node.dataset.reveal === "head"
        gsap.from(node, {
          x: head ? (ar ? 40 : -40) : 0,
          y: head ? 0 : 18,
          duration: 0.95,
          ease: "power2.out",
          immediateRender: false,
          clearProps: "opacity,transform",
          scrollTrigger: {
            trigger: node,
            start: "top 92%",
            once: true,
            onEnter: () => { node.dataset.revealed = "1" },
          },
        })
      })
      gsap.utils.toArray<HTMLElement>("[data-reveal-group]").forEach((group) => {
        gsap.from(group.children, {
          y: 18,
          duration: 0.85,
          ease: "power2.out",
          stagger: 0.1,
          immediateRender: false,
          clearProps: "opacity,transform",
          scrollTrigger: {
            trigger: group,
            start: "top 92%",
            once: true,
            onEnter: () => { group.dataset.revealed = "1" },
          },
        })
      })

      /* ---------- Stats counters (final value is the JSX text) ---------- */
      gsap.utils.toArray<HTMLElement>("[data-v5-count]").forEach((node) => {
        const end = Number(node.dataset.v5Count || 0)
        const obj = { v: 0 }
        gsap.to(obj, {
          v: end,
          duration: 1.6,
          ease: "power2.out",
          immediateRender: false,
          scrollTrigger: {
            trigger: node,
            start: "top 92%",
            once: true,
            onEnter: () => { node.textContent = "0" },
          },
          onUpdate: () => { node.textContent = String(Math.round(obj.v)) },
          onComplete: () => { node.textContent = String(end) },
        })
      })

      /* ---------- Principle 7: scroll-linked motion (no pin) ---------- */
      gsap.to("[data-v5-scroll-progress]", { scaleX: 1, ease: "none",
        scrollTrigger: { trigger: el, start: "top top", end: "bottom bottom", scrub: 0.3 } })
      gsap.to("[data-v5-hero-copy]", { y: -36, ease: "none",
        scrollTrigger: { trigger: "[data-v5-hero]", start: "top top", end: "bottom top", scrub: true } })

      /* ---------- Process line scrub ----------
         Process stays in normal flow; the line scrubs scaleX only and
         content is visible by default. */
      const steps = gsap.utils.toArray<HTMLElement>("[data-v5-step]")
      gsap.to("[data-v5-progress]", {
        scaleX: 1,
        ease: "none",
        scrollTrigger: {
          trigger: "[data-v5-process]",
          start: "top 80%",
          end: "bottom 55%",
          scrub: 0.8,
          invalidateOnRefresh: true,
          onUpdate: (self) => activateSteps(steps, self.progress),
          onLeave: () => activateSteps(steps, 1),
          onLeaveBack: () => activateSteps(steps, 0),
        },
      })

      /* ---------- Interactive hover: tilt + lift + spotlight + chip parallax ----------
         Desktop pointer:fine only. Mobile/touch: no hover dependence. */
      if (window.matchMedia("(pointer: fine)").matches) {
        el.querySelectorAll<HTMLElement>("[data-v5-tilt]").forEach((card) => {
          // Hero cards tilt hard and follow the cursor angle (+-12deg Y,
          // +-10deg X); grid cards stay subtler. Perspective lives on the
          // parent wrapper (.v5-tilt-wrap) + preserve-3d chain in v5.css,
          // float animation is on a separate wrapper so it never fights tilt.
          const heroCard = false
          const maxY = heroCard ? 24 : 12
          const maxX = heroCard ? 20 : 12
          gsap.set(card, { transformPerspective: 1200 })
          const baseRot = Number(card.dataset.v5BaseRot || 0)
          const rz = gsap.quickTo(card, "rotation", { duration: 0.5, ease: "power3.out" })
          const rx = gsap.quickTo(card, "rotationX", { duration: 0.5, ease: "power3.out" })
          const ry = gsap.quickTo(card, "rotationY", { duration: 0.5, ease: "power3.out" })
          const lift = gsap.quickTo(card, "y", { duration: 0.5, ease: "power3.out" })
          const scale = gsap.quickTo(card, "scale", { duration: 0.5, ease: "power3.out" })
          card.addEventListener("mouseenter", () => { if (heroCard) el.dataset.v5CardHover = "1" })
          card.addEventListener("mousemove", (e) => {
            // Overlapping hero cards: only the topmost card under the cursor
            // (the event target's own card) may tilt; never the one beneath.
            if ((e.target as HTMLElement).closest("[data-v5-tilt]") !== card) return
            const r = card.getBoundingClientRect()
            const px = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width))
            const py = Math.min(1, Math.max(0, (e.clientY - r.top) / r.height))
            ry((px - 0.5) * maxY)
            rx(-(py - 0.5) * maxX)
            rz(baseRot + (px - 0.5) * 2)
            lift(heroCard ? -10 : -8)
            scale(heroCard ? 1.02 : 1.015)
            card.style.setProperty("--mx", `${px * 100}%`)
            card.style.setProperty("--my", `${py * 100}%`)
          }, { passive: true })
          card.addEventListener("mouseleave", () => {
            rx(0); ry(0); rz(baseRot); lift(0); scale(1)
            if (heroCard) delete el.dataset.v5CardHover
          })
        })
      }

      function activateSteps(steps: HTMLElement[], progress: number) {
        const active = Math.min(steps.length, Math.floor(progress * steps.length) + (progress > 0 ? 1 : 0))
        steps.forEach((step, i) => {
          const on = i < active
          step.classList.toggle("v5-step-on", on)
          gsap.to(step, { opacity: on ? 1 : 0.4, duration: 0.35, overwrite: "auto" })
        })
      }
    }, el)

    /* ---------- Testimonials: auto-marquee + cursor drag (like V1) ----------
       JS rAF drives offset so dragging and auto-move share one transform;
       auto-move pauses only while dragging, then resumes. */
    const tmViewport = el.querySelector<HTMLElement>("[data-v5-tm-viewport]")
    const tmTrack = el.querySelector<HTMLElement>("[data-v5-tm-track]")
    let tmCleanup = () => {}
    if (tmViewport && tmTrack) {
      let offset = 0
      let dragging = false
      let startX = 0
      let startOffset = 0
      let last = performance.now()
      let rafId = 0
      const wrap = () => {
        const half = tmTrack.scrollWidth / 2
        if (half > 0) offset = ((offset % half) + half) % half
        tmTrack.style.transform = `translate3d(${-offset}px,0,0)`
      }
      const tick = (now: number) => {
        const dt = Math.min(64, now - last)
        last = now
        if (!dragging) { offset += dt * 0.045; wrap() }
        rafId = requestAnimationFrame(tick)
      }
      rafId = requestAnimationFrame(tick)
      const down = (e: PointerEvent) => {
        dragging = true; startX = e.clientX; startOffset = offset
        tmViewport.setPointerCapture(e.pointerId)
        tmViewport.classList.add("v5-dragging")
      }
      const move = (e: PointerEvent) => {
        if (!dragging) return
        offset = startOffset - (e.clientX - startX)
        wrap()
      }
      const up = () => { dragging = false; tmViewport.classList.remove("v5-dragging") }
      tmViewport.addEventListener("pointerdown", down)
      tmViewport.addEventListener("pointermove", move)
      tmViewport.addEventListener("pointerup", up)
      tmViewport.addEventListener("pointercancel", up)
      tmCleanup = () => {
        cancelAnimationFrame(rafId)
        tmViewport.removeEventListener("pointerdown", down)
        tmViewport.removeEventListener("pointermove", move)
        tmViewport.removeEventListener("pointerup", up)
        tmViewport.removeEventListener("pointercancel", up)
      }
    }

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
      el.querySelectorAll<HTMLElement>("[data-v5-count]").forEach((node) => {
        if (node.getBoundingClientRect().bottom < 0) node.textContent = node.dataset.v5Count || node.textContent
      })
      // Services fail-safe: cards/head always visible.
      el.querySelectorAll<HTMLElement>("[data-v5-services] [data-reveal], [data-v5-services] .v5-card").forEach((node) => {
        gsap.set(node, { clearProps: "opacity,visibility" })
        node.style.opacity = "1"
        node.style.visibility = "visible"
      })
      ScrollTrigger.refresh()
      const process = el.querySelector<HTMLElement>("[data-v5-process]")
      if (process && process.getBoundingClientRect().bottom < 0) {
        el.querySelectorAll<HTMLElement>("[data-v5-step]").forEach((s) => {
          s.classList.add("v5-step-on")
          gsap.set(s, { opacity: 1 })
        })
      }
    }, 1200)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener("load", onLoad)
      window.clearTimeout(safety)
      tmCleanup()
      ctx.revert() // kills ScrollTriggers and inline styles
    }
  }, [lang, ar])

  return (
    <div ref={root} className="v5-root overflow-x-clip">
      <div aria-hidden data-v5-scroll-progress className="v5-scroll-progress" />
      {/* ================= HERO V5: full-screen dark WebGL, centered ================= */}
      <section data-v5-hero className="v5-hero relative flex h-[100svh] flex-col overflow-hidden px-5 pt-24 text-[#120e1d] dark:text-white sm:px-8 sm:pt-28">
        <div aria-hidden className="v5-pixels absolute inset-0 opacity-20" />
        <div data-v5-hero-copy className="relative mx-auto flex w-full max-w-6xl flex-1 flex-col items-center justify-center pb-6 text-center">
          <p data-v5-badge className="text-base font-semibold text-[#7c3aed] dark:text-[#c4b5fd] sm:text-lg">
            {ar ? "وكالة تسويق رقمي · أبوظبي، الإمارات" : "Digital marketing agency · Abu Dhabi, UAE"}
          </p>
          <h1 className="mt-4 font-display font-extrabold tracking-tight" aria-label={t(UI.heroTitle)}>
            <span aria-hidden className="block text-[clamp(2.2rem,6.2vh,5rem)] leading-none">{ar ? "نحوّل" : "We bring your"}</span>
            <PixelWord ar={ar} />
            <span aria-hidden className="block text-[clamp(2.2rem,6.2vh,5rem)] leading-none">{ar ? "إلى حياة" : "to life."}</span>
          </h1>
          <p data-v5-hero-sub className="mt-4 max-w-3xl text-base sm:text-lg leading-relaxed text-[#554e6b] dark:text-[#d8d0ef] sm:text-xl">{t(UI.heroSub)}</p>
          <div data-v5-hero-cta className="mt-5 flex flex-wrap items-center justify-center gap-3">
            <a href={waLink(t(UI.waHero))} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center gap-2 rounded-full bg-[#7c3aed] px-8 font-semibold text-white shadow-lg shadow-[#7c3aed]/40 transition hover:bg-[#6d28d9]">
              <MessageCircle className="h-5 w-5" aria-hidden />{t(UI.heroCta)}
            </a>
            <a href="#/services" className="inline-flex min-h-12 items-center gap-2 rounded-full border border-[#120e1d]/15 bg-white/60 px-8 font-semibold text-[#120e1d] transition hover:border-[#a78bfa] dark:border-white/25 dark:bg-white/5 dark:text-white">
              {t(UI.heroCta2)}<ArrowUpRight className="flip h-4 w-4 text-[#c4b5fd]" aria-hidden />
            </a>
          </div>
          <div data-v5-hero-avatars className="mt-5 flex items-center gap-4">
            <span className="flex -space-x-3 rtl:space-x-reverse">
              {TESTIMONIALS.filter((tm) => AVATARS[tm.name]).slice(0, 4).map((tm) => (
                <img key={tm.name} src={AVATARS[tm.name]} alt="" width={44} height={44} loading="lazy" decoding="async" className="h-11 w-11 rounded-full border-2 border-white dark:border-[#1b0b3d] object-cover" />
              ))}
            </span>
            <span aria-hidden className="flex gap-0.5 text-[#c4b5fd]">{[0,1,2,3,4].map((i)=>(<Star key={i} className="h-4 w-4 fill-current" />))}</span>
          </div>
        </div>
        <div className="v5-mq relative -mx-5 border-t border-[#120e1d]/10 py-5 dark:border-white/15 sm:-mx-8" dir="ltr" aria-hidden="true">
          <div className="v5-mq-track">
            {[0,1].map((half)=>(
              <div key={half} className="flex items-center ps-5 sm:ps-8">
                {[...SERVICES.map((sv)=>t(sv.title)), ar?"التصوير":"Photography", ar?"الفيديو":"Videography"].map((label)=>(
                  <span key={`${half}-${label}`} className="flex items-center gap-6 pe-6 font-display text-lg font-semibold text-[#554e6b] dark:text-[#ddd3f7]">{label}<span className="h-2 w-2 shrink-0 bg-[#a78bfa]" /></span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

<StatsStrip stats={STATS} t={t} />

      <div className="mq-viewport border-b border-border py-5" dir="ltr" aria-hidden="true">
        <div className="mq-track" style={{ "--mq-duration": "30s" } as React.CSSProperties}>
          {[0, 1].map((half) => (
            <div key={half} className="mq-half">
              {SERVICES.map((s) => (
                <span key={`${half}-${s.slug}`} className="flex items-center gap-6 pe-6 font-display text-lg font-semibold text-muted-foreground">
                  {t(s.title)}
                  <span className="h-2 w-2 shrink-0 bg-brand" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <Section title={t(UI.servicesTitle)} sub={t(UI.servicesSub)}>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s) => (
            <ServiceCard key={s.slug} s={s} lang={lang} t={t} />
          ))}
        </div>
      </Section>

      <section className="mx-auto w-full max-w-6xl px-5 pb-14 sm:pb-20">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <AboutVenn lang={lang} />
          <div className="rv">
            <h2 className="font-display text-2xl font-bold tracking-tight sm:text-3xl lg:text-4xl">{t(UI.aboutTitle)}</h2>
            <p className="mt-4 text-lg text-muted-foreground">{t(UI.aboutSub)}</p>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {VALUES.slice(0, 3).map((v) => (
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
            <a href="#/about" className="mt-7 inline-flex min-h-12 items-center gap-2 rounded-full border border-border bg-surface px-6 font-semibold transition hover:border-brand">
              {lang === "ar" ? "تعرف علينا أكثر" : "More about us"}
              <ArrowUpRight className="flip h-4 w-4 text-accent" aria-hidden />
            </a>
          </div>
        </div>
      </section>

      <WhyChooseUs lang={lang} />

      <Section title={t(UI.workTitle)}>
        <div className="grid gap-4 md:grid-cols-2">
          {CASES.map((c, i) => (
            <article key={c.client} className="rv group hover-lift relative overflow-hidden rounded-3xl border border-border bg-surface">
              <BlurImg src={i === 0 ? IMG_MAESTROS : IMG_ROSEWATER} alt={c.client} className="aspect-[16/9]" imgClassName="group-hover:scale-[1.04]" />
              <div className="p-7">
                <p className="text-sm font-semibold uppercase tracking-wide text-accent">{t(c.tag)}</p>
                <p className="mt-3 font-display text-5xl font-extrabold tracking-tight sm:text-6xl">
                  <Counter value={parseInt(c.metric, 10)} suffix="x" />
                  <span className="ms-3 align-middle font-display text-xl font-semibold text-muted-foreground">{t(c.result)}</span>
                </p>
                <p className="mt-3 font-medium">{c.client}</p>
                <a href="#/contact" className="mt-5 inline-flex min-h-11 items-center gap-2 font-semibold text-accent transition hover:brightness-125">
                  {lang === "ar" ? "ابدأ مشروعك" : "Start your project"}
                  <ArrowUpRight className="flip h-4 w-4" aria-hidden />
                </a>
              </div>
            </article>
          ))}
        </div>
        <div className="mt-14">
          <Clientele lang={lang} t={t} />
        </div>
      </Section>

      <ProcessSection lang={lang} t={t} />
      <IndustriesSection lang={lang} />

      <section className="py-14 sm:py-20" aria-label={t(UI.testimonialsTitle)}>
        <div className="mx-auto w-full max-w-6xl px-5">
          <h2 className="rv mb-10 max-w-2xl font-display text-2xl font-bold tracking-tight sm:text-3xl lg:text-4xl">{t(UI.testimonialsTitle)}</h2>
        </div>
        <Testimonials lang={lang} />
      </section>

      <Section title={t(UI.faqTitle)}>
        <FaqList lang={lang} t={t} />
      </Section>

      <CtaBand lang={lang} t={t} />
        </div>
  )
}
