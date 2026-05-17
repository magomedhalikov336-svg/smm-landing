import { CONTACTS, SERVICES } from "@/lib/data";
import { Button } from "@/components/ui/Button";

export function Services() {
  const telegramLink = `https://t.me/${CONTACTS.telegramUsername}`;

  return (
    <section id="services" className="bg-slate-50 py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
            Услуги
          </h2>
          <p className="text-lg text-slate-500 max-w-xl mx-auto">
            Не веду 100 клиентов одновременно. Работаю точечно — поэтому результат есть.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {SERVICES.map((service) => (
            <div
              key={service.id}
              className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden hover:shadow-md transition-shadow duration-200"
            >
              {service.badge && (
                <div className="bg-brand-600 text-white text-sm font-semibold px-6 py-2">
                  {service.badge}
                </div>
              )}
              <div className="p-8">
                <h3 className="text-xl font-bold text-slate-900 mb-2">{service.title}</h3>
                <p className="text-brand-600 font-semibold text-lg mb-3">{service.headline}</p>
                <p className="text-slate-600 mb-6 leading-relaxed">{service.description}</p>

                <ul className="space-y-2 mb-8">
                  {service.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-2 text-slate-700">
                      <svg
                        className="w-5 h-5 text-brand-600 flex-shrink-0 mt-0.5"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2.5}
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                      {feature}
                    </li>
                  ))}
                </ul>

                <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                  <div>
                    <p className="text-sm text-slate-500">{service.result}</p>
                    <p className="font-bold text-slate-900 text-lg">{service.price}</p>
                  </div>
                  <Button href={telegramLink} variant="primary" size="md">
                    Обсудить
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
