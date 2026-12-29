import { useLayoutEffect, useRef } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import {
  ArrowUpRight,
  Camera,
  Check,
  ChevronDown,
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

/** Whole-word mask reveal. Never splits characters, so Arabic joining is safe.
    One word in violet, hand-drawn underline stroke under the last word. */
function MaskedWords({ text, violetIndex }: { text: string; violetIndex: number }) {
  const words = text.split(" ")
  return (
    <>
      {words.map((w, i) => (
        <span key={i} className="v4-mask">
          <span
            data-v4-word
            className={`v4-word relative ${i === violetIndex ? "text-[#6d28d9] dark:text-[#a78bfa]" : ""}`}
          >
            {w}
            {i === words.length - 1 ? (
              <svg
                aria-hidden
                viewBox="0 0 120 12"
                preserveAspectRatio="none"
                className="absolute -bottom-1 start-0 h-[0.14em] w-full text-[#7c3aed]"
              >
                <path d="M3 9 C 35 3, 80 2, 117 6" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
              </svg>
            ) : null}
          </span>
        </span>
      ))}
    </>
  )
}

/** Heading that slides in inside an overflow clip (data-reveal="head"). */
function SectionHead({ title, sub }: { title: string; sub?: string }) {
  return (
    <div className="v4-headclip mb-10 max-w-4xl sm:mb-14">
      <div data-reveal="head">
        <h2 className="v4-display font-display font-extrabold tracking-tight">
          {title.split(" ").slice(0,-1).join(" ")}{" "}
          <span className="text-[#6d28d9] dark:text-[#a78bfa]">{title.split(" ").slice(-1)}</span>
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
    <section className="mx-auto w-full max-w-6xl px-5 sm:px-8 pt-14 sm:pt-20">
      <div className="mx-auto max-w-2xl text-center">
        <div className="v4-headclip">
          <h2 data-reveal="head" className="v4-display font-display font-extrabold tracking-tight">
            {lang === "ar" ? "لماذا تختارنا؟" : "Why choose us?"}
          </h2>
        </div>
        <p data-reveal className="mt-5 text-lg text-muted-foreground">
          {lang === "ar"
            ? "لدينا سجل يفوق 85% من العملاء العائدين. نقاط تميزنا تضعنا في المقدمة في سوق دائم النمو."
            : "We have a track record of over 85% returning clients. Our unique selling points set us apart in this ever-growing market."}
        </p>
      </div>
      <div className="mt-10 grid items-center gap-10 sm:mt-14 lg:grid-cols-[1fr_auto_1fr]">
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


/** Principle 5: lightweight WebGL hero shader (no three.js). One violet
    accent only, DPR capped, paused offscreen/hidden, gradient fallback
    (.v4-hero) shows if WebGL is unavailable. */
function HeroShader() {
  const ref = useRef<HTMLCanvasElement>(null)
  useLayoutEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const gl = canvas.getContext("webgl", { antialias: false, alpha: true, powerPreference: "low-power" })
    if (!gl) return
    const vs = "attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}"
    const fs = `precision mediump float;uniform float uT;uniform vec2 uR;uniform float uDark;
      float wave(vec2 q,float t){return sin(q.x*3.1+t)*.5+sin(q.y*4.3-t*1.3)*.35+sin((q.x+q.y)*2.2+t*.7)*.45;}
      void main(){vec2 uv=gl_FragCoord.xy/uR;vec2 q=uv;q.x*=uR.x/uR.y;
      float w=wave(q,uT*.35)*.5+.5;float bands=smoothstep(.35,.95,w);
      vec3 base=mix(vec3(.965,.945,1.),vec3(.035,.02,.09),uDark);
      vec3 accent=mix(vec3(.486,.227,.929),vec3(.427,.157,.851),uDark);
      vec3 col=mix(base,accent,bands*mix(.20,.42,uDark));
      float glow=smoothstep(.9,.1,distance(uv,vec2(.82,.88)));
      col+=accent*glow*mix(.10,.22,uDark);
      gl_FragColor=vec4(col,1.);}`
    const sh=(type:number,src:string)=>{const o=gl.createShader(type)!;gl.shaderSource(o,src);gl.compileShader(o);return o}
    const prog=gl.createProgram()!
    gl.attachShader(prog,sh(gl.VERTEX_SHADER,vs));gl.attachShader(prog,sh(gl.FRAGMENT_SHADER,fs));gl.linkProgram(prog)
    if(!gl.getProgramParameter(prog,gl.LINK_STATUS))return
    gl.useProgram(prog)
    const buf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buf)
    gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW)
    const loc=gl.getAttribLocation(prog,"p");gl.enableVertexAttribArray(loc);gl.vertexAttribPointer(loc,2,gl.FLOAT,false,0,0)
    const uT=gl.getUniformLocation(prog,"uT"),uR=gl.getUniformLocation(prog,"uR"),uDark=gl.getUniformLocation(prog,"uDark")
    let raf=0,visible=true,running=false
    const resize=()=>{const dpr=Math.min(window.devicePixelRatio||1,1.25);const r=canvas.getBoundingClientRect()
      canvas.width=Math.max(2,Math.round(r.width*dpr*.6));canvas.height=Math.max(2,Math.round(r.height*dpr*.6));gl.viewport(0,0,canvas.width,canvas.height)}
    resize();window.addEventListener("resize",resize)
    const frame=(now:number)=>{if(!visible||document.hidden){running=false;return}
      gl.uniform1f(uT,now/1000);gl.uniform2f(uR,canvas.width,canvas.height)
      gl.uniform1f(uDark,document.documentElement.dataset.theme==="dark"?1:0)
      gl.drawArrays(gl.TRIANGLES,0,3);raf=requestAnimationFrame(frame)}
    const start=()=>{if(!running){running=true;raf=requestAnimationFrame(frame)}}
    const io=new IntersectionObserver(([e])=>{visible=e.isIntersecting;if(visible)start()},{threshold:0})
    io.observe(canvas);start()
    const onVis=()=>{if(!document.hidden&&visible)start()}
    document.addEventListener("visibilitychange",onVis)
    return ()=>{cancelAnimationFrame(raf);io.disconnect();window.removeEventListener("resize",resize);document.removeEventListener("visibilitychange",onVis)}
  },[])
  return <canvas ref={ref} aria-hidden className="v4-shader absolute inset-0 h-full w-full" />
}

