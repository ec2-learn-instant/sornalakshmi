import { Lightbulb, Pencil, Layers } from "lucide-react";

const STEPS = [
  {
    number: "01",
    Icon: Lightbulb,
    title: "Inspiration",
    description:
      "Every artwork begins with a spark — an emotion, a moment in nature, a fleeting dream. I immerse myself in the feeling I want to capture before a single stroke is made.",
  },
  {
    number: "02",
    Icon: Pencil,
    title: "Sketching",
    description:
      "Ideas take shape through rough sketches and studies. This phase is about exploration — testing compositions, tonal values, and the visual narrative of the piece.",
  },
  {
    number: "03",
    Icon: Layers,
    title: "Bringing to Life",
    description:
      "Layer by layer, the artwork evolves. Colours blend, textures emerge, and the canvas breathes. This is where patience meets passion and art truly comes alive.",
  },
];

export default function Process() {
  return (
    <section className="bg-zinc-950 py-28">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-5">
            <div className="w-12 h-px bg-gold" />
            <span className="text-gold text-[10px] tracking-[0.4em] uppercase">
              Workflow
            </span>
            <div className="w-12 h-px bg-gold" />
          </div>
          <h2 className="font-playfair text-5xl text-zinc-100 mb-4">
            My Creative Process
          </h2>
          <p className="text-zinc-500 max-w-sm mx-auto text-sm leading-relaxed">
            Art is a journey, not a destination. Here&apos;s how I transform an
            idea into a finished piece.
          </p>
        </div>

        {/* Steps */}
        <div className="grid md:grid-cols-3 gap-6 relative">
          {/* Connecting line (desktop) */}
          <div className="hidden md:block absolute top-14 left-[33%] right-[33%] h-px bg-gold/15" />

          {STEPS.map((step, i) => (
            <div
              key={step.number}
              className="relative bg-zinc-900 border border-zinc-800 p-8 group hover:border-gold/30 transition-all duration-400"
            >
              {/* Step number */}
              <div className="font-playfair text-7xl font-bold text-zinc-800/70 group-hover:text-gold/15 transition-colors duration-400 leading-none mb-4">
                {step.number}
              </div>

              {/* Icon box */}
              <div className="w-12 h-12 border border-gold/30 flex items-center justify-center mb-6 group-hover:border-gold group-hover:bg-gold/8 transition-all duration-300">
                <step.Icon className="text-gold" size={18} />
              </div>

              <h3 className="font-playfair text-xl text-zinc-100 mb-3">
                {step.title}
              </h3>
              <p className="text-zinc-500 text-sm leading-relaxed">
                {step.description}
              </p>

              {/* Arrow connector (desktop) */}
              {i < STEPS.length - 1 && (
                <div className="hidden md:block absolute top-14 -right-3 w-6 h-6 border-t border-r border-gold/20 rotate-45" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
