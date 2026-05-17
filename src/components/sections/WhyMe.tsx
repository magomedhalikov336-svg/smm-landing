import { RevealWrapper } from "@/components/ui/RevealWrapper";
import { WHY_ME_ITEMS } from "@/lib/data";

export function WhyMe() {
  return (
    <section className="bg-slate-50 py-24 overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-16 items-start">

          {/* Left — sticky heading */}
          <RevealWrapper>
            <div className="md:sticky md:top-24">
              <span className="inline-block text-xs font-bold tracking-widest text-accent-500 uppercase mb-5 bg-accent-400/10 px-4 py-2 rounded-full">
                Почему я
              </span>
              <h2 className="font-display text-4xl sm:text-5xl font-bold text-dark-800 mb-6 leading-tight">
                Я, а не{" "}
                <span className="relative inline-block heading-underline text-brand-600">агентство</span>?
              </h2>
              <p className="text-lg text-slate-500 mb-8 leading-relaxed">
                Агентство — это шаблоны, менеджеры и тексты по скрипту. Я веду ваш бизнес как своё дело: знаю каждого вашего клиента и отвечаю за результат лично.
              </p>

              {/* Pull quote */}
              <div className="relative pl-6 border-l-4 border-accent-400">
                <p className="font-display text-xl font-semibold text-dark-800 leading-relaxed italic">
                  «Я беру не более 8 проектов одновременно — чтобы каждому уделять время и приносить реальный результат.»
                </p>
              </div>
            </div>
          </RevealWrapper>

          {/* Right — feature list */}
          <div className="space-y-4">
            {WHY_ME_ITEMS.map((item, i) => (
              <RevealWrapper key={i} delay={i * 100}>
                <div className="group flex gap-5 p-6 rounded-2xl bg-white border border-slate-100 card-lift"
                  style={{ boxShadow: "0 2px 16px -4px rgba(0,0,0,0.06)" }}>
                  {/* Icon */}
                  <div className="flex-shrink-0 w-12 h-12 rounded-xl flex items-center justify-center text-2xl transition-transform duration-200 group-hover:scale-110"
                    style={{ background: "linear-gradient(135deg, #EFF6FF, #DBEAFE)" }}>
                    {item.icon}
                  </div>
                  {/* Text */}
                  <div>
                    <h3 className="font-display font-bold text-dark-800 mb-1 text-lg">{item.title}</h3>
                    <p className="text-slate-500 text-sm leading-relaxed">{item.description}</p>
                  </div>
                </div>
              </RevealWrapper>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
