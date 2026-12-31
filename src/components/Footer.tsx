import { Clock, Mail, Phone, Sparkles } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-[#0F172A] text-slate-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          {/* Brand */}
          <div className="md:col-span-5">
            <a
              href="#top"
              className="inline-flex items-center gap-2 text-white font-display font-bold text-xl tracking-tight"
            >
              <span className="w-8 h-8 rounded-lg bg-[#0284C7] text-white flex items-center justify-center">
                <Sparkles className="w-4 h-4" strokeWidth={2.2} aria-hidden="true" />
              </span>
              <span>SparklePure Cleaning</span>
            </a>
            <p className="mt-4 text-sm text-slate-400 leading-relaxed max-w-sm">
              Trusted residential and commercial cleaning teams committed to spotless spaces,
              eco-friendly products, and effortless online booking.
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3">
            <h3 className="font-display font-semibold text-sm text-white">Explore</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a href="#services" className="hover:text-white transition-colors">
                  Services
                </a>
              </li>
              <li>
                <a href="#before-after" className="hover:text-white transition-colors">
                  Before &amp; After
                </a>
              </li>
              <li>
                <a href="#instant-quote" className="hover:text-white transition-colors">
                  Instant Quote
                </a>
              </li>
              <li>
                <a href="#reviews" className="hover:text-white transition-colors">
                  Reviews
                </a>
              </li>
              <li>
                <a href="#service-areas" className="hover:text-white transition-colors">
                  Service Areas
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="md:col-span-4">
            <h3 className="font-display font-semibold text-sm text-white">Contact &amp; Hours</h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <a
                  href="mailto:hello@sparklepure.com"
                  className="inline-flex items-center gap-2.5 hover:text-white transition-colors"
                >
                  <Mail className="w-4 h-4 text-[#38BDF8] shrink-0" aria-hidden="true" />
                  <span>hello@sparklepure.com</span>
                </a>
              </li>
              <li>
                <a
                  href="tel:+15552345678"
                  className="inline-flex items-center gap-2.5 hover:text-white transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#38BDF8] shrink-0" aria-hidden="true" />
                  <span className="tabular-nums">Call / SMS: (555) 234-5678</span>
                </a>
              </li>
              <li className="flex items-start gap-2.5 text-slate-400">
                <Clock className="w-4 h-4 text-[#38BDF8] shrink-0 mt-0.5" aria-hidden="true" />
                <span>Mon–Sat: 7:00 AM – 8:00 PM · Sun: 9:00 AM – 5:00 PM</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>© {new Date().getFullYear()} SparklePure Cleaning. All rights reserved.</p>
          <p>Licensed, Bonded &amp; Insured Residential &amp; Commercial Cleaning</p>
        </div>
      </div>
    </footer>
  );
}
