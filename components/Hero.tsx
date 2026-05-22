"use client";

import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 32 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, delay, ease: "easeOut" } as const,
});

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen bg-zinc-950 flex items-center overflow-hidden"
    >
      {/* Ambient glow orbs */}
      <div className="absolute top-1/4 -left-40 w-[500px] h-[500px] bg-gold/8 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/4 -right-40 w-[400px] h-[400px] bg-gold/6 rounded-full blur-[140px] pointer-events-none" />

      {/* Subtle grid */}
      <div
        className="absolute inset-0 opacity-[0.025] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(#C9A84C 1px, transparent 1px), linear-gradient(90deg, #C9A84C 1px, transparent 1px)",
          backgroundSize: "80px 80px",
        }}
      />

      {/* Decorative rings */}
      <div className="absolute top-16 right-16 w-72 h-72 border border-gold/8 rounded-full pointer-events-none" />
      <div className="absolute top-20 right-20 w-60 h-60 border border-gold/5 rounded-full pointer-events-none" />
      <div className="absolute bottom-24 left-12 w-40 h-40 border border-gold/10 rounded-full pointer-events-none" />
      <div className="absolute bottom-28 left-16 w-32 h-32 border border-gold/6 rounded-full pointer-events-none" />

      {/* Vertical label (desktop) */}
      <div className="absolute right-8 top-1/2 -translate-y-1/2 hidden lg:flex flex-col items-center gap-4 pointer-events-none">
        <span
          className="text-zinc-600 text-[10px] tracking-[0.4em] uppercase"
          style={{ writingMode: "vertical-rl" }}
        >
          Scroll to explore
        </span>
        <div className="w-px h-20 bg-gradient-to-b from-zinc-600 to-transparent" />
      </div>

      {/* Main content */}
      <div className="relative max-w-7xl mx-auto px-6 pt-28 pb-16 w-full">
        <div className="max-w-4xl">
          {/* Tag line */}
          <motion.div {...fadeUp(0)} className="flex items-center gap-3 mb-8">
            <div className="w-12 h-px bg-gold" />
            <span className="text-gold text-xs tracking-[0.35em] uppercase font-medium">
              Fine Artist &amp; Creative Soul
            </span>
          </motion.div>

          {/* Name — solid line */}
          <motion.h1
            {...fadeUp(0.15)}
            className="font-playfair font-bold leading-none text-zinc-100 text-[clamp(4rem,12vw,9rem)]"
          >
            Sorna
          </motion.h1>

          {/* Name — outlined line */}
          <motion.h1
            {...fadeUp(0.28)}
            className="font-playfair font-bold leading-none mb-8 text-[clamp(4rem,12vw,9rem)]"
            style={{
              WebkitTextStroke: "1.5px #C9A84C",
              color: "transparent",
            }}
          >
            lakshmi
          </motion.h1>

          {/* Tagline */}
          <motion.p
            {...fadeUp(0.42)}
            className="text-zinc-400 text-lg max-w-lg leading-relaxed mb-10"
          >
            Where imagination breathes life into canvas — creating art that
            speaks without words and stays with you long after you look away.
          </motion.p>

          {/* CTA buttons */}
          <motion.div
            {...fadeUp(0.55)}
            className="flex flex-col sm:flex-row gap-4 mb-16"
          >
            <a
              href="#gallery"
              className="inline-flex items-center justify-center bg-gold text-zinc-950 px-8 py-4 text-xs font-bold tracking-[0.25em] uppercase hover:bg-gold-light transition-colors duration-300"
            >
              Explore Gallery
            </a>
            <a
              href="#about"
              className="inline-flex items-center justify-center border border-zinc-700 text-zinc-300 px-8 py-4 text-xs font-medium tracking-[0.25em] uppercase hover:border-gold hover:text-gold transition-all duration-300"
            >
              About Me
            </a>
          </motion.div>

          {/* Stats row */}
          <motion.div
            {...fadeUp(0.68)}
            className="flex gap-12 pt-8 border-t border-zinc-800/70"
          >
            {[
              { value: "50+", label: "Artworks" },
              { value: "5+", label: "Years" },
              { value: "12+", label: "Exhibitions" },
            ].map((s) => (
              <div key={s.label}>
                <div className="font-playfair text-3xl font-bold text-gold">
                  {s.value}
                </div>
                <div className="text-zinc-500 text-[10px] tracking-[0.3em] uppercase mt-1">
                  {s.label}
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 2.2, ease: "easeInOut" }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-zinc-600"
      >
        <ArrowDown size={18} />
      </motion.div>
    </section>
  );
}
