"use client";

import { useState } from "react";
import { Mail, MapPin, Globe, Share2, AtSign } from "lucide-react";

type FormState = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

const EMPTY: FormState = { name: "", email: "", subject: "", message: "" };

export default function Contact() {
  const [form, setForm] = useState<FormState>(EMPTY);
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setForm(EMPTY);
    setTimeout(() => setSent(false), 4000);
  };

  const field = (key: keyof FormState, value: string) =>
    setForm((f) => ({ ...f, [key]: value }));

  return (
    <section id="contact" className="bg-zinc-900 py-28">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-5">
            <div className="w-12 h-px bg-gold" />
            <span className="text-gold text-[10px] tracking-[0.4em] uppercase">
              Get in Touch
            </span>
            <div className="w-12 h-px bg-gold" />
          </div>
          <h2 className="font-playfair text-5xl text-zinc-100 mb-4">
            Let&apos;s Connect
          </h2>
          <p className="text-zinc-500 max-w-sm mx-auto text-sm leading-relaxed">
            Whether you&apos;d like to commission a piece, collaborate, or
            simply chat about art — I&apos;d love to hear from you.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16">
          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <label className="text-zinc-600 text-[10px] tracking-[0.3em] uppercase block mb-2">
                  Your Name
                </label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => field("name", e.target.value)}
                  placeholder="Jane Doe"
                  className="w-full bg-zinc-950 border border-zinc-800 text-zinc-200 px-4 py-3 text-sm placeholder:text-zinc-700 focus:outline-none focus:border-gold/60 transition-colors"
                />
              </div>
              <div>
                <label className="text-zinc-600 text-[10px] tracking-[0.3em] uppercase block mb-2">
                  Email
                </label>
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => field("email", e.target.value)}
                  placeholder="jane@example.com"
                  className="w-full bg-zinc-950 border border-zinc-800 text-zinc-200 px-4 py-3 text-sm placeholder:text-zinc-700 focus:outline-none focus:border-gold/60 transition-colors"
                />
              </div>
            </div>

            <div>
              <label className="text-zinc-600 text-[10px] tracking-[0.3em] uppercase block mb-2">
                Subject
              </label>
              <input
                type="text"
                value={form.subject}
                onChange={(e) => field("subject", e.target.value)}
                placeholder="Commission, Collaboration, Exhibition…"
                className="w-full bg-zinc-950 border border-zinc-800 text-zinc-200 px-4 py-3 text-sm placeholder:text-zinc-700 focus:outline-none focus:border-gold/60 transition-colors"
              />
            </div>

            <div>
              <label className="text-zinc-600 text-[10px] tracking-[0.3em] uppercase block mb-2">
                Message
              </label>
              <textarea
                required
                rows={6}
                value={form.message}
                onChange={(e) => field("message", e.target.value)}
                placeholder="Tell me about your vision or what you have in mind…"
                className="w-full bg-zinc-950 border border-zinc-800 text-zinc-200 px-4 py-3 text-sm placeholder:text-zinc-700 focus:outline-none focus:border-gold/60 transition-colors resize-none"
              />
            </div>

            <button
              type="submit"
              className={`w-full py-4 text-xs font-bold tracking-[0.25em] uppercase transition-all duration-300 ${
                sent
                  ? "bg-zinc-800 text-zinc-400 cursor-default"
                  : "bg-gold text-zinc-950 hover:bg-gold-light"
              }`}
              disabled={sent}
            >
              {sent ? "✓ Message Sent — Thank you!" : "Send Message"}
            </button>
          </form>

          {/* Info panel */}
          <div>
            {/* Contact details */}
            <div className="space-y-8 mb-12">
              {[
                {
                  Icon: Mail,
                  label: "Email",
                  value: "sornalakshmi.art@gmail.com",
                },
                {
                  Icon: MapPin,
                  label: "Location",
                  value: "Chennai, Tamil Nadu, India",
                },
              ].map(({ Icon, label, value }) => (
                <div key={label} className="flex gap-4">
                  <div className="w-12 h-12 border border-gold/30 flex items-center justify-center shrink-0">
                    <Icon className="text-gold" size={17} />
                  </div>
                  <div>
                    <div className="text-zinc-600 text-[10px] tracking-[0.3em] uppercase mb-1">
                      {label}
                    </div>
                    <div className="text-zinc-300 text-sm">{value}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Commission status */}
            <div className="border border-zinc-800 p-6 mb-8 hover:border-zinc-700 transition-colors">
              <h3 className="font-playfair text-lg text-zinc-100 mb-3">
                Commissions Open
              </h3>
              <p className="text-zinc-500 text-sm leading-relaxed mb-5">
                I accept commissions for custom portraits, landscapes, and
                abstract pieces. Each commission is a unique collaboration
                tailored to your vision and space.
              </p>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
                <span className="text-emerald-400 text-xs tracking-wide">
                  Currently accepting commissions
                </span>
              </div>
            </div>

            {/* Social links */}
            <div>
              <p className="text-zinc-600 text-[10px] tracking-[0.35em] uppercase mb-4">
                Follow My Journey
              </p>
              <div className="flex gap-3">
                {[
                  { Icon: AtSign, label: "Instagram" },
                  { Icon: Share2, label: "Pinterest" },
                  { Icon: Globe, label: "Website" },
                ].map(({ Icon, label }) => (
                  <a
                    key={label}
                    href="#"
                    aria-label={label}
                    className="w-10 h-10 border border-zinc-800 flex items-center justify-center text-zinc-600 hover:border-gold/60 hover:text-gold transition-all duration-300"
                  >
                    <Icon size={15} />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
