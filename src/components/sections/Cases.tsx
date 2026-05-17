import { CASES } from "@/lib/data";

export function Cases() {
  return (
    <section id="cases" className="bg-white py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
            Результаты клиентов
          </h2>
          <p className="text-lg text-slate-500 max-w-xl mx-auto">
            Реальные кейсы — с задачами, действиями и конкретными результатами.
          </p>
        </div>

        <div className="space-y-8">
          {CASES.map((caseItem, i) => (
            <div
              key={i}
              className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-200"
            >
              <div className="grid md:grid-cols-3">
                {/* Left: info + result */}
                <div className="bg-brand-600 text-white p-8 flex flex-col justify-between">
                  <div>
                    <div className="inline-block bg-brand-500 px-3 py-1 rounded-full text-sm font-medium mb-4">
                      {caseItem.niche}
                    </div>
                    <p className="text-brand-100 text-sm mb-2">{caseItem.city}</p>
                    <h3 className="text-xl font-bold mb-4">{caseItem.resultText}</h3>
                  </div>

                  {/* Before/After */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between bg-brand-700 rounded-lg px-4 py-2">
                      <span className="text-brand-200 text-sm">Было</span>
                      <span className="font-semibold text-sm">{caseItem.resultBefore}</span>
                    </div>
                    <div className="flex items-center justify-between bg-white/20 rounded-lg px-4 py-2">
                      <span className="text-brand-100 text-sm">Стало</span>
                      <span className="font-bold">{caseItem.resultAfter}</span>
                    </div>
                    <p className="text-brand-200 text-xs text-center pt-1">
                      за {caseItem.weeks} недель
                    </p>
                  </div>
                </div>

                {/* Right: actions + quote */}
                <div className="md:col-span-2 p-8">
                  <div className="mb-6">
                    <h4 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-2">
                      Задача
                    </h4>
                    <p className="text-slate-700">{caseItem.task}</p>
                  </div>

                  <div className="mb-6">
                    <h4 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-3">
                      Что сделали
                    </h4>
                    <ul className="space-y-2">
                      {caseItem.actions.map((action, j) => (
                        <li key={j} className="flex items-start gap-2 text-slate-700">
                          <span className="w-5 h-5 rounded-full bg-brand-100 text-brand-600 flex-shrink-0 flex items-center justify-center text-xs font-bold mt-0.5">
                            {j + 1}
                          </span>
                          {action}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <blockquote className="border-l-4 border-brand-600 pl-4 italic text-slate-600">
                    «{caseItem.quote}»
                    <footer className="text-sm text-slate-400 not-italic mt-1">
                      — {caseItem.clientName}, {caseItem.niche}
                    </footer>
                  </blockquote>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
