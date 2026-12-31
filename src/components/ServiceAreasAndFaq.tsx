import { useState } from 'react';
import { ChevronDown, MapPin } from 'lucide-react';
import { FAQ_ITEMS, SERVICE_AREAS } from '../data/siteContent';

export function ServiceAreasAndFaq() {
  const [openFaqId, setOpenFaqId] = useState<string>(FAQ_ITEMS[0].id);

  return (
    <section id="service-areas" className="bg-[#F1F5F9] py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          {/* Service Areas */}
          <div className="lg:col-span-5">
            <h2
              className="font-display font-bold text-[#0F172A] text-3xl sm:text-4xl tracking-tight"
              style={{ textWrap: 'balance' }}
            >
              Service Areas
            </h2>
            <p className="mt-3 text-slate-600 text-base leading-relaxed">
              Local, background-checked teams serving major metro neighborhoods across the US and
              expanding internationally.
            </p>

            <ul className="mt-8 space-y-4">
              {SERVICE_AREAS.map((area) => (
                <li
                  key={area.city}
                  className="flex items-start gap-3 pb-4 border-b border-slate-200/90 last:border-b-0 last:pb-0"
                >
                  <MapPin
                    className="w-5 h-5 text-[#0284C7] shrink-0 mt-0.5"
                    strokeWidth={2}
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-display font-bold text-base text-[#0F172A]">{area.city}</p>
                    <p className="text-sm text-slate-600 mt-0.5">{area.neighborhoods}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* FAQ Accordion */}
          <div className="lg:col-span-7">
            <h2
              className="font-display font-bold text-[#0F172A] text-3xl sm:text-4xl tracking-tight"
              style={{ textWrap: 'balance' }}
            >
              Frequently Asked Questions
            </h2>
            <p className="mt-3 text-slate-600 text-base leading-relaxed">
              Everything you need to know before your first appointment.
            </p>

            <div className="mt-8 space-y-3">
              {FAQ_ITEMS.map((item) => {
                const isOpen = openFaqId === item.id;
                return (
                  <div
                    key={item.id}
                    className="bg-white rounded-2xl border border-slate-200 overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaqId(isOpen ? '' : item.id)}
                      aria-expanded={isOpen}
                      aria-controls={`faq-answer-${item.id}`}
                      className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left font-display font-semibold text-base text-[#0F172A] hover:bg-slate-50/70 transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#0284C7]"
                    >
                      <span>{item.question}</span>
                      <ChevronDown
                        className={`w-5 h-5 text-[#0284C7] shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : 'rotate-0'
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    {isOpen && (
                      <div
                        id={`faq-answer-${item.id}`}
                        className="px-6 pb-5 text-sm sm:text-base text-slate-600 leading-relaxed"
                      >
                        {item.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
