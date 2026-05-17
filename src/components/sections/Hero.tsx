import { Button } from "@/components/ui/Button";
import { CONTACTS, HERO } from "@/lib/data";

export function Hero() {
  const telegramLink = `https://t.me/${CONTACTS.telegramUsername}`;
  const whatsappLink = `https://wa.me/${CONTACTS.whatsappPhone}`;

  return (
    <section className="relative bg-dark-800 overflow-hidden min-h-screen flex items-center">
      {/* Decorative background elements */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Gradient orbs */}
        <div className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full opacity-20"
          style={{ background: "radial-gradient(circle, #2563EB 0%, transparent 70%)" }} />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full opacity-15"
          style={{ background: "radial-gradient(circle, #F59E0B 0%, transparent 70%)" }} />
        {/* Grid lines */}
        <div className="absolute inset-0 opacity-5"
          style={{ backgroundImage: "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)", backgroundSize: "80px 80px" }} />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32 w-full">
        <div className="grid md:grid-cols-2 gap-16 items-center">

          {/* Left column */}
          <div className="space-y-8">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 border border-white/20 bg-white/5 backdrop-blur-sm px-4 py-2 rounded-full text-white/80 text-sm font-medium">
              <span className="w-2 h-2 rounded-full bg-accent-400 animate-pulse" />
              {CONTACTS.tagline}
            </div>

            {/* Name */}
            <p className="font-display text-xl font-semibold text-white/70 -mt-2">
              {CONTACTS.name}
            </p>

            {/* Heading */}
            <div>
              <h1 className="font-display text-5xl sm:text-6xl font-bold text-white leading-tight tracking-tight">
                {HERO.heading}
              </h1>
              <div className="mt-4">
                <span className="font-display text-4xl sm:text-5xl font-bold leading-tight"
                  style={{ color: "#FBBF24" }}>
                  {HERO.headingHighlight}
                </span>
              </div>
            </div>

            <p className="text-lg text-white/65 leading-relaxed max-w-md font-light">
              {HERO.subheading}
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href={telegramLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl font-semibold text-dark-800 transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]"
                style={{ background: "linear-gradient(135deg, #FBBF24, #F59E0B)", boxShadow: "0 8px 24px rgba(245,158,11,0.35)" }}
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.562 8.248l-1.97 9.281c-.145.658-.537.818-1.084.508l-3-2.21-1.447 1.394c-.16.16-.295.295-.605.295l.213-3.053 5.56-5.023c.242-.213-.054-.333-.373-.12l-6.871 4.326-2.962-.924c-.643-.204-.657-.643.136-.953l11.57-4.461c.537-.194 1.006.131.833.94z" />
                </svg>
                Написать в Telegram
              </a>
              <a
                href="#cases"
                className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl font-semibold text-white border border-white/25 hover:border-white/50 hover:bg-white/10 transition-all duration-200"
              >
                Смотреть кейсы
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
            </div>

            {/* Stats */}
            <div className="flex gap-8 pt-4 border-t border-white/10">
              {HERO.stats.map((stat) => (
                <div key={stat.label}>
                  <div className="text-2xl font-bold font-display" style={{ color: "#FBBF24" }}>{stat.value}</div>
                  <div className="text-sm text-white/50 mt-0.5">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right column — avatar */}
          <div className="flex justify-center md:justify-end">
            <div className="relative animate-float">
              {/* Main avatar card */}
              <div className="w-72 h-72 md:w-[360px] md:h-[360px] rounded-3xl overflow-hidden shadow-2xl"
                style={{ boxShadow: "0 32px 64px -16px rgba(37,99,235,0.4)" }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/avatar.jpg"
                  alt={CONTACTS.name}
                  className="w-full h-full object-cover object-top"
                />
              </div>

              {/* Floating badge — bottom left */}
              <div className="absolute -bottom-5 -left-5 bg-white rounded-2xl shadow-xl px-4 py-3 border border-slate-100 animate-float" style={{ animationDelay: "1s" }}>
                <div className="flex items-center gap-2">
                  <span className="text-xl">⭐</span>
                  <div>
                    <div className="text-sm font-bold text-slate-900">50+ проектов</div>
                    <div className="text-xs text-slate-500">за 2+ года</div>
                  </div>
                </div>
              </div>

              {/* Floating badge — top right */}
              <div className="absolute -top-4 -right-4 bg-accent-400 rounded-2xl shadow-xl px-4 py-3 animate-float" style={{ animationDelay: "2s" }}>
                <div className="text-sm font-bold text-dark-800">3–4 нед</div>
                <div className="text-xs text-amber-800">до первых заявок</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom wave divider */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
          <path d="M0 60L1440 60L1440 20C1200 60 900 0 720 20C540 40 240 0 0 20L0 60Z" fill="white" />
        </svg>
      </div>
    </section>
  );
}
