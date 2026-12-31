import { type FormEvent, useMemo, useState } from 'react';
import { Calendar, Check, Clock, Minus, Plus, ShieldCheck } from 'lucide-react';
import {
  ADDON_OPTIONS,
  BATHROOM_RATE,
  BEDROOM_RATE,
  FREQUENCY_OPTIONS,
  MAX_ROOMS,
  MIN_ROOMS,
  SERVICE_OPTIONS,
  TIME_SLOTS,
  calculateQuote,
  formatUSD,
  generateBookingReference,
  getTomorrowIsoDate,
  validateBookingForm,
  type AddOnId,
  type BookingFormData,
  type BookingFormErrors,
  type FrequencyId,
  type QuoteBreakdown,
  type ServiceId,
} from '../utils/pricing';

export interface ConfirmedBooking {
  reference: string;
  breakdown: QuoteBreakdown;
  form: BookingFormData;
  isRentalTurnover: boolean;
  createdAt: string;
}

interface QuoteCalculatorProps {
  selectedServiceId: ServiceId;
  onServiceChange: (id: ServiceId) => void;
  isRentalNote: boolean;
  onClearRentalNote: () => void;
  onBookingConfirmed: (booking: ConfirmedBooking) => void;
}

export function QuoteCalculator({
  selectedServiceId,
  onServiceChange,
  isRentalNote,
  onClearRentalNote,
  onBookingConfirmed,
}: QuoteCalculatorProps) {
  const [bedrooms, setBedrooms] = useState(2);
  const [bathrooms, setBathrooms] = useState(2);
  const [frequencyId, setFrequencyId] = useState<FrequencyId>('bi_weekly');
  const [addOns, setAddOns] = useState<AddOnId[]>([]);
  const [form, setForm] = useState<BookingFormData>({
    date: getTomorrowIsoDate(),
    timeSlot: TIME_SLOTS[1],
    name: '',
    email: '',
    phone: '',
    address: '',
  });
  const [errors, setErrors] = useState<BookingFormErrors>({});

  const breakdown = useMemo(
    () =>
      calculateQuote({
        serviceId: selectedServiceId,
        bedrooms,
        bathrooms,
        frequencyId,
        addOns,
      }),
    [selectedServiceId, bedrooms, bathrooms, frequencyId, addOns]
  );

  const toggleAddOn = (id: AddOnId) => {
    setAddOns((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const updateField = (field: keyof BookingFormData, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validateBookingForm(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      const firstErrorField = Object.keys(validationErrors)[0];
      const target = document.getElementById(`booking-${firstErrorField}`);
      if (target) {
        target.focus();
      }
      return;
    }

    setErrors({});
    const booking: ConfirmedBooking = {
      reference: generateBookingReference(),
      breakdown,
      form: {
        date: form.date.trim(),
        timeSlot: form.timeSlot.trim(),
        name: form.name.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        address: form.address.trim(),
      },
      isRentalTurnover: isRentalNote,
      createdAt: new Date().toISOString(),
    };
    onBookingConfirmed(booking);
  };

  const minDate = getTomorrowIsoDate();

  return (
    <section id="instant-quote" className="bg-[#F1F5F9] py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2
            className="font-display font-bold text-[#0F172A] text-3xl sm:text-4xl tracking-tight"
            style={{ textWrap: 'balance' }}
          >
            Instant Quote &amp; Online Booking
          </h2>
          <p className="mt-3 text-slate-600 text-base sm:text-lg">
            Customize your clean below to see your real-time estimate in USD. Reserve your spot
            today with zero upfront payment.
          </p>
        </div>

        <form onSubmit={handleSubmit} noValidate className="mt-10 grid lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Calculator Steps + Booking Form */}
          <div className="lg:col-span-7 xl:col-span-8 space-y-6">
            {/* Step 1: Service Type */}
            <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-7">
              <div className="flex items-baseline justify-between gap-2">
                <h3 className="font-display font-bold text-lg text-[#0F172A]">
                  1. Select Service Type
                </h3>
                <span className="text-xs font-medium text-slate-500">Base price</span>
              </div>

              {isRentalNote && (
                <div className="mt-3 flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl bg-[#0284C7]/8 border border-[#0284C7]/20 text-sm text-[#0F172A]">
                  <span>
                    Airbnb / Short-Term Rental Turnover selected — using Standard base pricing.
                  </span>
                  <button
                    type="button"
                    onClick={onClearRentalNote}
                    className="text-xs font-semibold text-[#0284C7] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Dismiss
                  </button>
                </div>
              )}

              <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-3.5" role="radiogroup" aria-label="Service type">
                {SERVICE_OPTIONS.map((option) => {
                  const selected = option.id === selectedServiceId;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      role="radio"
                      aria-checked={selected}
                      onClick={() => {
                        onServiceChange(option.id);
                        if (option.id !== 'standard' && isRentalNote) {
                          onClearRentalNote();
                        }
                      }}
                      className={`text-left p-4 rounded-xl border transition-all duration-150 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0284C7] ${
                        selected
                          ? 'border-[#0284C7] bg-[#0284C7]/[0.06] ring-1 ring-[#0284C7]'
                          : 'border-slate-200 bg-white hover:border-slate-300'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <span className="font-display font-bold text-sm sm:text-base text-[#0F172A]">
                          {option.shortLabel}
                        </span>
                        <span
                          className={`w-5 h-5 rounded-full flex items-center justify-center border shrink-0 ${
                            selected
                              ? 'bg-[#0284C7] border-[#0284C7] text-white'
                              : 'border-slate-300 bg-white'
                          }`}
                          aria-hidden="true"
                        >
                          {selected && <Check className="w-3 h-3" strokeWidth={3} />}
                        </span>
                      </div>
                      <p className="mt-1.5 font-display font-bold text-xl text-[#0F172A] tabular-nums">
                        {formatUSD(option.basePrice)}
                      </p>
                      <p className="mt-1 text-xs text-slate-500">Est. {option.estimatedHours}</p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Bedrooms & Bathrooms */}
            <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-7">
              <h3 className="font-display font-bold text-lg text-[#0F172A]">
                2. Home Size
              </h3>
              <p className="mt-1 text-sm text-slate-500">
                Each bedroom adds {formatUSD(BEDROOM_RATE)} and each bathroom adds{' '}
                {formatUSD(BATHROOM_RATE)}.
              </p>

              <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Bedrooms Counter */}
                <div className="flex items-center justify-between gap-4 p-4 rounded-xl bg-[#F1F5F9]/75 border border-slate-200/80">
                  <div>
                    <p className="font-semibold text-[#0F172A]">Bedrooms</p>
                    <p className="text-xs text-slate-500 tabular-nums">
                      +{formatUSD(BEDROOM_RATE)} each
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setBedrooms((c) => Math.max(MIN_ROOMS, c - 1))}
                      disabled={bedrooms <= MIN_ROOMS}
                      aria-label="Decrease bedrooms"
                      className="w-10 h-10 rounded-lg border border-slate-300 bg-white text-[#0F172A] hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <Minus className="w-4 h-4" aria-hidden="true" />
                    </button>
                    <span
                      className="w-6 text-center font-display font-bold text-lg text-[#0F172A] tabular-nums"
                      data-testid="bedrooms-count"
                    >
                      {bedrooms}
                    </span>
                    <button
                      type="button"
                      onClick={() => setBedrooms((c) => Math.min(MAX_ROOMS, c + 1))}
                      disabled={bedrooms >= MAX_ROOMS}
                      aria-label="Increase bedrooms"
                      className="w-10 h-10 rounded-lg border border-slate-300 bg-white text-[#0F172A] hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <Plus className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>

                {/* Bathrooms Counter */}
                <div className="flex items-center justify-between gap-4 p-4 rounded-xl bg-[#F1F5F9]/75 border border-slate-200/80">
                  <div>
                    <p className="font-semibold text-[#0F172A]">Bathrooms</p>
                    <p className="text-xs text-slate-500 tabular-nums">
                      +{formatUSD(BATHROOM_RATE)} each
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setBathrooms((c) => Math.max(MIN_ROOMS, c - 1))}
                      disabled={bathrooms <= MIN_ROOMS}
                      aria-label="Decrease bathrooms"
                      className="w-10 h-10 rounded-lg border border-slate-300 bg-white text-[#0F172A] hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <Minus className="w-4 h-4" aria-hidden="true" />
                    </button>
                    <span
                      className="w-6 text-center font-display font-bold text-lg text-[#0F172A] tabular-nums"
                      data-testid="bathrooms-count"
                    >
                      {bathrooms}
                    </span>
                    <button
                      type="button"
                      onClick={() => setBathrooms((c) => Math.min(MAX_ROOMS, c + 1))}
                      disabled={bathrooms >= MAX_ROOMS}
                      aria-label="Increase bathrooms"
                      className="w-10 h-10 rounded-lg border border-slate-300 bg-white text-[#0F172A] hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <Plus className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Step 3: Cleaning Frequency */}
            <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-7">
              <h3 className="font-display font-bold text-lg text-[#0F172A]">
                3. Cleaning Frequency
              </h3>
              <p className="mt-1 text-sm text-slate-500">
                Save automatically on recurring schedules. Pause or skip anytime.
              </p>

              <div
                className="mt-5 grid grid-cols-2 lg:grid-cols-4 gap-3"
                role="radiogroup"
                aria-label="Cleaning frequency"
              >
                {FREQUENCY_OPTIONS.map((freq) => {
                  const selected = freq.id === frequencyId;
                  const pct = Math.round(freq.discountRate * 100);
                  return (
                    <button
                      key={freq.id}
                      type="button"
                      role="radio"
                      aria-checked={selected}
                      onClick={() => setFrequencyId(freq.id)}
                      className={`relative flex flex-col items-center justify-center text-center px-3 py-4 rounded-xl border transition-all duration-150 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0284C7] ${
                        selected
                          ? 'border-[#0284C7] bg-[#0284C7] text-white shadow-sm'
                          : 'border-slate-200 bg-white text-[#0F172A] hover:border-slate-300 hover:bg-[#F1F5F9]/60'
                      }`}
                    >
                      {freq.badge && (
                        <span
                          className={`absolute -top-2.5 left-1/2 -translate-x-1/2 px-2.5 py-0.5 rounded-full text-[11px] font-bold whitespace-nowrap shadow-xs ${
                            selected
                              ? 'bg-[#0F172A] text-white'
                              : 'bg-[#0284C7] text-white'
                          }`}
                        >
                          {freq.badge}
                        </span>
                      )}
                      <span className="font-display font-bold text-sm sm:text-base whitespace-nowrap">
                        {freq.label}
                      </span>
                      <span
                        className={`mt-1 text-xs font-medium tabular-nums ${
                          selected ? 'text-sky-100' : pct > 0 ? 'text-emerald-700' : 'text-slate-500'
                        }`}
                      >
                        {pct > 0 ? `Save ${pct}%` : '0% off'}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 4: Add-on Services */}
            <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-7">
              <h3 className="font-display font-bold text-lg text-[#0F172A]">
                4. Optional Add-On Services
              </h3>
              <p className="mt-1 text-sm text-slate-500">
                Include extra deep-clean focus areas to customize your visit.
              </p>

              <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {ADDON_OPTIONS.map((addon) => {
                  const checked = addOns.includes(addon.id);
                  return (
                    <label
                      key={addon.id}
                      className={`flex items-start gap-3 p-4 rounded-xl border transition-all duration-150 cursor-pointer ${
                        checked
                          ? 'border-[#0284C7] bg-[#0284C7]/[0.06]'
                          : 'border-slate-200 bg-white hover:border-slate-300'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggleAddOn(addon.id)}
                        className="mt-1 w-4 h-4 rounded border-slate-300 accent-[#0284C7] cursor-pointer shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-baseline justify-between gap-2">
                          <span className="font-semibold text-sm text-[#0F172A]">
                            {addon.label}
                          </span>
                          <span className="font-display font-bold text-sm text-[#0284C7] tabular-nums shrink-0">
                            +{formatUSD(addon.price)}
                          </span>
                        </div>
                        <p className="mt-1 text-xs text-slate-500 leading-relaxed">
                          {addon.description}
                        </p>
                      </div>
                    </label>
                  );
                })}
              </div>
            </div>

            {/* Step 5: Contact & Scheduling Details */}
            <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-7">
              <h3 className="font-display font-bold text-lg text-[#0F172A]">
                5. Schedule &amp; Contact Details
              </h3>
              <p className="mt-1 text-sm text-slate-500">
                No payment is collected now. You only pay after your cleaning is complete.
              </p>

              <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="booking-date"
                    className="block text-sm font-medium text-[#0F172A] mb-1.5"
                  >
                    Preferred Date
                  </label>
                  <div className="relative">
                    <Calendar
                      className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                      aria-hidden="true"
                    />
                    <input
                      id="booking-date"
                      type="date"
                      min={minDate}
                      value={form.date}
                      onChange={(e) => updateField('date', e.target.value)}
                      className={`w-full h-11 pl-10 pr-3 text-sm text-[#0F172A] bg-white border rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0284C7]/20 ${
                        errors.date
                          ? 'border-red-400 focus:border-red-500'
                          : 'border-slate-300 focus:border-[#0284C7]'
                      }`}
                    />
                  </div>
                  {errors.date && (
                    <p className="mt-1 text-xs font-medium text-red-600">{errors.date}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="booking-timeSlot"
                    className="block text-sm font-medium text-[#0F172A] mb-1.5"
                  >
                    Time Slot
                  </label>
                  <div className="relative">
                    <Clock
                      className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                      aria-hidden="true"
                    />
                    <select
                      id="booking-timeSlot"
                      value={form.timeSlot}
                      onChange={(e) => updateField('timeSlot', e.target.value)}
                      className={`w-full h-11 pl-10 pr-3 text-sm text-[#0F172A] bg-white border rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0284C7]/20 ${
                        errors.timeSlot
                          ? 'border-red-400 focus:border-red-500'
                          : 'border-slate-300 focus:border-[#0284C7]'
                      }`}
                    >
                      {TIME_SLOTS.map((slot) => (
                        <option key={slot} value={slot}>
                          {slot}
                        </option>
                      ))}
                    </select>
                  </div>
                  {errors.timeSlot && (
                    <p className="mt-1 text-xs font-medium text-red-600">{errors.timeSlot}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="booking-name"
                    className="block text-sm font-medium text-[#0F172A] mb-1.5"
                  >
                    Full Name
                  </label>
                  <input
                    id="booking-name"
                    type="text"
                    autoComplete="name"
                    value={form.name}
                    onChange={(e) => updateField('name', e.target.value)}
                    placeholder="Jordan Taylor"
                    className={`w-full h-11 px-3.5 text-sm text-[#0F172A] placeholder:text-slate-400 bg-white border rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0284C7]/20 ${
                      errors.name
                        ? 'border-red-400 focus:border-red-500'
                        : 'border-slate-300 focus:border-[#0284C7]'
                    }`}
                  />
                  {errors.name && (
                    <p className="mt-1 text-xs font-medium text-red-600">{errors.name}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="booking-email"
                    className="block text-sm font-medium text-[#0F172A] mb-1.5"
                  >
                    Email Address
                  </label>
                  <input
                    id="booking-email"
                    type="email"
                    autoComplete="email"
                    value={form.email}
                    onChange={(e) => updateField('email', e.target.value)}
                    placeholder="jordan@example.com"
                    className={`w-full h-11 px-3.5 text-sm text-[#0F172A] placeholder:text-slate-400 bg-white border rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0284C7]/20 ${
                      errors.email
                        ? 'border-red-400 focus:border-red-500'
                        : 'border-slate-300 focus:border-[#0284C7]'
                    }`}
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs font-medium text-red-600">{errors.email}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="booking-phone"
                    className="block text-sm font-medium text-[#0F172A] mb-1.5"
                  >
                    Phone (SMS Updates)
                  </label>
                  <input
                    id="booking-phone"
                    type="tel"
                    autoComplete="tel"
                    value={form.phone}
                    onChange={(e) => updateField('phone', e.target.value)}
                    placeholder="(555) 234-5678"
                    className={`w-full h-11 px-3.5 text-sm text-[#0F172A] placeholder:text-slate-400 bg-white border rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0284C7]/20 ${
                      errors.phone
                        ? 'border-red-400 focus:border-red-500'
                        : 'border-slate-300 focus:border-[#0284C7]'
                    }`}
                  />
                  {errors.phone && (
                    <p className="mt-1 text-xs font-medium text-red-600">{errors.phone}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="booking-address"
                    className="block text-sm font-medium text-[#0F172A] mb-1.5"
                  >
                    Service Address
                  </label>
                  <input
                    id="booking-address"
                    type="text"
                    autoComplete="street-address"
                    value={form.address}
                    onChange={(e) => updateField('address', e.target.value)}
                    placeholder="420 Oak Ave, Apt 4B, Austin, TX 78701"
                    className={`w-full h-11 px-3.5 text-sm text-[#0F172A] placeholder:text-slate-400 bg-white border rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0284C7]/20 ${
                      errors.address
                        ? 'border-red-400 focus:border-red-500'
                        : 'border-slate-300 focus:border-[#0284C7]'
                    }`}
                  />
                  {errors.address && (
                    <p className="mt-1 text-xs font-medium text-red-600">{errors.address}</p>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Live Sticky Summary Box */}
          <aside className="lg:col-span-5 xl:col-span-4 lg:sticky lg:top-24">
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
              <div className="bg-[#0F172A] px-6 py-5 text-white">
                <h3 className="font-display font-bold text-lg">Your Instant Quote</h3>
                <p className="text-sm text-slate-300 mt-0.5">
                  {breakdown.service.label} · {breakdown.frequency.label}
                </p>
              </div>

              <div className="p-6 space-y-4">
                {/* Itemized Breakdown */}
                <dl className="space-y-2.5 text-sm">
                  <div className="flex items-center justify-between gap-2">
                    <dt className="text-slate-600">{breakdown.service.label} (base)</dt>
                    <dd className="font-semibold text-[#0F172A] tabular-nums">
                      {formatUSD(breakdown.service.basePrice)}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <dt className="text-slate-600">
                      {breakdown.bedrooms}{' '}
                      {breakdown.bedrooms === 1 ? 'Bedroom' : 'Bedrooms'} ({formatUSD(BEDROOM_RATE)} ea.)
                    </dt>
                    <dd className="font-semibold text-[#0F172A] tabular-nums">
                      {formatUSD(breakdown.bedroomsTotal)}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <dt className="text-slate-600">
                      {breakdown.bathrooms}{' '}
                      {breakdown.bathrooms === 1 ? 'Bathroom' : 'Bathrooms'} ({formatUSD(BATHROOM_RATE)} ea.)
                    </dt>
                    <dd className="font-semibold text-[#0F172A] tabular-nums">
                      {formatUSD(breakdown.bathroomsTotal)}
                    </dd>
                  </div>

                  {breakdown.addOnItems.map((item) => (
                    <div key={item.id} className="flex items-center justify-between gap-2">
                      <dt className="text-slate-600">{item.label}</dt>
                      <dd className="font-semibold text-[#0F172A] tabular-nums">
                        +{formatUSD(item.price)}
                      </dd>
                    </div>
                  ))}
                </dl>

                {/* Subtotal & Discount */}
                <div className="pt-4 border-t border-slate-200 space-y-2 text-sm">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-slate-600">Subtotal</span>
                    <span
                      className="font-semibold text-[#0F172A] tabular-nums"
                      data-testid="quote-subtotal"
                    >
                      {formatUSD(breakdown.subtotal)}
                    </span>
                  </div>

                  {breakdown.discountAmount > 0 && (
                    <div className="flex items-center justify-between gap-2 text-emerald-700 font-medium">
                      <span>
                        {breakdown.frequency.label} Discount (
                        {Math.round(breakdown.frequency.discountRate * 100)}% off)
                      </span>
                      <span className="tabular-nums" data-testid="quote-discount">
                        −{formatUSD(breakdown.discountAmount)}
                      </span>
                    </div>
                  )}
                </div>

                {/* Final Estimated Total */}
                <div className="pt-4 border-t border-slate-200 flex items-baseline justify-between gap-3">
                  <div>
                    <p className="font-display font-bold text-base text-[#0F172A]">
                      Estimated Total
                    </p>
                    <p className="text-xs text-slate-500">All supplies included · USD</p>
                  </div>
                  <p
                    className="font-display font-extrabold text-3xl text-[#0284C7] tabular-nums"
                    data-testid="quote-total"
                  >
                    {formatUSD(breakdown.total)}
                  </p>
                </div>

                {/* Confirm Button */}
                <button
                  type="submit"
                  className="w-full mt-2 py-3.5 px-3 text-[13px] xl:text-sm font-semibold text-white bg-[#0284C7] hover:bg-[#0369A1] active:scale-[0.99] rounded-xl transition-all duration-150 shadow-sm cursor-pointer sm:whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#0284C7]"
                >
                  Confirm Booking (No Payment Due Today)
                </button>

                <div className="flex items-start gap-2 pt-1 text-xs text-slate-500 leading-relaxed">
                  <ShieldCheck className="w-4 h-4 text-[#0284C7] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>
                    Free cancellation or rescheduling up to 24 hours before your visit.
                  </span>
                </div>
              </div>
            </div>
          </aside>
        </form>
      </div>
    </section>
  );
}
