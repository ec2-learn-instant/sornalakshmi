const LINKS = ["Gallery", "About", "Contact"];

export default function Footer() {
  return (
    <footer className="bg-zinc-950 border-t border-zinc-800/60 py-8">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Brand */}
        <div className="flex items-center gap-3">
          <div className="w-6 h-px bg-gold" />
          <span className="font-playfair text-lg font-bold text-gold tracking-wide">
            Sornalakshmi
          </span>
        </div>

        {/* Copyright */}
        <p className="text-zinc-600 text-[11px] tracking-wide text-center">
          © {new Date().getFullYear()} Sornalakshmi. All rights reserved.
          <span className="text-zinc-700 mx-2">·</span>
          Crafted with passion.
        </p>

        {/* Nav links */}
        <div className="flex gap-6">
          {LINKS.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              className="text-zinc-600 hover:text-gold text-[10px] tracking-[0.3em] uppercase transition-colors duration-300"
            >
              {link}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
