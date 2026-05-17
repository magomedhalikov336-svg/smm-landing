import { RevealWrapper } from "@/components/ui/RevealWrapper";
import { CASES } from "@/lib/data";

export function Cases() {
  return (
    <section id="cases" className="bg-white py-24 overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <RevealWrapper className="text-center mb-16">
          <span className="inline-block text-xs font-bold tracking-widest text-accent-500 uppercase mb-4 bg-accent-400/10 px-4 py-2 rounded-full">
            Кейсы
          </span>
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-dark-800 mb-5 leading-tight">
            Результаты клиентов
          </h2>
          <p className="text-lg text-slate-500 max-w-xl mx-auto">
            Реальные кейсы — с задачами, действиями и конкретными цифрами.
          </p>
        </RevealWrapper>

        <div className="space-y-8">
          {CASES.map((caseItem, i) => (
            <RevealWrapper key={i} delay={i * 80}>
              <div className="group rounded-3xl overflow-hidden border border-slate-100 card-lift"
                style={{ boxShadow: "0 4px 24px -4px rgba(0,0,0,0.08)" }}>
                <div className="grid md:grid-cols-3">

                  {/* Left: result sidebar */}
                  <div className="relative p-8 flex flex-col justify-between overflow-hidden"
                    style={{ background: "linear-gradient(135deg, #1E3A8A 0%, #2563EB 100%)" }}>
                    {/* Decorative circle */}
                    <div className="absolute -bottom-8 -right-8 w-40 h-40 rounded-full opacity-10 bg-white" />

                    <div>
                      <div className="inline-block px-3 py-1 rounded-full text-sm font-semibold mb-3"
                        style={{ background: "rgba(255,255,255,0.15)", color: "white" }}>
                        {caseItem.niche}
                      </div>
                      <p className="text-blue-200 text-sm mb-3">{caseItem.city}</p>
                      <h3 className="font-display text-xl font-bold text-white leading-snug">
                        {caseItem.resultText}
                      </h3>
                    </div>

                    {/* Before / After */}
                    <div className="space-y-3 mt-6">
                      <div className="flex items-center justify-between px-4 py-3 rounded-xl"
                        style={{ background: "rgba(0,0,0,0.2)" }}>
                        <span className="text-blue-200 text-sm">Было</span>
                        <span className="font-semibold text-white text-sm">{caseItem.resultBefore}</span>
                      </div>
                      <div className="flex items-center justify-between px-4 py-3 rounded-xl"
                        style={{ background: "rgba(255,255,255,0.15)" }}>
                        <span className="text-blue-100 text-sm">Стало</span>
                        <span className="font-display font-bold text-white">{caseItem.resultAfter}</span>
                      </div>
                      <p className="text-blue-200 text-xs text-center">за {caseItem.weeks} недель</p>
                    </div>
                  </div>

                  {/* Right: details */}
                  <div className="md:col-span-2 p-8 bg-white">
                    <div className="mb-6">
                      <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Задача</h4>
                      <p className="text-slate-700 leading-relaxed">{caseItem.task}</p>
                    </div>

                    <div className="mb-7">
                      <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">Что сделали</h4>
                      <ul className="space-y-2.5">
                        {caseItem.actions.map((action, j) => (
                          <li key={j} className="flex items-start gap-3 text-slate-700 text-sm">
                            <span className="flex-shrink-0 w-6 h-6 rounded-full bg-brand-50 text-brand-600 flex items-center justify-center text-xs font-bold mt-0.5 border border-brand-100">
                              {j + 1}
                            </span>
                            {action}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Quote */}
                    <div className="flex gap-4 p-5 rounded-2xl"
                      style={{ background: "#FAFAF9", border: "1px solid #F0F0F0" }}>
                      <div className="font-display text-4xl text-accent-400 leading-none mt-1">"</div>
                      <div>
                        <p className="font-display italic text-slate-700 leading-relaxed text-[15px]">
                          {caseItem.quote}
                        </p>
                        <p className="text-slate-400 text-sm mt-2">
                          — {caseItem.clientName}, {caseItem.niche}
                        </p>
                      </div>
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
