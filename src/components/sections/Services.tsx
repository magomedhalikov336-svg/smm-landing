import { RevealWrapper } from "@/components/ui/RevealWrapper";
import { CONTACTS, SERVICES } from "@/lib/data";

export function Services() {
  const telegramLink = `https://t.me/${CONTACTS.telegramUsername}`;

  return (
    <section id="services" className="relative bg-dark-800 py-24 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 right-0 w-96 h-96 -translate-y-1/2 opacity-10 rounded-full"
          style={{ background: "radial-gradient(circle, #2563EB 0%, transparent 70%)" }} />
        <div className="absolute inset-0 opacity-[0.03]"
          style={{ backgroundImage: "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)", backgroundSize: "60px 60px" }} />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <RevealWrapper className="text-center mb-16">
          <span className="inline-block text-xs font-bold tracking-widest text-accent-400 uppercase mb-4 bg-accent-400/10 px-4 py-2 rounded-full">
            Услуги
          </span>
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-white mb-5 leading-tight">
            Работаю точечно —{" "}
            <span style={{ color: "#FBBF24" }}>поэтому результат есть</span>
          </h2>
          <p className="text-lg text-white/50 max-w-xl mx-auto">
            Не веду 100 клиентов одновременно. Только 8 проектов — и каждому отдаюсь полностью.
          </p>
        </RevealWrapper>

        {/* Service cards */}
        <div className="grid md:grid-cols-2 gap-8">
          {SERVICES.map((service, i) => (
            <RevealWrapper key={service.id} delay={i * 150}>
              <div className="group relative rounded-3xl overflow-hidden h-full"
                style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", backdropFilter: "blur(8px)" }}>

                {/* Badge */}
                {service.badge && (
                  <div className="px-6 py-3 text-sm font-bold text-dark-800"
                    style={{ background: "linear-gradient(90deg, #FBBF24, #F59E0B)" }}>
                    {service.badge}
                  </div>
                )}

                <div className="p-8">
                  <h3 className="font-display text-2xl font-bold text-white mb-2">{service.title}</h3>
                  <p className="font-semibold text-accent-400 text-lg mb-4">{service.headline}</p>
                  <p className="text-white/60 mb-7 leading-relaxed text-sm">{service.description}</p>

                  {/* Features */}
                  <ul className="space-y-3 mb-8">
                    {service.features.map((feature, j) => (
                      <li key={j} className="flex items-start gap-3 text-white/80 text-sm">
                        <span className="flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center mt-0.5"
                          style={{ background: "rgba(251,191,36,0.15)", color: "#FBBF24" }}>
                          <svg viewBox="0 0 12 12" fill="none" className="w-3 h-3">
                            <path d="M2 6l3 3 5-5" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        </span>
                        {feature}
                      </li>
                    ))}
                  </ul>

                  {/* Footer */}
                  <div className="flex items-center justify-between pt-6"
                    style={{ borderTop: "1px solid rgba(255,255,255,0.1)" }}>
                    <div>
                      <p className="text-white/40 text-xs mb-1">{service.result}</p>
                      <p className="font-display font-bold text-white text-xl">{service.price}</p>
                    </div>
                    <a
                      href={telegramLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-3 rounded-xl font-semibold text-sm text-dark-800 transition-all duration-200 hover:scale-105"
                      style={{ background: "linear-gradient(135deg, #FBBF24, #F59E0B)" }}>
                      Обсудить →
                    </a>
                  </div>
                </div>

                {/* Hover glow */}
                <div className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                  style={{ boxShadow: "inset 0 0 0 1px rgba(251,191,36,0.3)" }} />
              </div>
            </RevealWrapper>
          ))}
        </div>
      </div>

      {/* Top wave */}
      <div className="absolute top-0 left-0 right-0 rotate-180">
        <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
          <path d="M0 60L1440 60L1440 20C1200 60 900 0 720 20C540 40 240 0 0 20L0 60Z" fill="#f8fafc" />
        </svg>
      </div>

      {/* Bottom wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
          <path d="M0 60L1440 60L1440 20C1200 60 900 0 720 20C540 40 240 0 0 20L0 60Z" fill="#f8fafc" />
        </svg>
      </div>
    </section>
  );
}
