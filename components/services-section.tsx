"use client"

import { useEffect, useRef, useState } from "react"

/*
  Each service tag has a final position in vw/vh from center.
  Values are extreme to push text to the very edges of the screen.
  Positive X = right, negative X = left.
  Positive Y = down, negative Y = up.
*/
interface ServiceItem {
  text: string
  startX: number  // vw for initial clustered layout
  finalX: number  // vw for expanded layout
  finalY: number  // vh
}

const SERVICES: ServiceItem[] = [
  // Left side, stacked top to middle
  { text: "ART-DIRECTION",              startX: -14, finalX: -50, finalY: -30 },
  { text: "3D-ARTIST",                  startX: -11,  finalX: -50, finalY: -23 },
  { text: "PRODUCT VIDEO",              startX: -18, finalX: -50, finalY: -16 },
  { text: "SOCIAL MEDIA CONTENT",       startX: -16, finalX: -50, finalY:  -9 },
  { text: "CINEMATICS",                 startX: -15,  finalX: -50, finalY:  -2 },

  // Right side, stacked top to middle
  { text: "TEAM LEAD",                  startX:  12,  finalX:  50, finalY: -30 },
  { text: "COMMERCIALS",                startX:  13,  finalX:  50, finalY: -23 },
  { text: "ADVERTISING",                startX:  10,  finalX:  50, finalY: -16 },
  { text: "CGI & VFX",                  startX:  17,  finalX:  50, finalY: -9 },
  { text: "NAKED EYE",                  startX:  8,  finalX:  50, finalY:  -2 },
]

const MANIFESTO_1 =
  'Design without purpose is merely decoration. I am an art director and 3D artist obsessed with the \u201Cwhy\u201D behind every movement. I rewrite the rules of visual storytelling, turning abstract concepts into reality. From the first style frame to the final rendering, I treat every project as an opportunity to rethink standards, not just conform to them.'

const MANIFESTO_2 =
  "Clients:\nXiaomi\nSamsung\nAmazon\nGivenchy\nCeraVe\nKIA\nSKODA\nSLAVA MARLOW"

export default function ServicesSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      const section = sectionRef.current
      if (!section) return

      const rect = section.getBoundingClientRect()
      const windowH = window.innerHeight
      const sectionH = section.offsetHeight

      // Total distance from section entering viewport bottom to leaving viewport top
      const totalTravel = sectionH + windowH
      const scrolled = windowH - rect.top
      const raw = scrolled / totalTravel

      setProgress(Math.max(0, Math.min(1, raw)))
    }

    window.addEventListener("scroll", handleScroll, { passive: true })
    handleScroll()
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  // --- Animation Timelines based on full section travel (0 to 1) ---
  // 0.0 = Section enters bottom of screen
  // 0.5 = Section perfectly fills the screen (CENTER)
  // 1.0 = Section leaves top of screen

  // 1. Background: Flip from white to black early (0% to 20% travel)
  const bgRaw = Math.max(0, Math.min(1, progress / 0.2))
  const bgLightness = Math.round(95 - 92 * bgRaw)
  const bgColor = `hsl(0 0% ${bgLightness}%)`

  // 2. Explosion: Start early and finish by the time the section is centered (25% to 50%)
  const explosionRaw = Math.max(0, Math.min(1, (progress - 0.25) / 0.25))
  const eased = 1 - Math.pow(1 - explosionRaw, 2)
  const spread = eased

  // Text color follows the background flip (starts dark, ends white)
  const textLightness = Math.round(8 + 88 * bgRaw)
  const textColor = `hsl(0 0% ${textLightness}%)`

  // Bio text: Fades in simultaneously as explosion completes
  const bioRaw = Math.max(0, (eased - 0.7) / 0.3)
  const bioOpacity = Math.min(1, bioRaw)

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative w-full overflow-hidden"
      style={{ height: "100vh", backgroundColor: bgColor }}
    >
      {/* Noise grain overlay */}
      <div
        className="absolute inset-0 pointer-events-none z-[2]"
          style={{
            opacity: 0.18,
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
            backgroundRepeat: "repeat",
            backgroundSize: "180px 180px",
          }}
        />

        {/* CAPABILITIES -- huge, top center, always fully visible */}
        <div
          className="absolute top-[7vh] left-1/2 -translate-x-1/2 z-10 pointer-events-none"
        >
          <span
            className="font-sans uppercase select-none whitespace-nowrap leading-none"
            style={{
              fontSize: "clamp(1.8rem, 4.2vw, 3.8rem)",
              fontWeight: 400,
              letterSpacing: "-0.01em",
              color: textColor,
            }}
          >
            CAPABILITIES
          </span>
        </div>

        {/* Exploding tag cloud */}
        <div className="absolute inset-0 z-[1]">
          {SERVICES.map((item, i) => {
            // Words start at their unique startX so they form a clean block, then expand to finalX
            const x = item.startX + spread * (item.finalX - item.startX)
            const y = item.finalY 

            // At start (0%), all text is perfectly centered on its own anchor (-50%)
            // As they expand left (finalX < 0), they shift to 0% (left aligned to margin)
            // As they expand right (finalX > 0), they shift to -100% (right aligned to margin)
            let translateXPct = -50
            if (item.finalX < 0) {
              translateXPct = -50 + spread * 50 
            } else if (item.finalX > 0) {
              translateXPct = -50 - spread * 50 
            }

            return (
              <div
                key={i}
                className="absolute left-1/2 top-1/2 whitespace-nowrap pointer-events-none"
                style={{
                  transform: `translate(${translateXPct}%, -50%) translate(${x}vw, ${y}vh)`,
                  transition: "transform 0.05s linear",
                  willChange: "transform",
                }}
              >
                <span
                  className="font-sans uppercase select-none"
                  style={{
                    fontSize: "clamp(1.6rem, 4.0vw, 4.0rem)",
                    fontWeight: 800,
                    letterSpacing: "-0.02em",
                    lineHeight: 0.95,
                    color: textColor,
                  }}
                >
                  {item.text}
                </span>
              </div>
            )
          })}
        </div>

        {/* Bio / manifesto -- bottom right, fades in with explosion completion */}
        <div
          className="absolute bottom-8 right-8 md:right-12 lg:right-16 z-10 flex flex-col md:flex-row gap-6 md:gap-10 max-w-3xl pointer-events-none"
          style={{
            opacity: bioOpacity,
            transform: `translateY(${(1 - bioOpacity) * 20}px)`,
          }}
        >
          <p
            className="font-sans text-white leading-tight whitespace-pre-line"
            style={{
              fontSize: "clamp(0.8rem, 1.1vw, 1rem)",
              fontWeight: 300,
              maxWidth: "380px",
            }}
          >
            {MANIFESTO_1}
          </p>
          <p
            className="font-sans text-white leading-tight whitespace-pre-line"
            style={{
              fontSize: "clamp(0.8rem, 1.1vw, 1rem)",
              fontWeight: 300,
              maxWidth: "380px",
            }}
          >
            {MANIFESTO_2}
          </p>
        </div>

        {/* Sticker image -- bottom left */}
        <div
          className="absolute bottom-8 left-8 md:left-12 lg:left-16 z-10 pointer-events-none"
          style={{
            opacity: bioOpacity,
            transform: `translateY(${(1 - bioOpacity) * 20}px)`,
            width: "150px",
          }}
        >
          <img
            src="/images/sticker.png"
            alt="poka.jpg sticker"
            className="w-full h-auto"
          />
        </div>
    </section>
  )
}
