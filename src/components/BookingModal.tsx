import { useEffect, useState } from 'react';
import { Check, CheckCircle2, Copy, X } from 'lucide-react';
import { formatUSD } from '../utils/pricing';
import type { ConfirmedBooking } from './QuoteCalculator';

interface BookingModalProps {
  booking: ConfirmedBooking | null;
  onClose: () => void;
}

export function BookingModal({ booking, onClose }: BookingModalProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!booking) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [booking, onClose]);

  if (!booking) return null;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(booking.reference);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0F172A]/60 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-lg bg-white rounded-2xl border border-slate-200 shadow-2xl overflow-hidden">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close booking confirmation"
          className="absolute top-4 right-4 w-9 h-9 rounded-lg text-slate-500 hover:text-[#0F172A] hover:bg-slate-100 flex items-center justify-center transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="p-6 sm:p-8 text-center border-b border-slate-100">
          <div className="mx-auto w-14 h-14 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center">
            <CheckCircle2 className="w-8 h-8" strokeWidth={2.2} aria-hidden="true" />
          </div>
          <h3
            id="booking-modal-title"
            className="mt-4 font-display font-bold text-2xl text-[#0F172A]"
          >
            Booking Request Confirmed
          </h3>
          <p className="mt-2 text-sm text-slate-600">
            Thank you, <span className="font-semibold text-[#0F172A]">{booking.form.name}</span>.
            No payment is due today — we sent a confirmation summary to{' '}
            <span className="font-medium text-[#0F172A]">{booking.form.email}</span>.
          </p>

          {/* Reference Box */}
          <div className="mt-5 inline-flex items-center gap-3 px-4 py-2.5 rounded-xl bg-[#F1F5F9] border border-slate-200">
            <span className="text-xs font-medium text-slate-500">Reference Number</span>
            <span
              className="font-display font-bold text-lg text-[#0F172A] tabular-nums tracking-wide"
              data-testid="booking-reference"
            >
              {booking.reference}
            </span>
            <button
              type="button"
              onClick={handleCopy}
              aria-label="Copy booking reference number"
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#0284C7] hover:text-[#0369A1] cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Copy</span>
                </>
              )}
            </button>
          </div>
        </div>

        <div className="p-6 sm:px-8 space-y-3 text-sm bg-white">
          <div className="flex justify-between gap-4">
            <span className="text-slate-500">Service</span>
            <span className="font-semibold text-[#0F172A] text-right">
              {booking.isRentalTurnover
                ? 'Airbnb / Short-Term Rental'
                : booking.breakdown.service.label}{' '}
              ({booking.breakdown.frequency.label})
            </span>
          </div>
          <div className="flex justify-between gap-4">
            <span className="text-slate-500">Home Size</span>
            <span className="font-semibold text-[#0F172A]">
              {booking.breakdown.bedrooms} Bed / {booking.breakdown.bathrooms} Bath
            </span>
          </div>
          <div className="flex justify-between gap-4">
            <span className="text-slate-500">Arrival Window</span>
            <span className="font-semibold text-[#0F172A] text-right">
              {booking.form.date} · {booking.form.timeSlot}
            </span>
          </div>
          <div className="flex justify-between gap-4">
            <span className="text-slate-500">Address</span>
            <span className="font-semibold text-[#0F172A] text-right max-w-[60%]">
              {booking.form.address}
            </span>
          </div>
          <div className="pt-3 mt-3 border-t border-slate-200 flex justify-between items-baseline">
            <span className="font-display font-bold text-[#0F172A]">Estimated Total</span>
            <span className="font-display font-extrabold text-xl text-[#0284C7] tabular-nums">
              {formatUSD(booking.breakdown.total)}
            </span>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="mt-5 w-full py-3 px-4 text-sm font-semibold text-white bg-[#0F172A] hover:bg-slate-800 rounded-xl transition-colors cursor-pointer"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
}
