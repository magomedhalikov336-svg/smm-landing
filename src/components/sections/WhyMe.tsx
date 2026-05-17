import { WHY_ME_ITEMS } from "@/lib/data";

export function WhyMe() {
  return (
    <section className="bg-white py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Left */}
          <div>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-6">
              Почему я, а не{" "}
              <span className="text-brand-600">агентство?</span>
            </h2>
            <p className="text-lg text-slate-600 mb-8 leading-relaxed">
              Агентство — это шаблоны, менеджеры и тексты, написанные по скрипту. Я веду ваш бизнес как своё дело: знаю каждого вашего клиента и отвечаю за результат лично.
            </p>
            <div className="bg-brand-50 border border-brand-100 rounded-2xl p-6">
              <p className="text-brand-700 font-semibold text-lg leading-relaxed">
                «Я беру не более 8 проектов одновременно — чтобы каждому уделять время и приносить реальный результат.»
              </p>
            </div>
          </div>

          {/* Right */}
          <div className="space-y-5">
            {WHY_ME_ITEMS.map((item, i) => (
              <div
                key={i}
                className="flex gap-4 p-5 rounded-xl hover:bg-brand-50 transition-colors duration-200"
              >
                <div className="flex-shrink-0 w-12 h-12 bg-brand-100 rounded-xl flex items-center justify-center text-2xl">
                  {item.icon}
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 mb-1">{item.title}</h3>
                  <p className="text-slate-600 text-sm leading-relaxed">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
