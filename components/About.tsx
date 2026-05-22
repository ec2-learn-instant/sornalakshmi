import Image from "next/image";
import { Palette, Award, Heart } from "lucide-react";

const MEDIUMS = [
  "Watercolor",
  "Oil on Canvas",
  "Acrylic",
  "Mixed Media",
  "Digital Art",
  "Charcoal",
];

const STATS = [
  { icon: Palette, value: "6+", label: "Mediums" },
  { icon: Award, value: "12+", label: "Exhibitions" },
  { icon: Heart, value: "50+", label: "Artworks" },
];

export default function About() {
  return (
    <section id="about" className="bg-zinc-900 py-28">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          {/* Image column */}
          <div className="relative">
            <div className="relative aspect-[3/4] max-w-sm mx-auto lg:mx-0">
              {/* Offset frame */}
              <div className="absolute -top-4 -left-4 w-full h-full border border-gold/25" />
              <div className="absolute -bottom-4 -right-4 w-full h-full border border-gold/12" />

              {/* Portrait */}
              <Image
                src="https://picsum.photos/seed/sornportrait/600/800"
                alt="Sornalakshmi — Artist portrait"
                fill
                className="object-cover"
              />

              {/* Corner marks */}
              <div className="absolute top-0 left-0 w-10 h-10 border-t-2 border-l-2 border-gold" />
              <div className="absolute bottom-0 right-0 w-10 h-10 border-b-2 border-r-2 border-gold" />
            </div>

            {/* Floating badge */}
            <div className="absolute bottom-6 -right-4 lg:right-0 xl:-right-8 bg-zinc-950 border border-zinc-800 px-5 py-4 shadow-2xl">
              <div className="font-playfair text-3xl font-bold text-gold leading-none">
                5+
              </div>
              <div className="text-zinc-500 text-[10px] tracking-[0.25em] uppercase mt-1">
                Years of
                <br />
                Passion
              </div>
            </div>
          </div>

          {/* Content column */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-px bg-gold" />
              <span className="text-gold text-[10px] tracking-[0.4em] uppercase">
                About Me
              </span>
            </div>

            <h2 className="font-playfair text-5xl text-zinc-100 leading-tight mb-6">
              The Artist
              <br />
              <span className="italic text-gold">Behind the Brush</span>
            </h2>

            <p className="text-zinc-400 leading-relaxed mb-5 text-sm">
              Hi, I&apos;m Sornalakshmi — a passionate fine artist with a deep
              love for translating emotions and stories into visual art. My
              journey began with a single brush and an endless curiosity, growing
              into a rich practice that spans multiple mediums and styles.
            </p>
            <p className="text-zinc-400 leading-relaxed mb-10 text-sm">
              I believe art is not just about technique — it&apos;s about
              connection. Every piece I create carries a piece of my soul,
              inviting the viewer to pause, feel, and reflect. Whether it&apos;s
              the delicate transparency of watercolor or the bold texture of oil,
              I strive to make each artwork a lived experience.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 mb-10">
              {STATS.map(({ icon: Icon, value, label }) => (
                <div
                  key={label}
                  className="border border-zinc-800 p-4 text-center hover:border-gold/40 transition-colors duration-300"
                >
                  <Icon className="text-gold mx-auto mb-2" size={18} />
                  <div className="font-playfair text-2xl text-zinc-100 font-bold">
                    {value}
                  </div>
                  <div className="text-zinc-500 text-[10px] tracking-[0.25em] uppercase mt-1">
                    {label}
                  </div>
                </div>
              ))}
            </div>

            {/* Mediums */}
            <div>
              <p className="text-zinc-600 text-[10px] tracking-[0.35em] uppercase mb-3">
                Mediums I Work With
              </p>
              <div className="flex flex-wrap gap-2">
                {MEDIUMS.map((m) => (
                  <span
                    key={m}
                    className="border border-zinc-800 text-zinc-400 px-3 py-1.5 text-[11px] tracking-wide hover:border-gold/40 hover:text-gold-light transition-colors duration-300"
                  >
                    {m}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
