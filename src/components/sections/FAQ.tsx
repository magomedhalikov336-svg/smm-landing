import { FAQ_ITEMS } from "@/lib/data";
import { FAQItem } from "@/components/ui/FAQItem";

export function FAQ() {
  return (
    <section className="bg-slate-50 py-20">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
            Частые вопросы
          </h2>
          <p className="text-lg text-slate-500">
            Собрал ответы на то, что спрашивают чаще всего.
          </p>
        </div>

        <div className="space-y-3">
          {FAQ_ITEMS.map((item, i) => (
            <FAQItem key={i} question={item.question} answer={item.answer} />
          ))}
        </div>
      </div>
    </section>
  );
}
