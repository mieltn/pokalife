"use client"

import { useState, useEffect } from "react"
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion"

interface WorkItem {
  id: number
  src: string
  title: string
  category: string
  scatter: { top: string; left: string; width: string }
}

/*
 * 14 items randomly scattered across the viewport.
 * Positions hand-placed to cover every zone without heavy overlap.
 * top: between 12% and 78%, left: between 2% and 82%.
 * All widths between 11vw and 16vw for variety.
 * NO rotation anywhere.
 */
const WORKS: WorkItem[] = [
  { id: 1,  src: "/images/work-1.jpg",  title: "elixir",     category: "product video",     scatter: { top: "12%", left: "3%",  width: "14vw" } },
  { id: 2,  src: "/images/work-2.jpg",  title: "fragments",  category: "cgi art",           scatter: { top: "14%", left: "38%", width: "12vw" } },
  { id: 3,  src: "/images/work-3.jpg",  title: "momentum",   category: "commercial",        scatter: { top: "10%", left: "70%", width: "13vw" } },
  { id: 4,  src: "/images/work-4.jpg",  title: "drive",      category: "automotive cgi",    scatter: { top: "30%", left: "18%", width: "15vw" } },
  { id: 5,  src: "/images/work-5.jpg",  title: "chronos",    category: "product video",     scatter: { top: "28%", left: "55%", width: "11vw" } },
  { id: 6,  src: "/images/work-6.jpg",  title: "morphe",     category: "cgi & vfx",         scatter: { top: "32%", left: "82%", width: "13vw" } },
  { id: 7,  src: "/images/work-7.jpg",  title: "surface",    category: "product render",    scatter: { top: "48%", left: "2%",  width: "12vw" } },
  { id: 8,  src: "/images/work-8.jpg",  title: "void",       category: "cinematics",        scatter: { top: "50%", left: "35%", width: "14vw" } },
  { id: 9,  src: "/images/work-9.jpg",  title: "aureate",    category: "product video",     scatter: { top: "46%", left: "65%", width: "12vw" } },
  { id: 10, src: "/images/work-10.jpg", title: "flux",       category: "cgi art",           scatter: { top: "66%", left: "8%",  width: "13vw" } },
  { id: 11, src: "/images/work-11.jpg", title: "spectra",    category: "art direction",     scatter: { top: "68%", left: "42%", width: "11vw" } },
  { id: 12, src: "/images/work-12.jpg", title: "aegis",      category: "product render",    scatter: { top: "64%", left: "75%", width: "14vw" } },
  { id: 13, src: "/images/work-13.jpg", title: "noir",       category: "commercial",        scatter: { top: "78%", left: "22%", width: "12vw" } },
  { id: 14, src: "/images/work-15.jpg", title: "good day",   category: "meme",              scatter: { top: "76%", left: "56%", width: "13vw" } },
]

/* Thumbnail row helpers */
const THUMB_SIZE = "5vw"
const THUMB_GAP = 0.8 /* vw */

function getThumbLeft(indexInRow: number, totalThumbs: number): string {
  const totalWidth = totalThumbs * 5 + (totalThumbs - 1) * THUMB_GAP
  const startOffset = (100 - totalWidth) / 2
  return `${startOffset + indexInRow * (5 + THUMB_GAP)}vw`
}

const SPRING = { type: "spring" as const, stiffness: 170, damping: 26, mass: 0.8 }

export default function PortfolioSection() {
  const [selectedId, setSelectedId] = useState<number | null>(null)

  // Floating Gallery Mouse Tracking
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  
  // High damping for that smooth "floating" lerp feel
  const smoothX = useSpring(mouseX, { damping: 50, stiffness: 400, mass: 0.5 })
  const smoothY = useSpring(mouseY, { damping: 50, stiffness: 400, mass: 0.5 })

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      // Normalize from -1 (left/top) to 1 (right/bottom)
      const x = (e.clientX / window.innerWidth - 0.5) * 2
      const y = (e.clientY / window.innerHeight - 0.5) * 2
      mouseX.set(x)
      mouseY.set(y)
    }
    window.addEventListener("mousemove", handleMouseMove)
    return () => window.removeEventListener("mousemove", handleMouseMove)
  }, [mouseX, mouseY])

  const thumbOrder = selectedId !== null ? WORKS.filter((w) => w.id !== selectedId) : []

  return (
    <section
      id="work"
      className="relative w-full overflow-hidden"
      style={{ backgroundColor: "hsl(0 0% 3%)", height: "100vh" }}
      onClick={() => {
        if (selectedId !== null) {
          setSelectedId(null)
        }
      }}
    >
      {/* Noise overlay -- z-[1], BELOW images */}
      <div
        className="absolute inset-0 pointer-events-none z-[1]"
        style={{
          opacity: 0.12,
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
          backgroundRepeat: "repeat",
          backgroundSize: "180px 180px",
        }}
      />

      {/* WORKS title -- same style as CAPABILITIES */}
      <div
        className="absolute top-0 left-0 right-0 z-[10] flex items-center justify-center"
        style={{
          paddingTop: "3vh",
          opacity: selectedId !== null ? 0 : 1,
          transition: "opacity 0.4s ease",
          pointerEvents: "none",
        }}
      >
        <span
          className="font-sans uppercase select-none leading-none"
          style={{
            fontSize: "clamp(1.8rem, 4.2vw, 3.8rem)",
            fontWeight: 400,
            letterSpacing: "-0.01em",
            color: "hsl(0 0% 100%)",
          }}
        >
          WORKS
        </span>
      </div>

      {/* Close button */}
      {selectedId !== null && (
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.15, duration: 0.3 }}
          onClick={() => setSelectedId(null)}
          className="absolute top-7 right-8 z-[50] cursor-pointer focus:outline-none group"
          aria-label="Close focus view"
        >
          <span
            className="font-sans uppercase tracking-widest text-white/50 group-hover:text-white transition-colors duration-300"
            style={{ fontSize: "11px", letterSpacing: "0.15em" }}
          >
            CLOSE
          </span>
        </motion.button>
      )}

      {/* Info bar for selected image */}
      {selectedId !== null && (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25, duration: 0.4 }}
          className="absolute bottom-8 left-0 right-0 z-[30] flex items-end justify-between px-8"
        >
          <div>
            <p className="text-white font-sans text-lg font-medium lowercase leading-tight">
              {WORKS.find((w) => w.id === selectedId)?.title}
            </p>
            <p className="font-sans lowercase" style={{ fontSize: "11px", color: "hsl(0 0% 55%)" }}>
              {WORKS.find((w) => w.id === selectedId)?.category}
            </p>
          </div>
          <span
            className="font-mono uppercase"
            style={{ fontSize: "10px", color: "hsl(0 0% 35%)", letterSpacing: "0.1em" }}
          >
            {String(WORKS.findIndex((w) => w.id === selectedId) + 1).padStart(2, "0")}
            {" / "}
            {String(WORKS.length).padStart(2, "0")}
          </span>
        </motion.div>
      )}

      {/* Images -- always in DOM, animate between states */}
      {WORKS.map((work) => (
        <WorkCard
          key={work.id}
          work={work}
          selectedId={selectedId}
          setSelectedId={setSelectedId}
          thumbOrder={thumbOrder}
          smoothX={smoothX}
          smoothY={smoothY}
        />
      ))}
    </section>
  )
}

