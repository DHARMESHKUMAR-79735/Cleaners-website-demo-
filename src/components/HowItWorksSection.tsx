import { HOW_IT_WORKS_STEPS } from '../data/siteContent';

export function HowItWorksSection() {
  return (
    <section className="bg-white py-16 lg:py-24 border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center">
          <h2
            className="font-display font-bold text-[#0F172A] text-3xl sm:text-4xl tracking-tight"
            style={{ textWrap: 'balance' }}
          >
            How It Works
          </h2>
          <p className="mt-3 text-slate-600 text-base sm:text-lg">
            Three straightforward steps from messy to spotless.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
          {HOW_IT_WORKS_STEPS.map((step) => (
            <div
              key={step.number}
              className="relative p-7 rounded-2xl bg-[#F1F5F9]/75 border border-slate-200/80"
            >
              <span className="font-display font-extrabold text-4xl text-[#0284C7]/25 tabular-nums">
                {step.number}
              </span>
              <h3 className="mt-3 font-display font-bold text-xl text-[#0F172A] leading-snug">
                {step.title}
              </h3>
              <p className="mt-2.5 text-sm sm:text-base text-slate-600 leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
