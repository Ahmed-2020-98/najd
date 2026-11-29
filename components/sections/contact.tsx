import Image from "next/image";
import { NajdLogo } from "../brand";
import { Reveal } from "../reveal";

const channels = [
  { label: "Phone", value: "+966 55 283 3338", href: "tel:+966552833338" },
  { label: "WhatsApp", value: "Chat with our team", href: "https://wa.me/966552833338" },
  { label: "Email", value: "info@najdrobotics.com", href: "mailto:info@najdrobotics.com" },
];

export function Contact() {
  return (
    <section id="contact" className="relative isolate overflow-hidden bg-ink">
      <Image src="/assets/img/l2-contact-skyline.webp" alt="" fill sizes="100vw" className="-z-20 object-cover object-bottom" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-ink via-ink/70 to-ink/20" />
      <div className="mx-auto max-w-7xl px-5 pb-48 pt-28 sm:px-8 sm:pb-64 sm:pt-36">
        <Reveal className="max-w-3xl">
          <p className="mb-4 inline-flex items-center gap-3 font-display text-xs font-semibold uppercase tracking-[0.3em] text-cyan">
            <span className="h-px w-8 bg-cyan" /> Contact Us
          </p>
          <h2 className="font-display text-4xl font-bold leading-[1.05] tracking-tight text-white sm:text-6xl">
            Have a tank, vessel or pipeline <span className="text-gradient">nobody should enter?</span>
          </h2>
          <p className="mt-6 max-w-xl text-lg text-white/75">
            Tell us about the asset and the access constraints. We&apos;ll recommend the right robot, method and schedule.
          </p>
        </Reveal>
        <div className="mt-12 grid gap-4 sm:grid-cols-3">
          {channels.map((c, i) => (
            <Reveal key={c.label} delay={i * 100}>
              <a
                href={c.href}
                {...(c.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="glass group block rounded-2xl p-6 transition hover:border-cyan/50"
              >
                <span className="text-xs font-semibold uppercase tracking-[0.25em] text-cyan">{c.label}</span>
                <span className="mt-2 flex items-center justify-between gap-3 font-display text-lg font-semibold text-white sm:text-xl">
                  {c.value}
                  <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0 transition group-hover:translate-x-1" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                </span>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-ink">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <NajdLogo />
        <p className="font-display text-sm tracking-[0.35em] text-steel">SAFER. SMARTER. PRECISE.</p>
        <p className="text-sm text-white/40">© Najd Robotics. All rights reserved.</p>
      </div>
    </footer>
  );
}
