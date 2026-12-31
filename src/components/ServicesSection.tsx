import { useState } from 'react';
import { ArrowRight, Check, Sparkles } from 'lucide-react';
import { SERVICE_CARDS, type ServiceCardItem } from '../data/siteContent';
import { formatUSD } from '../utils/pricing';

interface ServicesSectionProps {
  onSelectService: (card: ServiceCardItem) => void;
}

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  const [imgErrors, setImgErrors] = useState<Record<string, boolean>>({});

  return (
    <section id="services" className="bg-white py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="max-w-2xl">
            <h2
              className="font-display font-bold text-[#0F172A] text-3xl sm:text-4xl tracking-tight"
              style={{ textWrap: 'balance' }}
            >
              Cleaning Services Tailored to Your Home
            </h2>
            <p className="mt-3 text-slate-600 text-base sm:text-lg">
              Clear upfront pricing with zero surprise fees. Select any package below to pre-fill
              your instant quote.
            </p>
          </div>
          <p className="text-sm text-slate-500 whitespace-nowrap shrink-0">
            All supplies &amp; equipment included
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {SERVICE_CARDS.map((card) => {
            const failed = Boolean(imgErrors[card.id]);
            return (
              <article
                key={card.id}
                className="flex flex-col bg-white rounded-2xl border border-slate-200 overflow-hidden hover:border-slate-300 transition-colors duration-200"
              >
                <div className="aspect-[4/3] w-full bg-[#F1F5F9] overflow-hidden">
                  {!failed ? (
                    <img
                      src={card.image}
                      alt={card.imageAlt}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setImgErrors((prev) => ({ ...prev, [card.id]: true }))
                      }
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-[#F1F5F9] to-[#0284C7]/10">
                      <Sparkles className="w-8 h-8 text-[#0284C7]" aria-hidden="true" />
                    </div>
                  )}
                </div>

                <div className="p-5 flex-1 flex flex-col">
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="font-display font-bold text-lg text-[#0F172A] leading-snug">
                      {card.title}
                    </h3>
                  </div>

                  <p className="mt-1 text-sm text-slate-500 tabular-nums">
                    From <span className="font-semibold text-[#0F172A]">{formatUSD(card.startingPrice)}</span>
                  </p>

                  <p className="mt-3 text-sm text-slate-600 leading-relaxed">{card.summary}</p>

                  <ul className="mt-4 space-y-2 flex-1">
                    {card.included.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-sm text-slate-700 leading-snug"
                      >
                        <Check
                          className="w-4 h-4 text-[#0284C7] shrink-0 mt-0.5"
                          strokeWidth={2.3}
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <button
                    type="button"
                    onClick={() => onSelectService(card)}
                    className="mt-6 w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 text-sm font-semibold text-[#0284C7] bg-[#0284C7]/8 hover:bg-[#0284C7] hover:text-white rounded-xl transition-colors duration-150 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#0284C7]"
                  >
                    <span>Select Service</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
