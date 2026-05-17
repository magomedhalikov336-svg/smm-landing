import { RevealWrapper } from "@/components/ui/RevealWrapper";
import { TESTIMONIALS } from "@/lib/data";

export function Testimonials() {
  return (
    <section className="bg-slate-50 py-24 overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <RevealWrapper className="text-center mb-16">
          <span className="inline-block text-xs font-bold tracking-widest text-accent-500 uppercase mb-4 bg-accent-400/10 px-4 py-2 rounded-full">
            Отзывы
          </span>
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-dark-800 mb-5 leading-tight">
            Что говорят клиенты
          </h2>
          <p className="text-lg text-slate-500">
            Не общие слова «всё понравилось» — конкретные истории.
          </p>
        </RevealWrapper>

        <div className="grid md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t, i) => (
            <RevealWrapper key={i} delay={i * 120}>
              <div className="group bg-white rounded-3xl p-7 flex flex-col card-lift h-full"
                style={{ boxShadow: "0 2px 20px -4px rgba(0,0,0,0.08)", border: "1px solid rgba(0,0,0,0.04)" }}>

                {/* Stars */}
                <div className="flex gap-1 mb-5">
                  {[...Array(5)].map((_, j) => (
                    <svg key={j} className="w-4 h-4 text-accent-400" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>

                {/* Quote mark */}
                <div className="font-display text-5xl text-accent-300 leading-none mb-2 -mt-2">"</div>

                <p className="text-slate-600 leading-relaxed flex-grow text-[15px] mb-6">
                  {t.text}
                </p>

                {/* Author */}
                <div className="flex items-center gap-3 pt-5"
                  style={{ borderTop: "1px solid #F1F5F9" }}>
                  <div className="w-11 h-11 rounded-full flex items-center justify-center font-bold text-sm flex-shrink-0 text-white"
                    style={{ background: "linear-gradient(135deg, #2563EB, #1D4ED8)" }}>
                    {t.initials}
                  </div>
                  <div>
                    <p className="font-semibold text-dark-800 text-sm">{t.name}</p>
                    <p className="text-slate-400 text-xs">{t.business} · {t.city}</p>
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
