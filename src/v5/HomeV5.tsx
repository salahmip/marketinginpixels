import { useEffect, useLayoutEffect, useRef } from "react"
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

const SERVICE_ICONS: Record<Service["icon"], typeof Fingerprint> = {
  branding: Fingerprint,
  design: PenTool,
  media: Camera,
  web: Globe,
  social: MessagesSquare,
  ads: Target,
}

/** Heading that slides in inside an overflow clip (data-reveal="head"). */
function SectionHead({ title, sub }: { title: string; sub?: string }) {
  return (
    <div className="v5-headclip mb-10 max-w-4xl sm:mb-14">
      <div data-reveal="head">
        <h2 className="v5-display font-display font-extrabold tracking-tight">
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
        <div className="v5-headclip">
          <h2 data-reveal="head" className="v5-display font-display font-extrabold tracking-tight">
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



/** Signature V5: word formed by moving pixels. Particles assemble into
    each word, reshape into the next, and scatter/reform around pointer. */
function PixelWord({ ar }: { ar: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const canvas = ref.current; if (!canvas) return
    const ctx = canvas.getContext("2d"); if (!ctx) return
    const words = ar ? ["رؤية", "علامات", "محتوى", "نمو"] : ["vision", "brands", "content", "growth"]
    let W = 0, H = 0, raf = 0, visible = true, wi = 0, lastSwitch = performance.now()
    const pointer = { x: -9999, y: -9999 }
    type P = { x: number; y: number; tx: number; ty: number; vx: number; vy: number; s: number; c: string }
    let parts: P[] = []
    const colors = ["#ffffff", "#c4b5fd", "#a78bfa", "#7c3aed"]
    function targets(word: string) {
      const off = document.createElement("canvas"); off.width = W; off.height = H
      const o = off.getContext("2d"); if (!o) return []
      const fs = Math.min(H * 0.78, (W / Math.max(word.length, 4)) * 1.55)
      o.font = `800 ${fs}px Cairo, system-ui, sans-serif`
      o.textAlign = "center"; o.textBaseline = "middle"; o.fillStyle = "#fff"
      o.fillText(word, W / 2, H / 2)
      const data = o.getImageData(0, 0, W, H).data
      const pts: [number, number][] = []
      const gap = W < 480 ? 4 : 5
      for (let y = 0; y < H; y += gap) for (let x = 0; x < W; x += gap)
        if (data[(y * W + x) * 4 + 3] > 140) pts.push([x, y])
      const cap = 1400
      if (pts.length > cap) { const step = pts.length / cap; return Array.from({length: cap}, (_, i) => pts[Math.floor(i * step)]) }
      return pts
    }
    function setWord(word: string, scatter: boolean) {
      const pts = targets(word)
      while (parts.length < pts.length) parts.push({ x: Math.random() * W, y: Math.random() * H, tx: 0, ty: 0, vx: 0, vy: 0, s: 2 + Math.random() * 2.4, c: colors[Math.floor(Math.random() * colors.length)] })
      parts = parts.slice(0, Math.max(pts.length, 1))
      pts.forEach(([x, y], i) => { parts[i].tx = x; parts[i].ty = y; if (scatter) { parts[i].vx += (Math.random() - .5) * 7; parts[i].vy += (Math.random() - .5) * 7 } })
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
        ctx!.fillStyle = p.c; ctx!.fillRect(p.x, p.y, p.s, p.s)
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
  return <canvas ref={ref} aria-hidden className="mx-auto block h-[110px] w-full max-w-[720px] touch-none sm:h-[150px]" />
}

/** Principle 5: lightweight WebGL hero shader (no three.js). One violet
    accent only, DPR capped, paused offscreen/hidden, gradient fallback
    (.v5-hero) shows if WebGL is unavailable. */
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
      gl.uniform1f(uDark,1)
      gl.drawArrays(gl.TRIANGLES,0,3);raf=requestAnimationFrame(frame)}
    const start=()=>{if(!running){running=true;raf=requestAnimationFrame(frame)}}
    const io=new IntersectionObserver(([e])=>{visible=e.isIntersecting;if(visible)start()},{threshold:0})
    io.observe(canvas);start()
    const onVis=()=>{if(!document.hidden&&visible)start()}
    document.addEventListener("visibilitychange",onVis)
    return ()=>{cancelAnimationFrame(raf);io.disconnect();window.removeEventListener("resize",resize);document.removeEventListener("visibilitychange",onVis)}
  },[])
  return <canvas ref={ref} aria-hidden className="v5-shader absolute inset-0 h-full w-full" />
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
      <section data-v5-hero className="v5-hero relative flex min-h-[100svh] flex-col overflow-hidden px-5 pt-32 text-white sm:px-8 sm:pt-36">
        <HeroShader />
        <div aria-hidden className="v5-pixels absolute inset-0 opacity-20" />
        <div data-v5-hero-copy className="relative mx-auto flex w-full max-w-5xl flex-1 flex-col items-center justify-center pb-16 text-center">
          <p data-v5-badge className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-sm font-semibold text-[#ddd3f7]">
            <Sparkles className="h-4 w-4 text-[#c4b5fd]" aria-hidden />{t(UI.heroBadge)}
          </p>
          <h1 className="mt-7 font-display font-extrabold tracking-tight" aria-label={t(UI.heroTitle)}>
            <span aria-hidden className="block text-4xl sm:text-6xl">{ar ? "نحوّل" : "We bring your"}</span>
            <PixelWord ar={ar} />
            <span aria-hidden className="block text-4xl sm:text-6xl">{ar ? "إلى حياة" : "to life."}</span>
          </h1>
          <p data-v5-hero-sub className="mt-6 max-w-2xl text-lg leading-relaxed text-[#d8d0ef]">{t(UI.heroSub)}</p>
          <div data-v5-hero-cta className="mt-9 flex flex-wrap items-center justify-center gap-3">
            <a href={waLink(t(UI.waHero))} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center gap-2 rounded-full bg-[#7c3aed] px-8 font-semibold text-white shadow-lg shadow-[#7c3aed]/40 transition hover:bg-[#6d28d9]">
              <MessageCircle className="h-5 w-5" aria-hidden />{t(UI.heroCta)}
            </a>
            <a href="#/services" className="inline-flex min-h-12 items-center gap-2 rounded-full border border-white/25 bg-white/5 px-8 font-semibold text-white transition hover:border-[#a78bfa]">
              {t(UI.heroCta2)}<ArrowUpRight className="flip h-4 w-4 text-[#c4b5fd]" aria-hidden />
            </a>
          </div>
          <div data-v5-hero-avatars className="mt-10 flex items-center gap-4">
            <span className="flex -space-x-3 rtl:space-x-reverse">
              {TESTIMONIALS.filter((tm) => AVATARS[tm.name]).slice(0, 4).map((tm) => (
                <img key={tm.name} src={AVATARS[tm.name]} alt="" width={44} height={44} loading="lazy" decoding="async" className="h-11 w-11 rounded-full border-2 border-[#1b0b3d] object-cover" />
              ))}
            </span>
            <span aria-hidden className="flex gap-0.5 text-[#c4b5fd]">{[0,1,2,3,4].map((i)=>(<Star key={i} className="h-4 w-4 fill-current" />))}</span>
          </div>
        </div>
        <div className="v5-mq relative -mx-5 border-t border-white/15 py-5 sm:-mx-8" dir="ltr" aria-hidden="true">
          <div className="v5-mq-track">
            {[0,1].map((half)=>(
              <div key={half} className="flex items-center ps-5 sm:ps-8">
                {[...SERVICES.map((sv)=>t(sv.title)), ar?"التصوير":"Photography", ar?"الفيديو":"Videography"].map((label)=>(
                  <span key={`${half}-${label}`} className="flex items-center gap-6 pe-6 font-display text-lg font-semibold text-[#ddd3f7]">{label}<span className="h-2 w-2 shrink-0 bg-[#a78bfa]" /></span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= STATS: lavender band, centered, no splitting lines ================= */}
      <section className="v5-stats">
        <dl className="mx-auto grid w-full max-w-6xl grid-cols-2 gap-x-4 gap-y-10 px-5 py-14 sm:px-8 text-center sm:py-20 lg:grid-cols-4">
          {STATS.map((s) => (
            <div key={s.label.en} data-reveal className="text-center">
              <dd className="v5-stat-num whitespace-nowrap font-display text-5xl font-extrabold sm:text-6xl lg:text-7xl">
                <span data-v5-count={s.value}>{s.value}</span>
                {s.suffix}
              </dd>
              <dt className="v5-stat-label mt-2">{t(s.label)}</dt>
            </div>
          ))}
        </dl>
      </section>

      {/* ================= SERVICES: normal grid cards, hover tilt/spotlight ================= */}
      <section data-v5-services className="mx-auto w-full max-w-6xl px-5 sm:px-8 pt-14 sm:pt-20">
        <SectionHead title={t(UI.servicesTitle)} sub={t(UI.servicesSub)} />
        <div data-reveal-group className="border-t border-border">
          {SERVICES.map((sv, i) => {
            const Icon = SERVICE_ICONS[sv.icon]
            return (
              <a key={sv.slug} data-v5-tilt data-v5-base-rot={i%2?0.4:-0.4} href={`#/services/${sv.slug}`} className="v5-svc-row group grid items-center gap-6 border-b border-border py-8 sm:py-10 lg:grid-cols-12">
                <span className="font-display text-5xl font-extrabold text-[#c4b5fd] lg:col-span-1">{String(i+1).padStart(2,"0")}</span>
                <span className="lg:col-span-6">
                  <span className="flex items-center gap-3"><Icon className="h-6 w-6 text-accent" aria-hidden /><span className="font-display text-2xl font-bold sm:text-3xl">{t(sv.title)}</span></span>
                  <span className="mt-2 block font-medium text-accent">{t(sv.headline)}</span>
                  <span className="mt-2 block max-w-xl leading-relaxed text-muted-foreground">{t(sv.desc)}</span>
                  <span className="mt-4 flex flex-wrap gap-2">{sv.items[lang].map((item)=>(<span key={item} className="rounded-full bg-brand/10 px-3 py-1 text-xs font-medium text-accent">{item}</span>))}</span>
                  <span className="mt-5 inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-accent">{ar?"اكتشف الخدمة":"Explore service"}<ArrowUpRight className="v5-arrow h-4 w-4" aria-hidden /></span>
                </span>
                <span className="relative block overflow-hidden rounded-[1.75rem] lg:col-span-5">
                  <img src={SERVICE_IMG[sv.slug]} alt={t(sv.title)} width={1280} height={800} loading="lazy" decoding="async" className="aspect-[16/10] w-full object-cover transition duration-700 group-hover:scale-105" />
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
      <section className="v5-band mt-14 sm:mt-20">
        <div className="mx-auto w-full max-w-6xl px-5 py-14 sm:px-8 sm:py-20">
        <SectionHead title={t(UI.workTitle)} />
        <div data-reveal-group className="grid gap-5 md:grid-cols-2">
          {CASES.map((c, i) => (
            <article
              key={c.client}
              data-v5-tilt className="v5-card v5-case group relative overflow-hidden rounded-[2rem] border border-border bg-surface"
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
              className="v5-logo v5-client flex flex-col items-center justify-center gap-2 rounded-3xl border border-border bg-white px-4 py-5 dark:bg-surface"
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
      <section className="v5-band mt-14 w-full pb-14 sm:mt-20 sm:pb-20" aria-label={t(UI.testimonialsTitle)}>
        <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
          <SectionHead title={t(UI.testimonialsTitle)} />
        </div>
        <div data-v5-tm-viewport className="v5-mq v5-tm-viewport" dir="ltr">
          <div data-v5-tm-track className="v5-mq-track v5-tm-track">
            {[0, 1].map((half) => (
              <div key={half} className="flex gap-5 pe-5 ps-5 sm:pe-8 sm:ps-8" aria-hidden={half === 1}>
                {TESTIMONIALS.map((tm) => (
                  <figure
                    key={`${half}-${tm.name}`}
                    className="v5-tm-card flex w-[85vw] max-w-md shrink-0 flex-col rounded-[2rem] border border-border bg-surface p-7 sm:p-9"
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
      <section data-v5-process className="mx-auto w-full max-w-6xl px-5 sm:px-8 pt-14 sm:pt-20">
        <div>
          <SectionHead title={t(UI.processTitle)} />
          <div aria-hidden className="relative mb-10 h-1 rounded-full bg-border sm:mb-14">
            <div data-v5-progress className="v5-progress absolute inset-0 rounded-full bg-brand" />
          </div>
          <ol className="grid gap-8 sm:grid-cols-2 lg:grid-cols-5 lg:gap-5">
            {PROCESS.map((step, i) => (
              <li key={step.title.en} data-v5-step className="v5-step relative rounded-[1.75rem] border border-border bg-surface p-6">
                <span
                  aria-hidden
                  className="v5-step-num grid h-11 w-11 place-items-center bg-brand font-display text-lg font-extrabold text-white shadow-[0_0_20px_var(--glow)]"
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
              className="v5-sector group flex min-h-16 w-full items-center justify-center gap-2 rounded-[1.5rem] border border-border bg-surface px-4 py-4 text-center font-display text-sm font-bold transition hover:border-brand/60 sm:gap-3 sm:px-6 sm:text-base"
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
            <details key={f.q.en} name="faq-v5" className="v5-faq group rounded-[1.75rem] border border-border bg-surface px-6 py-2 sm:px-8">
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
          className="v5-cta relative overflow-hidden rounded-[2.5rem] px-5 py-16 text-center sm:px-12 sm:py-24"
        >
          <div aria-hidden className="v5-pixels absolute inset-0 opacity-25" />
          <div aria-hidden className="v5-fade absolute inset-0" />
          <div className="relative">
            <h2 className="v5-display mx-auto max-w-3xl font-display font-extrabold tracking-tight">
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
          {ar ? "هذه نسخة تجريبية (V5). " : "This is the experimental V5 homepage. "}
          <a href="#/" className="font-semibold text-accent underline underline-offset-2">
            {ar ? "العودة إلى النسخة الحالية" : "Back to the current homepage"}
          </a>
        </p>
      </section>
    </div>
  )
}
