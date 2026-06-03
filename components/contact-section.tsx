"use client"

import { useState } from "react"
import { motion } from "framer-motion"

const SOCIALS = [
  { label: "instagram",      href: "https://www.instagram.com/poka.jpg/" },
  { label: "behance",        href: "https://www.behance.net/davidkrivets" },
  { label: "linkedin",       href: "https://www.linkedin.com/in/david-krivets/" },
  { label: "telegram",       href: "https://t.me/David_Krivets" },
  { label: "ydm.collective", href: "https://www.instagram.com/ydm.collective/" },
  { label: "david.krvts@gmail.com",       href: "mailto:david.krvts@gmail.com" },
]

export default function ContactSection() {
  const [revealed, setRevealed] = useState(false)

  return (
    <section
      id="contact"
      className="relative h-screen w-full flex flex-col items-center justify-center overflow-hidden"
      style={{ backgroundColor: "hsl(0 0% 3%)" }}
      onClick={() => {
        if (revealed) {
          setRevealed(false)
        }
      }}
    >
      {/* Noise overlay */}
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

      {/* "LET'S WORK" title -- 20% bigger, turns red on hover */}
      <motion.button
        type="button"
        onClick={() => setRevealed(true)}
        className="relative z-10 focus:outline-none cursor-pointer group"
        animate={{
          y: revealed ? "-10vh" : "16vh",
        }}
        transition={{ type: "spring", stiffness: 300, damping: 26, mass: 0.5 }}
        style={{ pointerEvents: revealed ? "none" : "auto" }}
      >
        <h2
          className="font-sans uppercase select-none leading-none text-center transition-colors duration-300 text-white group-hover:text-accent"
          style={{
            fontSize: "clamp(2.16rem, 5.04vw, 4.56rem)",
            fontWeight: 400,
            letterSpacing: "-0.01em",
          }}
        >
          {"LET'S WORK"}
        </h2>
      </motion.button>

      {/* Social links -- appear below after click */}
      <motion.div
        className="relative z-10 flex flex-col items-center"
        initial={{ opacity: 1, y: "16vh" }}
        animate={{
          y: revealed ? "-6vh" : "16vh",
        }}
        transition={{ type: "spring", stiffness: 300, damping: 26, mass: 0.5 }}
        style={{ pointerEvents: revealed ? "auto" : "none", marginTop: "1vh" }}
      >
        {/* Blurred background text with all socials */}
        <motion.div 
          className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none" 
          style={{ filter: "blur(8px)", zIndex: -1 }}
          animate={{ opacity: revealed ? 0.2 : 0 }}
        >
          <div className="text-center">
            {SOCIALS.map((social) => (
              <div key={social.label} className="text-white/40 uppercase text-sm font-light" style={{ fontSize: "clamp(0.7rem, 1.5vw, 1.2rem)", letterSpacing: "0.08em" }}>
                {social.label}
              </div>
            ))}
          </div>
        </motion.div>

        <div className="flex flex-col items-center gap-3">
          {SOCIALS.map((social, i) => (
            <motion.a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative block"
              onClick={(e) => {
                e.stopPropagation()
              }}
              initial={{ opacity: 0, y: 0 }}
              animate={{
                opacity: revealed ? 1 : Math.max(0, 0.4 - i * 0.12),
                y: revealed ? 0 : -20 * i,
                scale: revealed ? 1 : 0.95 - i * 0.05,
              }}
              transition={{
                type: "spring",
                stiffness: 300,
                damping: 26,
                mass: 0.5,
                delay: revealed ? 0.05 + i * 0.03 : 0,
              }}
            >
              <span
                className="font-sans uppercase select-none leading-none transition-colors duration-300 text-white/40 group-hover:text-accent"
                style={{
                  fontSize: "clamp(0.9rem, 2.2vw, 2rem)",
                  fontWeight: 300,
                  letterSpacing: "0.08em",
                  whiteSpace: "nowrap",
                }}
              >
                {social.label}
              </span>
            </motion.a>
          ))}
        </div>

        {/* Close button */}
        <motion.button
          type="button"
          onClick={() => setRevealed(false)}
          className="mt-10 cursor-pointer focus:outline-none group"
          initial={{ opacity: 0 }}
          animate={{ opacity: revealed ? 1 : 0 }}
          transition={{ delay: revealed ? 0.6 : 0, duration: 0.3 }}
        >
          <span
            className="font-sans uppercase tracking-widest transition-colors duration-300 group-hover:text-white"
            style={{
              fontSize: "10px",
              letterSpacing: "0.15em",
              color: "hsl(0 0% 100% / 0.3)",
            }}
          >
            CLOSE
          </span>
        </motion.button>
      </motion.div>

      {/* Footer */}
      <div className="absolute bottom-8 left-0 right-0 flex items-center justify-between px-8 z-10">
        <p
          className="font-sans"
          style={{ fontSize: "10px", color: "hsl(0 0% 100% / 0.3)", letterSpacing: "0.08em" }}
        >
          poka.jpg
        </p>
        <p
          className="font-sans"
          style={{ fontSize: "10px", color: "hsl(0 0% 100% / 0.3)", letterSpacing: "0.08em" }}
        >
          {"© 2026"}
        </p>
      </div>
    </section>
  )
}
