"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

const artworks = [
  {
    id: 1,
    title: "Ethereal Dawn",
    medium: "Watercolor",
    category: "watercolor",
    src: "https://picsum.photos/seed/sorn01/600/750",
    w: 600,
    h: 750,
  },
  {
    id: 2,
    title: "Urban Pulse",
    medium: "Oil on Canvas",
    category: "oil",
    src: "https://picsum.photos/seed/sorn02/800/560",
    w: 800,
    h: 560,
  },
  {
    id: 3,
    title: "Monsoon Reverie",
    medium: "Mixed Media",
    category: "mixed",
    src: "https://picsum.photos/seed/sorn03/600/600",
    w: 600,
    h: 600,
  },
  {
    id: 4,
    title: "Golden Silence",
    medium: "Acrylic",
    category: "acrylic",
    src: "https://picsum.photos/seed/sorn04/600/780",
    w: 600,
    h: 780,
  },
  {
    id: 5,
    title: "Whispering Pines",
    medium: "Watercolor",
    category: "watercolor",
    src: "https://picsum.photos/seed/sorn05/800/560",
    w: 800,
    h: 560,
  },
  {
    id: 6,
    title: "Abstract Reverie",
    medium: "Oil on Canvas",
    category: "oil",
    src: "https://picsum.photos/seed/sorn06/600/620",
    w: 600,
    h: 620,
  },
  {
    id: 7,
    title: "Crimson Tide",
    medium: "Mixed Media",
    category: "mixed",
    src: "https://picsum.photos/seed/sorn07/600/740",
    w: 600,
    h: 740,
  },
  {
    id: 8,
    title: "Neon Dreams",
    medium: "Digital Art",
    category: "digital",
    src: "https://picsum.photos/seed/sorn08/800/600",
    w: 800,
    h: 600,
  },
  {
    id: 9,
    title: "The Dreamer",
    medium: "Charcoal",
    category: "mixed",
    src: "https://picsum.photos/seed/sorn09/600/600",
    w: 600,
    h: 600,
  },
  {
    id: 10,
    title: "Autumn Solitude",
    medium: "Acrylic",
    category: "acrylic",
    src: "https://picsum.photos/seed/sorn10/800/560",
    w: 800,
    h: 560,
  },
  {
    id: 11,
    title: "Morning Mist",
    medium: "Watercolor",
    category: "watercolor",
    src: "https://picsum.photos/seed/sorn11/600/760",
    w: 600,
    h: 760,
  },
  {
    id: 12,
    title: "City in Blue",
    medium: "Digital Art",
    category: "digital",
    src: "https://picsum.photos/seed/sorn12/600/600",
    w: 600,
    h: 600,
  },
];

const CATEGORIES = [
  { key: "all", label: "All" },
  { key: "watercolor", label: "Watercolor" },
  { key: "oil", label: "Oil" },
  { key: "acrylic", label: "Acrylic" },
  { key: "mixed", label: "Mixed Media" },
  { key: "digital", label: "Digital" },
];

export default function Gallery() {
  const [active, setActive] = useState("all");

  const filtered =
    active === "all"
      ? artworks
      : artworks.filter((a) => a.category === active);

  return (
    <section id="gallery" className="bg-zinc-950 py-28">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section header */}
        <div className="text-center mb-14">
          <div className="flex items-center justify-center gap-3 mb-5">
            <div className="w-12 h-px bg-gold" />
            <span className="text-gold text-[10px] tracking-[0.4em] uppercase">
              Portfolio
            </span>
            <div className="w-12 h-px bg-gold" />
          </div>
          <h2 className="font-playfair text-5xl text-zinc-100 mb-4">
            My Works
          </h2>
          <p className="text-zinc-500 max-w-sm mx-auto text-sm leading-relaxed">
            Each piece tells a story — a journey of emotion captured in colour
            and form.
          </p>
        </div>

        {/* Filter tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.key}
              onClick={() => setActive(cat.key)}
              className={`px-5 py-2 text-[10px] tracking-[0.25em] uppercase font-medium transition-all duration-300 ${
                active === cat.key
                  ? "bg-gold text-zinc-950"
                  : "border border-zinc-800 text-zinc-500 hover:border-gold/60 hover:text-gold"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Masonry grid */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-5">
          <AnimatePresence>
            {filtered.map((art) => (
              <motion.div
                key={art.id}
                layout
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={{ duration: 0.35, ease: "easeOut" }}
                className="relative group break-inside-avoid mb-5 overflow-hidden"
              >
                <Image
                  src={art.src}
                  alt={art.title}
                  width={art.w}
                  height={art.h}
                  className="w-full h-auto object-cover"
                />
                {/* Hover overlay */}
                <div className="absolute inset-0 bg-zinc-950/85 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                  <div className="w-8 h-px bg-gold mb-3" />
                  <h3 className="font-playfair text-xl text-zinc-100 mb-1">
                    {art.title}
                  </h3>
                  <p className="text-gold text-[10px] tracking-[0.3em] uppercase">
                    {art.medium}
                  </p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
