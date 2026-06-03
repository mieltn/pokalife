"use client"

import { useEffect, useRef, useState, useCallback } from "react"

const WORK_IMAGES = [
  "/images/work-1.jpg",
  "/images/work-2.jpg",
  "/images/work-3.jpg",
  "/images/work-4.jpg",
  "/images/work-5.jpg",
  "/images/work-6.jpg",
  "/images/work-7.jpg",
  "/images/work-8.jpg",
]

interface TrailImage {
  id: number
  x: number
  y: number
  src: string
}

const TITLES = [
  "SELECTED VISUALS",
  "\u0418\u0417\u0411\u0420\u0410\u041D\u041D\u042B\u0415 \u041F\u0420\u041E\u0415\u041A\u0422\u042B",
  "\u0412\u0418\u0411\u0420\u0410\u041D\u0406 \u041F\u0420\u041E\u0404\u041A\u0422\u0418",
  "AUSGEW\u00C4HLTE WERKE",
  "VISUALES SELECCIONADOS",
  "\u53B3\u9078\u4F5C\u54C1",
  "VISUELS S\u00C9LECTIONN\u00C9S",
  "\u7CBE\u9009\u4F5C\u54C1",
]

const SCRAMBLE_CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%&"

function useScrambleTitle(titles: string[], intervalMs = 1400, scrambleDuration = 600) {
  const [display, setDisplay] = useState(titles[0])
  const indexRef = useRef(0)

  useEffect(() => {
    const cycle = () => {
      indexRef.current = (indexRef.current + 1) % titles.length
      const target = titles[indexRef.current]
      const maxLen = Math.max(display.length, target.length)
      const steps = 12
      let step = 0

      const tick = setInterval(() => {
        step++
        const progress = step / steps
        const revealed = Math.floor(progress * target.length)

        let result = ""
        for (let i = 0; i < Math.max(target.length, maxLen - Math.floor((1 - progress) * (maxLen - target.length))); i++) {
          if (i < revealed) {
            result += target[i]
          } else if (i < target.length) {
            result += SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)]
          }
        }
        setDisplay(result)

        if (step >= steps) {
          clearInterval(tick)
          setDisplay(target)
        }
      }, scrambleDuration / steps)
    }

    const timer = setInterval(cycle, intervalMs)
    return () => clearInterval(timer)
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return display
}

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const [trailImages, setTrailImages] = useState<TrailImage[]>([])
  const [isIdle, setIsIdle] = useState(false)
  const imageIndexRef = useRef(0)
  const lastPosRef = useRef({ x: 0, y: 0 })
  const idCounterRef = useRef(0)
  const idleTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const scrambledTitle = useScrambleTitle(TITLES, 1000, 500)

  const handleMouseMove = useCallback((e: MouseEvent) => {
    const section = sectionRef.current
    if (!section) return

    const rect = section.getBoundingClientRect()
    const relY = e.clientY - rect.top

    // If cursor leaves the first screen (goes below), clear all images
    if (relY > rect.height) {
      setTrailImages([])
      setIsIdle(true)
      if (idleTimerRef.current) clearTimeout(idleTimerRef.current)
      return
    }

    // Reset idle state on movement
    setIsIdle(false)
    if (idleTimerRef.current) clearTimeout(idleTimerRef.current)
    idleTimerRef.current = setTimeout(() => {
      setIsIdle(true)
    }, 200)

    // only block trail images in the top header area (first 12%)
    if (relY < rect.height * 0.12) return

    const dx = e.clientX - lastPosRef.current.x
    const dy = e.clientY - lastPosRef.current.y
    const distance = Math.sqrt(dx * dx + dy * dy)

    if (distance > 80) {
      lastPosRef.current = { x: e.clientX, y: e.clientY }
      const src = WORK_IMAGES[imageIndexRef.current % WORK_IMAGES.length]
      imageIndexRef.current++
      const id = idCounterRef.current++

      setTrailImages((prev) => [
        ...prev.slice(-12),
        { id, x: e.clientX, y: e.clientY, src },
      ])

      setTimeout(() => {
        setTrailImages((prev) => prev.filter((img) => img.id !== id))
      }, 1000)
    }
  }, [])

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    section.addEventListener("mousemove", handleMouseMove)
    return () => {
      section.removeEventListener("mousemove", handleMouseMove)
      if (idleTimerRef.current) clearTimeout(idleTimerRef.current)
    }
  }, [handleMouseMove])

  return (
    <section
      ref={sectionRef}
      className="relative h-screen w-full overflow-hidden flex flex-col"
    >
      {/* layer 1: background video from YouTube */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <iframe
          width="100%"
          height="100%"
          src="https://www.youtube.com/embed/v-nNHs9dGe4?autoplay=1&mute=1&loop=1&playlist=v-nNHs9dGe4&controls=0&modestbranding=1&rel=0&fs=0"
          title="Background Video"
          frameBorder="0"
          allow="autoplay; muted"
          style={{
            position: "absolute",
            top: "-75px",
            left: "-75px",
            width: "calc(100% + 150px)",
            height: "calc(100% + 150px)",
            pointerEvents: "none",
          }}
        />
      </div>

      {/* layer 2: black solid overlay at 90% opacity */}
      <div className="absolute inset-0 z-[1] bg-black/90" />

      {/* mouse trail images -- above noise overlay */}
      {trailImages.map((img, index) => (
        <div
          key={img.id}
          className="fixed z-[110] pointer-events-none"
          style={{
            left: img.x - 112,
            top: img.y - 82,
            animation: "trail-fade 1s ease-out forwards",
          }}
        >
          <img
            src={img.src || "/placeholder.svg"}
            alt=""
            className={`w-[225px] h-[162px] object-cover rounded-xl transition-opacity duration-200 ease-out ${isIdle ? "opacity-0" : "opacity-100"}`}
            style={{
              filter: "grayscale(20%) contrast(1.1)",
              transitionDelay: isIdle ? `${index * 15}ms` : "0ms",
            }}
          />
        </div>
      ))}

      {/* top header bar */}
      <header className="relative z-[120] flex items-center justify-between px-8 pt-8 pb-4">
        {/* left: name */}
        <a
          href="#"
          className="text-foreground/70 transition-colors duration-300 hover:text-accent"
          style={{
            fontWeight: 300,
            fontSize: "15px",
            letterSpacing: "0.02em",
          }}
        >
          {"poka.jpg"}
        </a>

        {/* center: nav links */}
        <nav className="flex items-center gap-8">
          <a
            href="#about"
            className="text-foreground/70 transition-colors duration-300 hover:text-accent"
            style={{
              fontWeight: 300,
              fontSize: "15px",
              letterSpacing: "0.02em",
            }}
          >
            {"about"}
          </a>
          <a
            href="#work"
            className="text-foreground/70 transition-colors duration-300 hover:text-accent"
            style={{
              fontWeight: 300,
              fontSize: "15px",
              letterSpacing: "0.02em",
            }}
          >
            {"work"}
          </a>
          <a
            href="#contact"
            className="text-foreground/70 transition-colors duration-300 hover:text-accent"
            style={{
              fontWeight: 300,
              fontSize: "15px",
              letterSpacing: "0.02em",
            }}
          >
            {"contact"}
          </a>
        </nav>

        {/* right: role */}
        <span
          className="text-foreground/70 transition-colors duration-300 hover:text-accent cursor-default"
          style={{
            fontWeight: 300,
            fontSize: "15px",
            letterSpacing: "0.02em",
          }}
        >
          {"visual director"}
        </span>
      </header>

      {/* center titles -- vertically centered, nudged up ~7% */}
      <div className="relative z-[5] flex-1 flex flex-col items-center justify-center" style={{ marginTop: "-7vh" }}>
        <h1
          className="text-foreground select-none uppercase text-center font-mono"
          style={{
            fontWeight: 400,
            fontSize: "clamp(1.6rem, 3.8vw, 3.4rem)",
            letterSpacing: "-0.01em",
            lineHeight: 1.05,
            minWidth: "14ch",
          }}
        >
          {scrambledTitle}
        </h1>
        <p
          className="text-foreground text-center mt-2"
          style={{
            fontWeight: 400,
            fontSize: "clamp(0.95rem, 2vw, 1.6rem)",
            letterSpacing: "0.01em",
          }}
        >
          <span className="uppercase">{"david krivets"}</span>
          <span>{"/@poka.jpg"}</span>
        </p>
      </div>

      {/* bottom bar - centered only */}
      <div className="relative z-[5] flex items-end justify-center px-8 pb-8">
        <div className="flex flex-col items-center gap-0.5">
          <span
            className="text-foreground/50 uppercase"
            style={{ fontWeight: 300, fontSize: "10px", letterSpacing: "0.15em" }}
          >
            {"collection of"}
          </span>
          <span
            className="text-foreground/50 uppercase"
            style={{ fontWeight: 300, fontSize: "10px", letterSpacing: "0.15em" }}
          >
            {"personal / commercial works"}
          </span>
        </div>
      </div>

      <style jsx>{`
        @keyframes trail-fade {
          0% {
            opacity: 0;
            transform: scale(0.85) translateY(8px);
          }
          6% {
            opacity: 0.9;
            transform: scale(1) translateY(0);
          }
          60% {
            opacity: 0.7;
            transform: scale(1) translateY(-4px);
          }
          100% {
            opacity: 0;
            transform: scale(0.95) translateY(-20px);
          }
        }
      `}</style>
    </section>
  )
}
