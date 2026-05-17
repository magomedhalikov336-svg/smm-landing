import { RevealWrapper } from "@/components/ui/RevealWrapper";
import { PAIN_ITEMS } from "@/lib/data";

export function PainBlock() {
  return (
    <section className="bg-white py-24 overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <RevealWrapper className="text-center mb-16">
          <span className="inline-block text-xs font-bold tracking-widest text-accent-500 uppercase mb-4 bg-accent-400/10 px-4 py-2 rounded-full">
            Узнаёте себя?
          </span>
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-dark-800 mb-5 leading-tight">
            Почему соцсети не работают
          </h2>
          <p className="text-lg text-slate-500 max-w-xl mx-auto leading-relaxed">
            Большинство владельцев бизнеса сталкиваются с одними и теми же проблемами.
          </p>
        </RevealWrapper>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-8">
          {PAIN_ITEMS.map((item, i) => (
            <RevealWrapper key={i} delay={i * 120}>
              <div className="group relative bg-white rounded-3xl p-8 border border-slate-100 card-lift overflow-hidden"
                style={{ boxShadow: "0 4px 24px -4px rgba(0,0,0,0.08)" }}>
                {/* Decorative number */}
                <div className="absolute -top-4 -right-2 font-display font-bold text-8xl text-slate-50 select-none leading-none">
                  0{i + 1}
                </div>

                {/* Icon */}
                <div className="relative z-10 w-14 h-14 rounded-2xl flex items-center justify-center text-3xl mb-6"
                  style={{ background: "linear-gradient(135deg, #FEF3C7, #FDE68A)" }}>
                  {item.icon}
                </div>

                {/* Content */}
                <h3 className="relative z-10 font-display text-xl font-bold text-dark-800 mb-3 leading-snug">
                  {item.title}
                </h3>
                <p className="relative z-10 text-slate-500 leading-relaxed text-sm">
                  {item.description}
                </p>

                {/* Accent line on hover */}
                <div className="absolute bottom-0 left-0 right-0 h-1 rounded-b-3xl transition-all duration-300 opacity-0 group-hover:opacity-100"
                  style={{ background: "linear-gradient(90deg, #F59E0B, #FBBF24)" }} />
              </div>
            </RevealWrapper>
          ))}
        </div>

        {/* Bottom callout */}
        <RevealWrapper delay={400} className="mt-14">
          <div className="text-center">
            <div className="inline-block bg-dark-800 text-white px-8 py-5 rounded-2xl"
              style={{ boxShadow: "0 12px 32px -8px rgba(15,23,42,0.4)" }}>
              <p className="font-display text-lg font-semibold">
                Если хотя бы один пункт — про вас,{" "}
                <span style={{ color: "#FBBF24" }}>значит, пора что-то менять.</span>
              </p>
            </div>
          </div>
        </RevealWrapper>
      </div>
    </section>
  );
}
