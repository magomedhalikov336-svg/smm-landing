import { RevealWrapper } from "@/components/ui/RevealWrapper";
import { PROCESS_STEPS } from "@/lib/data";

export function HowWeWork() {
  return (
    <section className="bg-slate-50 py-24 overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <RevealWrapper className="text-center mb-16">
          <span className="inline-block text-xs font-bold tracking-widest text-accent-500 uppercase mb-4 bg-accent-400/10 px-4 py-2 rounded-full">
            Процесс
          </span>
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-dark-800 mb-5 leading-tight">
            Как мы работаем
          </h2>
          <p className="text-lg text-slate-500 max-w-xl mx-auto">
            Простой процесс без бюрократии. Вы занимаетесь бизнесом — я остальным.
          </p>
        </RevealWrapper>

        {/* Steps */}
        <div className="grid md:grid-cols-4 gap-6 relative">
          {/* Connector line on desktop */}
          <div className="hidden md:block absolute top-10 left-[12.5%] right-[12.5%] h-px bg-gradient-to-r from-transparent via-brand-200 to-transparent z-0" />

          {PROCESS_STEPS.map((step, i) => (
            <RevealWrapper key={i} delay={i * 100}>
              <div className="relative group">
                {/* Step number bubble */}
                <div className="relative z-10 mb-6 flex justify-center">
                  <div className="w-20 h-20 rounded-2xl flex flex-col items-center justify-center font-display font-bold transition-all duration-300 group-hover:scale-110"
                    style={{
                      background: i === 0
                        ? "linear-gradient(135deg, #2563EB, #1D4ED8)"
                        : "white",
                      color: i === 0 ? "white" : "#1E293B",
                      boxShadow: i === 0
                        ? "0 8px 24px rgba(37,99,235,0.4)"
                        : "0 4px 16px rgba(0,0,0,0.1)",
                      border: i === 0 ? "none" : "2px solid #E2E8F0",
                    }}>
                    <span className="text-2xl font-bold">{step.step}</span>
                  </div>
                </div>

                {/* Card */}
                <div className="bg-white rounded-2xl p-6 border border-slate-100 card-lift h-full"
                  style={{ boxShadow: "0 2px 16px -4px rgba(0,0,0,0.06)" }}>
                  <h3 className="font-display font-bold text-dark-800 mb-2 text-lg">{step.title}</h3>
                  <p className="text-slate-500 text-sm leading-relaxed mb-5">{step.description}</p>

                  {/* Roles */}
                  <div className="space-y-2.5 pt-4" style={{ borderTop: "1px solid #F1F5F9" }}>
                    <div className="flex items-start gap-2 text-xs text-slate-500">
                      <span className="font-semibold text-slate-400 flex-shrink-0 mt-0.5">Вы:</span>
                      <span>{step.yours}</span>
                    </div>
                    <div className="flex items-start gap-2 text-xs">
                      <span className="font-semibold text-brand-600 flex-shrink-0 mt-0.5">Я:</span>
                      <span className="text-brand-700">{step.mine}</span>
                    </div>
                  </div>
                </div>
              </div>
            </RevealWrapper>
          ))}
        </div>
      </div>
    </section>
  );
}
