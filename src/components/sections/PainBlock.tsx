import { PAIN_ITEMS } from "@/lib/data";

export function PainBlock() {
  return (
    <section className="bg-slate-50 py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
            Узнаёте себя?
          </h2>
          <p className="text-lg text-slate-500 max-w-xl mx-auto">
            Большинство владельцев бизнеса сталкиваются с одними и теми же проблемами в соцсетях.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {PAIN_ITEMS.map((item, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl p-8 border border-slate-200 shadow-sm hover:shadow-md transition-shadow duration-200"
            >
              <div className="text-4xl mb-4">{item.icon}</div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">{item.title}</h3>
              <p className="text-slate-600 leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-lg font-semibold text-brand-600">
            Если хотя бы один пункт — про вас, значит, пора что-то менять.
          </p>
        </div>
      </div>
    </section>
  );
}