function WorkCard({
  work,
  selectedId,
  setSelectedId,
  thumbOrder,
  smoothX,
  smoothY,
}: {
  work: WorkItem
  selectedId: number | null
  setSelectedId: (id: number | null) => void
  thumbOrder: WorkItem[]
  smoothX: any
  smoothY: any
}) {
  const isSelected = work.id === selectedId
  const thumbIndex = thumbOrder.findIndex((w) => w.id === work.id)
  const isThumb = selectedId !== null && !isSelected

  let targetTop: string
  let targetLeft: string
  let targetWidth: string
  let targetZIndex: number

  if (selectedId === null) {
    targetTop = work.scatter.top
    targetLeft = work.scatter.left
    targetWidth = work.scatter.width
    targetZIndex = 5
  } else if (isSelected) {
    targetTop = "16%"
    targetLeft = "50%"
    targetWidth = "50vw"
    targetZIndex = 20
  } else {
    targetTop = "3%"
    targetLeft = getThumbLeft(thumbIndex, thumbOrder.length)
    targetWidth = THUMB_SIZE
    targetZIndex = 10
  }

  // Floating Gallery Math:
  // Each item gets a different depth multiplier (1.0 to 2.5) based on its ID.
  // We move the item OPPOSITE to the mouse direction to create 3D parallax depth.
  const depth = 1 + (work.id % 4) * 0.5 
  const parallaxX = useTransform(smoothX, [-1, 1], [10 * depth, -10 * depth])
  const parallaxY = useTransform(smoothY, [-1, 1], [10 * depth, -10 * depth])

  return (
    <motion.div
      className="absolute"
      animate={{
        top: targetTop,
        left: targetLeft,
        width: targetWidth,
        zIndex: targetZIndex,
      }}
      transition={SPRING}
      style={{
        x: selectedId === null ? parallaxX : 0,
        y: selectedId === null ? parallaxY : 0,
        minWidth: isThumb ? "50px" : "100px",
        maxWidth: isSelected ? "800px" : isThumb ? "80px" : "240px",
      }}
    >
      <motion.button
        onClick={(e) => {
          e.stopPropagation()
          if (selectedId === null) {
            setSelectedId(work.id)
          } else if (isThumb) {
            setSelectedId(work.id)
          }
        }}
        className="relative cursor-pointer focus:outline-none group w-full h-full"
        animate={{
          x: isSelected ? "-50%" : "0%",
        }}
        transition={SPRING}
      >
        {/* Shadow */}
        <div
          className="absolute inset-0 rounded-sm pointer-events-none"
          style={{
            boxShadow: isSelected
              ? "0 25px 80px rgba(0,0,0,0.7)"
              : isThumb
                ? "0 2px 8px rgba(0,0,0,0.4)"
                : "0 8px 30px rgba(0,0,0,0.5)",
            transition: "box-shadow 0.4s ease",
          }}
        />

        <div
          className="relative overflow-hidden rounded-sm w-full"
          style={{ aspectRatio: isSelected ? "16/10" : "4/3" }}
        >
          <img
            src={work.src}
            alt={work.title}
            className="w-full h-full object-cover"
            style={{
              filter: isThumb
                ? "grayscale(40%) brightness(0.5)"
                : "grayscale(10%) contrast(1.05)",
              transition: "filter 0.4s ease",
            }}
            draggable={false}
          />

          {/* Hover overlay -- scattered state only */}
          {selectedId === null && (
            <div
              className="absolute inset-0 flex items-end p-2.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              style={{
                background: "linear-gradient(to top, rgba(0,0,0,0.65) 0%, transparent 50%)",
              }}
            >
              <div>
                <p className="text-white font-sans text-xs font-medium lowercase leading-tight">
                  {work.title}
                </p>
                <p className="font-sans lowercase text-white/60" style={{ fontSize: "9px" }}>
                  {work.category}
                </p>
              </div>
            </div>
          )}
        </div>
      </motion.button>
    </motion.div>
  )
}