export default function HomeV4({ lang, t }: { lang: Lang; t: T }) {
  const root = useRef<HTMLDivElement>(null)
  const ar = lang === "ar"

  useLayoutEffect(() => {
    const el = root.current
    if (!el) return
    // Owner rule: no reduced-motion gate (it froze all animation on his device).

    const ctx = gsap.context(() => {
      /* ---------- Hero entrance (above the fold, runs immediately) ---------- */
      // Hero cards keep a slight mockup rotation at rest (data-v4-base-rot);
      // entrance and hover return to it, never to 0.
      gsap.set("[data-v4-hero-card]", {
        rotation: (_i: number, t: HTMLElement) => Number(t.dataset.v4BaseRot || 0),
      })
      gsap
        .timeline({ defaults: { ease: "power3.out" } })
        .from("[data-v4-badge]", { y: 16, duration: 0.5, clearProps: "transform" })
        .from("[data-v4-word]", { yPercent: 115, duration: 0.85, stagger: 0.07, clearProps: "transform" }, "-=0.25")
        .from("[data-v4-hero-sub]", { y: 24, duration: 0.6, clearProps: "transform" }, "-=0.45")
        .from("[data-v4-hero-cta] > *", { y: 20, duration: 0.5, stagger: 0.09, clearProps: "transform" }, "-=0.35")
        .from("[data-v4-hero-card]", { y: 44, rotation: (_i: number, t: HTMLElement) => Number(t.dataset.v4BaseRot || 0) + 2.5, duration: 0.9, stagger: 0.14 }, "-=0.55")

      /* ---------- Hero chart: line draws itself, dot rides it, loops ----------
         Path is fully drawn in JSX, so no-JS / reduced-motion shows it static. */
      const chartPath = el.querySelector<SVGPathElement>("[data-v4-chart-path]")
      const chartDot = el.querySelector<SVGCircleElement>("[data-v4-chart-dot]")
      const chartArea = el.querySelector<SVGPathElement>("[data-v4-chart-area]")
      if (chartPath && chartDot) {
        const len = chartPath.getTotalLength()
        const draw = { p: 0 }
        const placeDot = () => {
          const pt = chartPath.getPointAtLength(draw.p * len)
          chartDot.setAttribute("cx", String(pt.x))
          chartDot.setAttribute("cy", String(pt.y))
        }
        gsap.set(chartPath, { strokeDasharray: len })
        gsap
          .timeline({ repeat: -1, repeatDelay: 0.9, defaults: { ease: "power2.inOut" } })
          .set(chartPath, { strokeDashoffset: len })
          .set(chartDot, { opacity: 1 })
          .fromTo(draw, { p: 0 }, { p: 1, duration: 2.6, onUpdate: placeDot }, 0)
          .to(chartPath, { strokeDashoffset: 0, duration: 2.6 }, 0)
          .fromTo(chartArea, { opacity: 0.04 }, { opacity: 0.18, duration: 2.6 }, 0)
          .to(chartDot, { scale: 1.6, transformOrigin: "center", duration: 0.28, yoyo: true, repeat: 1 })
          .to({}, { duration: 0.7 })
          .to([chartPath, chartDot, chartArea], { opacity: 0, duration: 0.45 })
          .set([chartPath, chartArea], { opacity: 1 })
          .set(chartDot, { scale: 1 })
      }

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
      gsap.utils.toArray<HTMLElement>("[data-v4-count]").forEach((node) => {
        const end = Number(node.dataset.v4Count || 0)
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
      gsap.to("[data-v4-scroll-progress]", { scaleX: 1, ease: "none",
        scrollTrigger: { trigger: el, start: "top top", end: "bottom bottom", scrub: 0.3 } })
      gsap.to("[data-v4-hero-copy]", { y: -36, ease: "none",
        scrollTrigger: { trigger: "[data-v4-hero]", start: "top top", end: "bottom top", scrub: true } })
      gsap.to("[data-v4-hero-stage]", { y: 44, ease: "none",
        scrollTrigger: { trigger: "[data-v4-hero]", start: "top top", end: "bottom top", scrub: true } })

      /* ---------- Process line scrub ----------
         Process stays in normal flow; the line scrubs scaleX only and
         content is visible by default. */
      const steps = gsap.utils.toArray<HTMLElement>("[data-v4-step]")
      gsap.to("[data-v4-progress]", {
        scaleX: 1,
        ease: "none",
        scrollTrigger: {
          trigger: "[data-v4-process]",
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
        el.querySelectorAll<HTMLElement>("[data-v4-tilt]").forEach((card) => {
          // Hero cards tilt hard and follow the cursor angle (+-12deg Y,
          // +-10deg X); grid cards stay subtler. Perspective lives on the
          // parent wrapper (.v4-tilt-wrap) + preserve-3d chain in v4.css,
          // float animation is on a separate wrapper so it never fights tilt.
          const heroCard = card.hasAttribute("data-v4-hero-card")
          const maxY = heroCard ? 24 : 12
          const maxX = heroCard ? 20 : 12
          gsap.set(card, { transformPerspective: 1200 })
          const baseRot = Number(card.dataset.v4BaseRot || 0)
          const rz = gsap.quickTo(card, "rotation", { duration: 0.5, ease: "power3.out" })
          const rx = gsap.quickTo(card, "rotationX", { duration: 0.5, ease: "power3.out" })
          const ry = gsap.quickTo(card, "rotationY", { duration: 0.5, ease: "power3.out" })
          const lift = gsap.quickTo(card, "y", { duration: 0.5, ease: "power3.out" })
          const scale = gsap.quickTo(card, "scale", { duration: 0.5, ease: "power3.out" })
          card.addEventListener("mouseenter", () => { if (heroCard) el.dataset.v4CardHover = "1" })
          card.addEventListener("mousemove", (e) => {
            // Overlapping hero cards: only the topmost card under the cursor
            // (the event target's own card) may tilt; never the one beneath.
            if ((e.target as HTMLElement).closest("[data-v4-tilt]") !== card) return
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
            if (heroCard) delete el.dataset.v4CardHover
          })
        })
        const hero = el.querySelector<HTMLElement>("[data-v4-hero]")
        const chips = gsap.utils.toArray<HTMLElement>("[data-v4-parallax]").map((chip) => ({
          depth: Number(chip.dataset.depth || 16),
          x: gsap.quickTo(chip, "x", { duration: 0.7, ease: "power3.out" }),
          y: gsap.quickTo(chip, "y", { duration: 0.7, ease: "power3.out" }),
        }))
        hero?.addEventListener("mousemove", (e) => {
          // Parallax shifting wrappers under the cursor caused enter/leave
          // loops between overlapping cards; freeze it while a card is hovered.
          if (el.dataset.v4CardHover) return
          const r = hero.getBoundingClientRect()
          const nx = (e.clientX - r.left) / r.width - 0.5
          const ny = (e.clientY - r.top) / r.height - 0.5
          chips.forEach((c) => { c.x(nx * c.depth); c.y(ny * c.depth) })
        }, { passive: true })
      }

      function activateSteps(steps: HTMLElement[], progress: number) {
        const active = Math.min(steps.length, Math.floor(progress * steps.length) + (progress > 0 ? 1 : 0))
        steps.forEach((step, i) => {
          const on = i < active
          step.classList.toggle("v4-step-on", on)
          gsap.to(step, { opacity: on ? 1 : 0.4, duration: 0.35, overwrite: "auto" })
        })
      }
    }, el)

    /* ---------- Testimonials: auto-marquee + cursor drag (like V1) ----------
       JS rAF drives offset so dragging and auto-move share one transform;
       auto-move pauses only while dragging, then resumes. */
    const tmViewport = el.querySelector<HTMLElement>("[data-v4-tm-viewport]")
    const tmTrack = el.querySelector<HTMLElement>("[data-v4-tm-track]")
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
        tmViewport.classList.add("v4-dragging")
      }
      const move = (e: PointerEvent) => {
        if (!dragging) return
        offset = startOffset - (e.clientX - startX)
        wrap()
      }
      const up = () => { dragging = false; tmViewport.classList.remove("v4-dragging") }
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
      el.querySelectorAll<HTMLElement>("[data-v4-count]").forEach((node) => {
        if (node.getBoundingClientRect().bottom < 0) node.textContent = node.dataset.v4Count || node.textContent
      })
      // Services fail-safe: cards/head always visible.
      el.querySelectorAll<HTMLElement>("[data-v4-services] [data-reveal], [data-v4-services] .v4-card").forEach((node) => {
        gsap.set(node, { clearProps: "opacity,visibility" })
        node.style.opacity = "1"
        node.style.visibility = "visible"
      })
      ScrollTrigger.refresh()
      const process = el.querySelector<HTMLElement>("[data-v4-process]")
      if (process && process.getBoundingClientRect().bottom < 0) {
        el.querySelectorAll<HTMLElement>("[data-v4-step]").forEach((s) => {
          s.classList.add("v4-step-on")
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
    <div ref={root} className="v4-root overflow-x-clip">
      <div aria-hidden data-v4-scroll-progress className="v4-scroll-progress" />
      {/* ================= HERO (mockup 1: light, stacked floating cards) ================= */}
      <section
        data-v4-hero
        className="v4-hero relative overflow-hidden px-5 pb-14 sm:px-8 pt-28 text-foreground sm:pb-20 sm:pt-32"
      >
        <div aria-hidden className="v4-pixels absolute inset-0 opacity-[0.13]" />
        <HeroShader />
        <div className="relative mx-auto grid w-full max-w-6xl items-center gap-12 lg:grid-cols-12 lg:gap-8">
          {/* ---- Left: badge, headline, sub, buttons, avatars (6 of 12 cols) ---- */}
          <div data-v4-hero-copy className="lg:col-span-6">
            <p
              data-v4-badge
              className="inline-flex items-center gap-2 rounded-full border border-[#d9ccf7] bg-white/80 px-4 py-1.5 text-sm font-semibold text-[#4c1d95] dark:border-white/15 dark:bg-white/10 dark:text-[#c4b5fd] shadow-sm"
            >
              <Sparkles className="h-4 w-4 text-[#7c3aed]" aria-hidden />
              {t(UI.heroBadge)}
            </p>
            <h1
              className="mt-6 font-display text-5xl font-extrabold leading-[1.12] tracking-tight sm:text-6xl lg:text-7xl"
              aria-label={t(UI.heroTitle)}
            >
              <span aria-hidden>
                <MaskedWords text={t(UI.heroTitle)} violetIndex={ar ? 1 : 4} />
              </span>
            </h1>
            <p data-v4-hero-sub className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
              {t(UI.heroSub)}
            </p>
            <div data-v4-hero-cta className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={waLink(t(UI.waHero))}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center gap-2 rounded-full bg-[#6d28d9] px-7 font-semibold text-white shadow-lg shadow-[#6d28d9]/30 transition hover:bg-[#5b21b6]"
              >
                <MessageCircle className="h-5 w-5" aria-hidden />
                {t(UI.heroCta)}
              </a>
              <a
                href="#/services"
                className="inline-flex min-h-12 items-center gap-2 rounded-full border border-[#d9ccf7] bg-white px-7 font-semibold text-[#17102e] shadow-sm transition hover:border-[#7c3aed] dark:border-white/15 dark:bg-surface dark:text-foreground"
              >
                {t(UI.heroCta2)}
                <ArrowUpRight className="flip h-4 w-4 text-[#7c3aed]" aria-hidden />
              </a>
            </div>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <span className="flex -space-x-3 rtl:space-x-reverse">
                {TESTIMONIALS.filter((tm) => AVATARS[tm.name]).slice(0, 4).map((tm) => (
                  <img
                    key={tm.name}
                    src={AVATARS[tm.name]}
                    alt=""
                    width={44}
                    height={44}
                    loading="lazy"
                    decoding="async"
                    className="h-11 w-11 rounded-full border-2 border-white object-cover dark:border-background shadow"
                  />
                ))}
              </span>
              <span>
                <span aria-hidden className="flex gap-0.5 text-[#7c3aed]">
                  {[0, 1, 2, 3, 4].map((i) => (
                    <Star key={i} className="h-4 w-4 fill-current" />
                  ))}
                </span>
              </span>
            </div>
          </div>

          {/* ---- Right: stacked overlapping floating cards ---- */}
          <div data-v4-hero-stage className="v4-hero-stage relative mx-auto h-[760px] w-full max-w-[620px] sm:h-[790px] lg:col-span-6 lg:h-[810px]">
            {/* Big violet card 01: Website Development & SEO + animated chart */}
            <div data-v4-parallax data-depth="10" className="v4-tilt-wrap pointer-events-none absolute start-0 top-0 z-10 w-[82%] sm:w-[78%]">
              <div className="v4-float pointer-events-none">
                <article
                  data-v4-hero-card
                  data-v4-base-rot="-1.5"
                  data-v4-tilt
                  className="v4-tilt pointer-events-auto group relative rounded-[1.75rem] bg-gradient-to-br from-[#4c1d95] via-[#6d28d9] to-[#7c3aed] p-6 text-white shadow-2xl shadow-[#6d28d9]/40 sm:p-7"
                >
                  <span aria-hidden className="v4-spot" />
                  <div className="v4-depth-2 relative flex items-start justify-between gap-4">
                    <span className="flex items-center gap-3">
                      <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-white/15">
                        <Globe className="h-6 w-6" aria-hidden />
                      </span>
                      <span>
                        <span className="block font-display text-lg font-bold leading-tight">{t(SERVICES[3].title)}</span>
                        <span className="mt-0.5 block text-sm text-violet-200">{t(SERVICES[3].headline)}</span>
                      </span>
                    </span>
                    <span className="flex shrink-0 items-center rounded-full bg-white/15 p-2">
                      <ArrowUpRight className="flip h-4 w-4" aria-hidden />
                    </span>
                  </div>
                  <svg
                    aria-hidden
                    viewBox="0 0 320 140"
                    className="v4-depth-1 relative mt-5 h-28 w-full [direction:ltr] sm:h-32"
                    fill="none"
                  >
                    {[20, 55, 90, 125].map((y) => (
                      <line key={y} x1="0" y1={y} x2="320" y2={y} stroke="rgba(255,255,255,.16)" strokeDasharray="3 5" />
                    ))}
                    {[64, 128, 192, 256].map((x) => (
                      <line key={x} x1={x} y1="0" x2={x} y2="140" stroke="rgba(255,255,255,.10)" strokeDasharray="3 5" />
                    ))}
                    <path
                      data-v4-chart-area
                      d="M0,118 C40,112 55,92 85,96 C115,100 140,70 170,74 C200,78 235,38 265,42 C290,45 305,28 320,14 L320,140 L0,140 Z"
                      fill="rgba(255,255,255,.16)"
                    />
                    <path
                      data-v4-chart-path
                      d="M0,118 C40,112 55,92 85,96 C115,100 140,70 170,74 C200,78 235,38 265,42 C290,45 305,28 320,14"
                      stroke="#ffffff"
                      strokeWidth="3.5"
                      strokeLinecap="round"
                    />
                    <circle data-v4-chart-dot cx="0" cy="118" r="6" fill="#ffffff" stroke="#6d28d9" strokeWidth="3" />
                  </svg>
                  <div className="v4-depth-3 relative mt-4 flex flex-wrap gap-2 pe-[34%] sm:pe-[38%]">
                    {SERVICES[3].items[lang].slice(0, 3).map((item) => (
                      <span key={item} className="rounded-full border border-white/25 bg-white/10 px-3 py-1 text-xs font-medium">
                        {item}
                      </span>
                    ))}
                  </div>
                  <div className="v4-depth-3 relative mt-5 border-t border-white/20 pe-[34%] pt-4 sm:pe-[38%]">
                    <span className="rounded-full border border-white/25 bg-white/10 px-3 py-1 text-xs font-medium">
                      {SERVICES[3].items[lang][3]}
                    </span>
                  </div>
                </article>
              </div>
            </div>

            {/* White card 02 overlapping bottom-end: Social Media Marketing */}
            <div data-v4-parallax data-depth="22" className="v4-tilt-wrap pointer-events-none absolute bottom-44 end-0 z-20 w-[78%] sm:bottom-48 sm:w-[66%]">
              <div className="v4-float pointer-events-none" style={{ animationDelay: "0.8s" }}>
                <article
                  data-v4-hero-card
                  data-v4-base-rot="1.5"
                  data-v4-tilt
                  className="v4-tilt pointer-events-auto group relative rounded-[1.75rem] border border-[#e6defa] bg-white p-5 text-[#17102e] shadow-2xl shadow-[#6d28d9]/20 sm:p-6 dark:border-white/10 dark:bg-[#1a1428] dark:text-foreground"
                >
                  <span aria-hidden className="v4-spot" />
                  <div className="v4-depth-2 relative flex items-start justify-between gap-3">
                    <span className="flex items-center gap-3">
                      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-[#ede9fe] text-[#6d28d9] dark:bg-white/10 dark:text-[#c4b5fd]">
                        <MessagesSquare className="h-5 w-5" aria-hidden />
                      </span>
                      <span>
                        <span className="block font-display font-bold leading-tight">{t(SERVICES[4].title)}</span>
                        <span className="mt-0.5 block text-sm text-[#554e6b] dark:text-muted-foreground">{t(SERVICES[4].headline)}</span>
                      </span>
                    </span>
                    <span className="flex shrink-0 items-center rounded-full bg-[#ede9fe] p-2 text-[#6d28d9] dark:bg-white/10 dark:text-[#c4b5fd]">
                      <ArrowUpRight className="flip h-4 w-4" aria-hidden />
                    </span>
                  </div>
                  <div className="v4-depth-3 relative mt-5 grid gap-2.5">
                    {SERVICES[4].items[lang].map((item) => (
                      <span key={item} className="flex items-center gap-2.5 rounded-2xl bg-[#f3efff] px-4 py-3 text-sm font-medium text-[#4c1d95] dark:bg-white/5 dark:text-[#c4b5fd]">
                        <Check className="h-4 w-4 shrink-0 text-[#7c3aed] dark:text-[#a78bfa]" aria-hidden />
                        {item}
                      </span>
                    ))}
                  </div>
                </article>
              </div>
            </div>

            {/* Card 03 bottom-start: Multimedia = photography / videography */}
            <div data-v4-parallax data-depth="16" className="v4-tilt-wrap pointer-events-none absolute bottom-0 start-0 z-20 w-[72%] sm:w-[56%]">
              <div className="v4-float pointer-events-none" style={{ animationDelay: "1.6s" }}>
                <article
                  data-v4-hero-card
                  data-v4-base-rot="-2"
                  data-v4-tilt
                  className="v4-tilt pointer-events-auto group relative rounded-[1.5rem] border border-[#e6defa] bg-[#f3efff] p-4 text-[#17102e] shadow-xl shadow-[#6d28d9]/15 dark:border-white/10 dark:bg-[#1a1428] dark:text-foreground"
                >
                  <span aria-hidden className="v4-spot" />
                  <div className="v4-depth-2 relative flex items-center gap-3">
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-white text-[#6d28d9] shadow-sm dark:bg-white/10 dark:text-[#c4b5fd]">
                      <Camera className="h-5 w-5" aria-hidden />
                    </span>
                    <span className="min-w-0">
                      <span className="block font-display font-bold leading-tight">{t(SERVICES[2].title)}</span>
                      <span className="mt-0.5 block text-sm text-[#554e6b] dark:text-muted-foreground">{t(SERVICES[2].headline)}</span>
                    </span>
                  </div>
                  <div className="v4-depth-1 relative mt-3 flex items-center gap-3">
                    <img src={IMG_MULTIMEDIA} alt="" width={320} height={320} loading="lazy" decoding="async" className="h-14 w-20 shrink-0 rounded-2xl object-cover" />
                    <span className="flex flex-wrap content-start items-start gap-1.5">
                      {(lang === "ar" ? ["التصوير", "الفيديو"] : ["Photography", "Videography"]).map((item) => (
                        <span key={item} className="inline-flex w-fit whitespace-nowrap rounded-full bg-white px-3 py-1.5 text-xs font-medium leading-none text-[#4c1d95] dark:bg-white/10 dark:text-[#c4b5fd]">{item}</span>
                      ))}
                    </span>
                  </div>
                </article>
              </div>
            </div>

            {/* Small card 04 bottom-end: Paid Advertising stays in hero */}
            <div data-v4-parallax data-depth="26" className="v4-tilt-wrap pointer-events-none absolute bottom-0 end-0 z-10 w-[52%] sm:w-[40%]">
              <div className="v4-float pointer-events-none" style={{ animationDelay: "2.2s" }}>
                <article
                  data-v4-hero-card
                  data-v4-base-rot="2"
                  data-v4-tilt
                  className="v4-tilt pointer-events-auto group relative rounded-[1.5rem] border border-[#e6defa] bg-white p-4 text-[#17102e] shadow-xl shadow-[#6d28d9]/15 dark:border-white/10 dark:bg-[#1a1428] dark:text-foreground"
                >
                  <span aria-hidden className="v4-spot" />
                  <div className="v4-depth-2 relative flex items-center gap-3">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-2xl bg-[#ede9fe] text-[#6d28d9] dark:bg-white/10 dark:text-[#c4b5fd]">
                      <Target className="h-5 w-5" aria-hidden />
                    </span>
                    <span className="min-w-0">
                      <span className="block font-display text-sm font-bold leading-tight">{t(SERVICES[5].title)}</span>
                      <span className="mt-0.5 block text-xs text-[#554e6b] dark:text-muted-foreground">{t(SERVICES[5].headline)}</span>
                    </span>
                  </div>
                </article>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Services marquee */}
      <div className="v4-mq border-y border-border py-5" dir="ltr" aria-hidden="true">
        <div className="v4-mq-track">
          {[0, 1].map((half) => (
            <div key={half} className="flex items-center ps-5 sm:ps-8">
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
      <section className="v4-stats">
        <dl className="mx-auto grid w-full max-w-6xl grid-cols-2 gap-x-4 gap-y-10 px-5 py-14 sm:px-8 text-center sm:py-20 lg:grid-cols-4">
          {STATS.map((s) => (
            <div key={s.label.en} data-reveal className="text-center">
              <dd className="v4-stat-num whitespace-nowrap font-display text-4xl font-extrabold sm:text-5xl">
                <span data-v4-count={s.value}>{s.value}</span>
                {s.suffix}
              </dd>
              <dt className="v4-stat-label mt-2">{t(s.label)}</dt>
            </div>
          ))}
        </dl>
      </section>

      {/* ================= SERVICES: normal grid cards, hover tilt/spotlight ================= */}
      <section data-v4-services className="mx-auto w-full max-w-6xl px-5 sm:px-8 pt-14 sm:pt-20">
        <SectionHead title={t(UI.servicesTitle)} sub={t(UI.servicesSub)} />
        <div data-reveal-group className="v4-htrack">
          {SERVICES.map((sv, i) => {
            const Icon = SERVICE_ICONS[sv.icon]
            return (
              <a
                key={sv.slug}
                href={`#/services/${sv.slug}`}
                data-v4-tilt
                className="v4-card v4-svc group relative flex flex-col overflow-hidden rounded-[2rem] border border-border bg-surface shadow-sm"
              >
                <span aria-hidden className="v4-spot" />
                <span className="relative block overflow-hidden">
                  <img
                    src={SERVICE_IMG[sv.slug]}
                    alt={t(sv.title)}
                    width={1280}
                    height={800}
                    loading="lazy"
                    decoding="async"
                    className="aspect-[16/10] w-full object-cover"
                  />
                  <span className="absolute start-4 top-4 rounded-full bg-background/85 px-3 py-1 font-display text-sm font-extrabold text-accent">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </span>
                <span className="relative flex flex-1 flex-col p-6">
                  <span className="grid h-11 w-11 place-items-center rounded-2xl bg-brand/15 text-accent shadow-[0_0_24px_var(--glow)]">
                    <Icon className="h-5 w-5" aria-hidden />
                  </span>
                  <span className="mt-4 font-display text-xl font-bold">{t(sv.title)}</span>
                  <span className="mt-1 font-medium text-accent">{t(sv.headline)}</span>
                  <span className="mt-2 text-sm leading-relaxed text-muted-foreground">{t(sv.desc)}</span>
                  <span className="mt-auto inline-flex min-h-11 items-center gap-1.5 pt-4 text-sm font-semibold text-accent">
                    {ar ? "اكتشف الخدمة" : "Explore service"}
                    <ArrowUpRight className="v4-arrow h-4 w-4" aria-hidden />
                  </span>
                </span>
              </a>
            )
          })}
        </div>
      </section>

      {/* ================= ABOUT / VALUES (Venn, no box) ================= */}
      <section className="mx-auto w-full max-w-6xl px-5 sm:px-8 pt-14 sm:pt-20">
        <SectionHead title={t(UI.aboutTitle)} sub={t(UI.aboutSub)} />
        <div className="grid items-center gap-10 lg:grid-cols-2">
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
            <ul data-reveal-group className="grid gap-5 sm:grid-cols-2">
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
      <section className="v4-band mt-14 sm:mt-20">
        <div className="mx-auto w-full max-w-6xl px-5 py-14 sm:px-8 sm:py-20">
        <SectionHead title={t(UI.workTitle)} />
        <div data-reveal-group className="grid gap-5 md:grid-cols-2">
          {CASES.map((c, i) => (
            <article
              key={c.client}
              data-v4-tilt className="v4-card v4-case group relative overflow-hidden rounded-[2rem] border border-border bg-surface"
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
        </div>
      </section>

      {/* ================= CLIENTELE LOGOS ================= */}
      <section className="mx-auto w-full max-w-6xl px-5 sm:px-8 pt-14 sm:pt-20">
        <p data-reveal className="mb-10 text-center text-sm sm:mb-14 font-semibold uppercase tracking-wide text-muted-foreground">
          {t(UI.clienteleTitle)}
        </p>
        <ul data-reveal-group className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {CLIENT_LOGOS.map((logo) => (
            <li
              key={logo.name}
              className="v4-logo v4-client flex flex-col items-center justify-center gap-2 rounded-3xl border border-border bg-white px-4 py-5 dark:bg-surface"
            >
              {/* Logos are drawn for white: in dark mode keep only a small
                  white plate behind the logo, not a whole white tile. */}
              <span className="flex w-full items-center justify-center rounded-2xl dark:h-16 dark:bg-white dark:px-3">
                <img src={logo.src} alt={`${logo.name} logo`} loading="lazy" decoding="async" className="h-14 w-full object-contain" />
              </span>
              <span className="text-center text-xs font-medium text-[#5b5470] dark:text-muted-foreground">{logo.name}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* ================= TESTIMONIALS (auto-moving) ================= */}
      <section className="v4-band mt-14 w-full pb-14 sm:mt-20 sm:pb-20" aria-label={t(UI.testimonialsTitle)}>
        <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
          <SectionHead title={t(UI.testimonialsTitle)} />
        </div>
        <div data-v4-tm-viewport className="v4-mq v4-tm-viewport" dir="ltr">
          <div data-v4-tm-track className="v4-mq-track v4-tm-track">
            {[0, 1].map((half) => (
              <div key={half} className="flex gap-5 pe-5 ps-5 sm:pe-8 sm:ps-8" aria-hidden={half === 1}>
                {TESTIMONIALS.map((tm) => (
                  <figure
                    key={`${half}-${tm.name}`}
                    className="v4-tm-card flex w-[85vw] max-w-md shrink-0 flex-col rounded-[2rem] border border-border bg-surface p-7 sm:p-9"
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

      {/* ================= PROCESS (normal flow, steps activate on scroll) ================= */}
      <section data-v4-process className="mx-auto w-full max-w-6xl px-5 sm:px-8 pt-14 sm:pt-20">
        <div>
          <SectionHead title={t(UI.processTitle)} />
          <div aria-hidden className="relative mb-10 h-1 rounded-full bg-border sm:mb-14">
            <div data-v4-progress className="v4-progress absolute inset-0 rounded-full bg-brand" />
          </div>
          <ol className="grid gap-8 sm:grid-cols-2 lg:grid-cols-5 lg:gap-5">
            {PROCESS.map((step, i) => (
              <li key={step.title.en} data-v4-step className="v4-step relative rounded-[1.75rem] border border-border bg-surface p-6">
                <span
                  aria-hidden
                  className="v4-step-num grid h-11 w-11 place-items-center bg-brand font-display text-lg font-extrabold text-white shadow-[0_0_20px_var(--glow)]"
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
      <section className="mx-auto w-full max-w-6xl px-5 sm:px-8 pt-14 sm:pt-20">
        <SectionHead
          title={ar ? "قطاعات نعرف كيف نخاطب جمهورها." : "Sectors whose audiences we know how to reach."}
          sub={
            ar
              ? "محتوى وإعلانات مبنية على طريقة شراء كل قطاع، لا قالب واحد للجميع."
              : "Content and ads built around how each sector buys, not one template for everyone."
          }
        />
        <div data-reveal-group className="grid grid-cols-2 gap-3 lg:grid-cols-3">
          {INDUSTRIES.map(([en, arName]) => (
            <a
              key={en}
              href="#/portfolio"
              className="v4-sector group flex min-h-16 w-full items-center justify-center gap-2 rounded-[1.5rem] border border-border bg-surface px-4 py-4 text-center font-display text-sm font-bold transition hover:border-brand/60 sm:gap-3 sm:px-6 sm:text-base"
            >
              {ar ? arName : en}
              <ArrowUpRight className="flip h-4 w-4 shrink-0 text-accent transition group-hover:brightness-125" aria-hidden />
            </a>
          ))}
        </div>
      </section>

      {/* ================= FAQ ================= */}
      <section className="mx-auto w-full max-w-6xl px-5 sm:px-8 pt-14 sm:pt-20">
        <SectionHead title={t(UI.faqTitle)} />
        <div data-reveal-group className="mx-auto max-w-3xl space-y-3">
          {FAQS.map((f) => (
            <details key={f.q.en} name="faq-v4" className="v4-faq group rounded-[1.75rem] border border-border bg-surface px-6 py-2 sm:px-8">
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
      <section className="mx-auto w-full max-w-6xl px-5 sm:px-8 pt-14 pb-14 sm:pt-20 sm:pb-20">
        <div
          data-reveal
          className="v4-cta relative overflow-hidden rounded-[2.5rem] px-5 py-16 text-center sm:px-12 sm:py-24"
        >
          <div aria-hidden className="v4-pixels absolute inset-0 opacity-25" />
          <div aria-hidden className="v4-fade absolute inset-0" />
          <div className="relative">
            <h2 className="v4-display mx-auto max-w-3xl font-display font-extrabold tracking-tight">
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
          {ar ? "هذه نسخة تجريبية (V4). " : "This is the experimental V4 homepage. "}
          <a href="#/" className="font-semibold text-accent underline underline-offset-2">
            {ar ? "العودة إلى النسخة الحالية" : "Back to the current homepage"}
          </a>
        </p>
      </section>
    </div>
  )
}
