import { type FormEvent, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  Award,
  CheckCircle2,
  Leaf,
  MapPin,
  ShieldCheck,
  Sparkles,
  UserCheck,
} from 'lucide-react';
import { BRAND_IMAGES } from '../data/siteContent';
import { validateZipCode } from '../utils/pricing';

interface HeroSectionProps {
  onGetQuote: () => void;
  onSeeWork: () => void;
}

const TRUST_BADGES = [
  { icon: ShieldCheck, label: 'Licensed, Bonded & Insured' },
  { icon: UserCheck, label: 'Background-Checked Staff' },
  { icon: Award, label: '100% Satisfaction Guarantee' },
  { icon: Leaf, label: 'Eco-Friendly Supplies' },
];

export function HeroSection({ onGetQuote, onSeeWork }: HeroSectionProps) {
  const [zipInput, setZipInput] = useState('');
  const [zipResult, setZipResult] = useState<{
    valid: boolean;
    message: string;
    zip?: string;
  } | null>(null);
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  const handleZipSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const checked = validateZipCode(zipInput);
    setZipResult({
      valid: checked.valid,
      message: checked.message,
      zip: checked.valid ? checked.cleaned : undefined,
    });
  };

  return (
    <section id="top" className="bg-white pt-10 pb-12 lg:pt-14 lg:pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Content Column */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <h1
              className="font-display font-bold text-[#0F172A] tracking-tight leading-[1.08]"
              style={{
                fontSize: 'clamp(2.35rem, 4.2vw, 3.6rem)',
                textWrap: 'balance',
              }}
            >
              A Spotless Home Without Lifting a Finger.
            </h1>

            <p className="mt-5 text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
              Trusted, background-checked home cleaning services. Get an instant quote and book
              online in 60 seconds.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={onGetQuote}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm sm:text-base font-semibold text-white bg-[#0284C7] hover:bg-[#0369A1] active:scale-[0.99] rounded-xl transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#0284C7]"
              >
                <span>Get Instant Quote</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={onSeeWork}
                className="inline-flex items-center justify-center px-6 py-3.5 text-sm sm:text-base font-semibold text-[#0F172A] bg-white hover:bg-[#F1F5F9] border border-slate-300 rounded-xl transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#0284C7]"
              >
                See Our Work
              </button>
            </div>

            {/* Quick Zip Code Checker inside Hero */}
            <div className="mt-8 max-w-lg">
              <form
                onSubmit={handleZipSubmit}
                noValidate
                className="flex flex-col sm:flex-row gap-2 p-2 bg-[#F1F5F9] border border-slate-200/90 rounded-2xl"
              >
                <div className="relative flex-1 min-w-0">
                  <label htmlFor="hero-zip-input" className="sr-only">
                    Enter your Zip Code
                  </label>
                  <MapPin
                    className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                    aria-hidden="true"
                  />
                  <input
                    id="hero-zip-input"
                    type="text"
                    inputMode="numeric"
                    maxLength={10}
                    value={zipInput}
                    onChange={(e) => {
                      setZipInput(e.target.value);
                      if (zipResult) setZipResult(null);
                    }}
                    placeholder="Enter your Zip Code"
                    className="w-full h-11 pl-10 pr-3 text-sm text-[#0F172A] placeholder:text-slate-400 bg-white border border-slate-200 rounded-xl focus:outline-none focus:border-[#0284C7] focus:ring-2 focus:ring-[#0284C7]/20"
                  />
                </div>
                <button
                  type="submit"
                  className="h-11 px-5 text-sm font-semibold text-white bg-[#0F172A] hover:bg-slate-800 rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#0F172A]"
                >
                  Check Availability
                </button>
              </form>

              {zipResult && (
                <div
                  role="status"
                  aria-live="polite"
                  className={`mt-2.5 flex items-center gap-2 text-sm font-medium px-3.5 py-2.5 rounded-xl border ${
                    zipResult.valid
                      ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                      : 'bg-amber-50 text-amber-800 border-amber-200'
                  }`}
                >
                  {zipResult.valid ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" aria-hidden="true" />
                  ) : (
                    <AlertCircle className="w-4 h-4 text-amber-600 shrink-0" aria-hidden="true" />
                  )}
                  <span>
                    {zipResult.message}
                    {zipResult.zip ? ` (ZIP ${zipResult.zip})` : ''}
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Right Media Column */}
          <div className="lg:col-span-6 flex">
            <div className="relative w-full min-h-[280px] sm:min-h-[360px] lg:min-h-[440px] rounded-2xl overflow-hidden bg-[#F1F5F9] border border-slate-200/70">
              {!heroImgFailed ? (
                <img
                  src={BRAND_IMAGES.hero}
                  alt="Sunlit modern American living room sparkling clean after a SparklePure visit"
                  referrerPolicy="no-referrer"
                  onError={() => setHeroImgFailed(true)}
                  className="w-full h-full object-cover object-center"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#F1F5F9] via-white to-[#0284C7]/10 p-8 text-center">
                  <Sparkles className="w-10 h-10 text-[#0284C7] mb-3" aria-hidden="true" />
                  <p className="font-display font-semibold text-[#0F172A]">
                    SparklePure Residential &amp; Commercial Cleaning
                  </p>
                </div>
              )}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0F172A]/65 via-[#0F172A]/20 to-transparent p-5 sm:p-6">
                <p className="text-sm font-medium text-white">
                  4.9/5 rated across 500+ recurring home &amp; office clients
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width Trust Badges Row below Hero Split */}
        <div className="mt-10 pt-8 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {TRUST_BADGES.map(({ icon: Icon, label }) => (
            <div key={label} className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#F1F5F9] text-[#0284C7] flex items-center justify-center shrink-0">
                <Icon className="w-5 h-5" strokeWidth={1.9} aria-hidden="true" />
              </div>
              <span className="text-sm font-semibold text-[#0F172A] leading-snug">{label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
