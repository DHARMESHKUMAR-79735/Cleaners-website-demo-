import { useState } from 'react';
import { Menu, Phone, Sparkles, X } from 'lucide-react';

interface NavbarProps {
  onBookNow: () => void;
}

const NAV_LINKS = [
  { href: '#services', label: 'Services' },
  { href: '#before-after', label: 'Before & After' },
  { href: '#instant-quote', label: 'Instant Quote' },
  { href: '#reviews', label: 'Reviews' },
  { href: '#service-areas', label: 'Service Areas' },
];

export function Navbar({ onBookNow }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleMobileAction = () => {
    setMobileOpen(false);
    onBookNow();
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-6">
        {/* Zone 1: Brand mark (single line, clean sparkle icon) */}
        <a
          href="#top"
          className="flex items-center gap-2 text-[#0F172A] font-display font-bold text-xl tracking-tight whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0284C7] rounded-md"
        >
          <span className="w-8 h-8 rounded-lg bg-[#0284C7]/10 text-[#0284C7] flex items-center justify-center">
            <Sparkles className="w-4 h-4" strokeWidth={2.2} aria-hidden="true" />
          </span>
          <span>SparklePure</span>
        </a>

        {/* Zone 2: Clean single-line nav links */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-7 text-sm font-medium text-slate-600"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-[#0F172A] transition-colors whitespace-nowrap shrink-0 relative py-1 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1.5px] after:w-0 after:bg-[#0284C7] hover:after:w-full after:transition-all after:duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0284C7] rounded-sm"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Phone/SMS + Book Now */}
        <div className="hidden md:flex items-center gap-4 shrink-0">
          <a
            href="tel:+15552345678"
            className="inline-flex items-center gap-2 text-sm font-medium text-[#0F172A] hover:text-[#0284C7] transition-colors whitespace-nowrap shrink-0 px-2 py-2 rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0284C7]"
            aria-label="Call or SMS SparklePure at (555) 234-5678"
          >
            <Phone className="w-4 h-4 text-[#0284C7]" strokeWidth={2} aria-hidden="true" />
            <span className="tabular-nums">(555) 234-5678</span>
          </a>
          <button
            type="button"
            onClick={onBookNow}
            className="inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-white bg-[#0284C7] hover:bg-[#0369A1] active:scale-[0.99] rounded-lg transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#0284C7]"
          >
            Book Now
          </button>
        </div>

        {/* Mobile actions */}
        <div className="flex md:hidden items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onBookNow}
            className="inline-flex items-center justify-center px-3.5 py-2 text-xs font-semibold text-white bg-[#0284C7] hover:bg-[#0369A1] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Book Now
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex items-center justify-center w-10 h-10 rounded-lg text-[#0F172A] hover:bg-slate-100 transition-colors cursor-pointer"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-menu"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Drawer */}
      {mobileOpen && (
        <nav
          id="mobile-nav-menu"
          aria-label="Mobile navigation"
          className="lg:hidden border-t border-slate-200 bg-white px-4 py-4 space-y-1 shadow-lg"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="block px-3 py-3 text-base font-medium text-[#0F172A] hover:bg-[#F1F5F9] rounded-lg transition-colors"
            >
              {link.label}
            </a>
          ))}
          <div className="pt-3 mt-3 border-t border-slate-200 flex flex-col gap-2">
            <a
              href="tel:+15552345678"
              className="flex items-center justify-center gap-2 w-full py-3 px-4 text-sm font-semibold text-[#0F172A] bg-[#F1F5F9] rounded-lg"
            >
              <Phone className="w-4 h-4 text-[#0284C7]" aria-hidden="true" />
              <span className="tabular-nums">Call or SMS (555) 234-5678</span>
            </a>
            <button
              type="button"
              onClick={handleMobileAction}
              className="w-full py-3 px-4 text-sm font-semibold text-white bg-[#0284C7] hover:bg-[#0369A1] rounded-lg transition-colors cursor-pointer"
            >
              Get Instant Quote
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
