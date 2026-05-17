import { Button } from "@/components/ui/Button";
import { CONTACTS, HERO } from "@/lib/data";

export function Hero() {
  const telegramLink = `https://t.me/${CONTACTS.telegramUsername}`;
  const whatsappLink = `https://wa.me/${CONTACTS.whatsappPhone}`;

  return (
    <section className="relative bg-white overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-brand-50 rounded-bl-[80px] hidden md:block" />
        <div className="absolute -top-20 -right-20 w-96 h-96 bg-brand-100 rounded-full opacity-40 blur-3xl" />
      </div>

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-20 md:pt-24 md:pb-32">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left column */}
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 bg-brand-50 border border-brand-100 px-4 py-2 rounded-full text-brand-600 text-sm font-medium">
              <span className="w-2 h-2 rounded-full bg-brand-600 animate-pulse" />
              {CONTACTS.tagline}
            </div>

            <h1 className="text-4xl sm:text-5xl font-bold text-slate-900 leading-tight">
              {HERO.heading}{" "}
              <span className="text-brand-600">{HERO.headingHighlight}</span>
            </h1>

            <p className="text-lg text-slate-600 leading-relaxed max-w-md">
              {HERO.subheading}
            </p>

            <div className="flex flex-col sm:flex-row gap-3">
              <Button href={telegramLink} variant="primary" size="lg">
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.562 8.248l-1.97 9.281c-.145.658-.537.818-1.084.508l-3-2.21-1.447 1.394c-.16.16-.295.295-.605.295l.213-3.053 5.56-5.023c.242-.213-.054-.333-.373-.12l-6.871 4.326-2.962-.924c-.643-.204-.657-.643.136-.953l11.57-4.461c.537-.194 1.006.131.833.94z" />
                </svg>
                Написать в Telegram
              </Button>
              <Button href="#cases" variant="outline" size="lg">
                Посмотреть примеры
              </Button>
            </div>

            {/* Stats */}
            <div className="flex gap-8 pt-2">
              {HERO.stats.map((stat) => (
                <div key={stat.label}>
                  <div className="text-2xl font-bold text-brand-600">{stat.value}</div>
                  <div className="text-sm text-slate-500">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right column — avatar */}
          <div className="flex justify-center md:justify-end">
            <div className="relative">
              <div className="w-72 h-72 md:w-96 md:h-96 rounded-3xl bg-brand-100 overflow-hidden shadow-2xl">
                {/* Placeholder avatar — замените на реальное фото */}
                <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-brand-500 to-brand-700 text-white">
                  <div className="text-8xl mb-4">👤</div>
                  <p className="text-xl font-bold">{CONTACTS.name}</p>
                  <p className="text-brand-100 text-sm mt-1">{CONTACTS.tagline}</p>
                  <p className="text-brand-200 text-xs mt-4 px-6 text-center">
                    Замените этот блок своим фото
                  </p>
                </div>
              </div>
              {/* Floating badge */}
              <div className="absolute -bottom-4 -left-4 bg-white rounded-2xl shadow-lg px-4 py-3 border border-slate-100">
                <div className="flex items-center gap-2">
                  <span className="text-2xl">⭐</span>
                  <div>
                    <div className="text-sm font-bold text-slate-900">50+ проектов</div>
                    <div className="text-xs text-slate-500">за 2+ года</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
