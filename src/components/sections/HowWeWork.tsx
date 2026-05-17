import { PROCESS_STEPS } from "@/lib/data";

export function HowWeWork() {
  return (
    <section className="bg-brand-50 py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
            Как мы работаем
          </h2>
          <p className="text-lg text-slate-500 max-w-xl mx-auto">
            Простой процесс без лишней бюрократии. Вы занимаетесь бизнесом, я — остальным.
          </p>
        </div>

        <div className="grid md:grid-cols-4 gap-6">
          {PROCESS_STEPS.map((step, i) => (
            <div key={i} className="relative">
              {/* Connector line */}
              {i < PROCESS_STEPS.length - 1 && (
                <div className="hidden md:block absolute top-10 left-full w-full h-0.5 bg-brand-200 z-0 -translate-x-1/2" />
              )}

              <div className="relative z-10 bg-white rounded-2xl p-6 border border-brand-100 shadow-sm h-full">
                <div className="w-12 h-12 bg-brand-600 text-white rounded-xl flex items-center justify-center font-bold text-lg mb-4">
                  {step.step}
                </div>
                <h3 className="font-bold text-slate-900 mb-2">{step.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed mb-4">{step.description}</p>

                <div className="space-y-2 pt-4 border-t border-slate-100">
                  <div className="flex items-start gap-2 text-xs text-slate-500">
                    <span className="font-semibold text-slate-400 flex-shrink-0">Вы:</span>
                    <span>{step.yours}</span>
                  </div>
                  <div className="flex items-start gap-2 text-xs text-brand-600">
                    <span className="font-semibold flex-shrink-0">Я:</span>
                    <span>{step.mine}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
