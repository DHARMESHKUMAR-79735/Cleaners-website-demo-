import { type PointerEvent as ReactPointerEvent, useCallback, useRef, useState } from 'react';
import { Check, MoveHorizontal, Sparkles } from 'lucide-react';
import { TRANSFORMATIONS, type TransformationItem } from '../data/siteContent';

function BeforeGrimeOverlay({ id }: { id: TransformationItem['id'] }) {
  if (id === 'kitchen') {
    return (
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        {/* Warm dulling haze */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse at 54% 58%, rgba(110, 82, 42, 0.28) 0%, transparent 45%), radial-gradient(ellipse at 18% 62%, rgba(92, 74, 48, 0.26) 0%, transparent 38%), radial-gradient(ellipse at 85% 50%, rgba(84, 68, 44, 0.22) 0%, transparent 40%)',
          }}
        />
        {/* Grease splatter & stovetop film */}
        <svg
          className="absolute inset-0 w-full h-full opacity-55 mix-blend-multiply"
          viewBox="0 0 800 450"
          preserveAspectRatio="none"
        >
          <g fill="#5C4426">
            {/* Soft cooking film over stainless hood & backsplash */}
            <ellipse cx="430" cy="208" rx="58" ry="26" opacity="0.22" />
            <circle cx="408" cy="220" r="2.6" opacity="0.38" />
            <circle cx="426" cy="212" r="2" opacity="0.35" />
            <circle cx="452" cy="224" r="3" opacity="0.38" />
            <circle cx="472" cy="214" r="2.2" opacity="0.34" />
            <circle cx="388" cy="232" r="1.8" opacity="0.32" />
            {/* Smudge haze on stainless dishwasher/sink apron & foreground counter */}
            <ellipse cx="220" cy="312" rx="48" ry="22" opacity="0.2" />
            <ellipse cx="145" cy="285" rx="36" ry="12" opacity="0.18" />
            <circle cx="112" cy="286" r="1.9" opacity="0.38" />
            <circle cx="158" cy="292" r="2.2" opacity="0.35" />
            {/* Floor dust scuffs */}
            <path d="M295 390 C320 382, 345 394, 370 385" stroke="#4D3D2A" strokeWidth="6" fill="none" opacity="0.22" strokeLinecap="round" />
            <path d="M460 405 C490 398, 520 410, 560 396" stroke="#4D3D2A" strokeWidth="8" fill="none" opacity="0.2" strokeLinecap="round" />
            {/* Fridge smudges */}
            <ellipse cx="730" cy="225" rx="34" ry="58" opacity="0.22" />
            <ellipse cx="715" cy="180" rx="18" ry="28" opacity="0.18" />
          </g>
        </svg>
      </div>
    );
  }

  if (id === 'bathroom') {
    return (
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        {/* Foggy soap-scum haze across shower glass and mirror */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(125deg, rgba(226, 232, 224, 0.42) 0%, rgba(168, 174, 160, 0.24) 36%, transparent 55%), radial-gradient(ellipse at 74% 30%, rgba(210, 216, 208, 0.36) 0%, transparent 45%)',
          }}
        />
        <svg
          className="absolute inset-0 w-full h-full opacity-60"
          viewBox="0 0 800 450"
          preserveAspectRatio="none"
        >
          {/* Hard-water rings & dried streaks on shower glass */}
          <g fill="#E5E9E2" stroke="#9AA399" strokeWidth="1" opacity="0.5">
            <circle cx="95" cy="160" r="3" />
            <circle cx="118" cy="195" r="2.2" />
            <circle cx="142" cy="172" r="2.8" />
            <circle cx="168" cy="228" r="3.4" />
            <circle cx="112" cy="248" r="2.5" />
            <circle cx="195" cy="192" r="2.4" />
            <circle cx="218" cy="260" r="3" />
            <circle cx="152" cy="295" r="3.2" />
            <circle cx="88" cy="285" r="2.6" />
            <circle cx="185" cy="322" r="2.8" />
          </g>
          {/* Mirror vertical haze streaks */}
          <g stroke="#CBD5CB" strokeWidth="14" strokeLinecap="round" opacity="0.22">
            <line x1="560" y1="68" x2="545" y2="195" />
            <line x1="635" y1="52" x2="612" y2="198" />
            <line x1="705" y1="74" x2="684" y2="188" />
          </g>
          {/* Subtle tile grout darkening near floor */}
          <rect x="0" y="340" width="800" height="110" fill="#6E7062" opacity="0.16" />
        </svg>
      </div>
    );
  }

  return (
    <div className="pointer-events-none absolute inset-0" aria-hidden="true">
      {/* Dull dust/traffic wear on rug and sofa */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at 50% 78%, rgba(105, 84, 58, 0.34) 0%, transparent 48%), radial-gradient(ellipse at 28% 72%, rgba(92, 76, 54, 0.24) 0%, transparent 35%), radial-gradient(ellipse at 50% 48%, rgba(112, 92, 68, 0.18) 0%, transparent 40%)',
        }}
      />
      <svg
        className="absolute inset-0 w-full h-full opacity-55 mix-blend-multiply"
        viewBox="0 0 800 450"
        preserveAspectRatio="none"
      >
        <g fill="#5F4A32">
          {/* Coffee/mud stains on area rug */}
          <ellipse cx="330" cy="336" rx="34" ry="14" opacity="0.34" />
          <ellipse cx="348" cy="342" rx="18" ry="8" opacity="0.28" />
          <ellipse cx="520" cy="356" rx="42" ry="16" opacity="0.3" />
          <ellipse cx="420" cy="390" rx="54" ry="18" opacity="0.26" />
          {/* Footprint traffic marks */}
          <ellipse cx="265" cy="368" rx="14" ry="6" transform="rotate(-12 265 368)" opacity="0.22" />
          <ellipse cx="295" cy="382" rx="15" ry="6" transform="rotate(-8 295 382)" opacity="0.2" />
          <ellipse cx="600" cy="345" rx="14" ry="6" transform="rotate(14 600 345)" opacity="0.2" />
          {/* Lint & pet hair tufts */}
          <path d="M365 245 q6 -4 12 2 M418 250 q7 4 14 -2 M468 242 q5 -3 11 3" stroke="#7A654D" strokeWidth="1.6" fill="none" opacity="0.5" />
          <path d="M312 318 q8 -3 14 2 M482 325 q9 3 16 -2 M392 362 q10 -4 18 3" stroke="#6E5A42" strokeWidth="1.4" fill="none" opacity="0.5" />
        </g>
      </svg>
    </div>
  );
}

export function BeforeAfterSlider() {
  const [activeId, setActiveId] = useState<TransformationItem['id']>('kitchen');
  const [position, setPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const [imgErrors, setImgErrors] = useState<Record<string, boolean>>({});
  const containerRef = useRef<HTMLDivElement | null>(null);

  const activeItem =
    TRANSFORMATIONS.find((item) => item.id === activeId) ?? TRANSFORMATIONS[0];

  const updateFromClientX = useCallback((clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.width <= 0) return;
    const raw = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.min(96, Math.max(4, raw)));
  }, []);

  const handlePointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    event.currentTarget.setPointerCapture(event.pointerId);
    setIsDragging(true);
    updateFromClientX(event.clientX);
  };

  const handlePointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    updateFromClientX(event.clientX);
  };

  const handlePointerUp = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
    setIsDragging(false);
  };

  const handleTabChange = (id: TransformationItem['id']) => {
    setActiveId(id);
    setPosition(50);
  };

  const hasError = Boolean(imgErrors[activeItem.id]);

  return (
    <section id="before-after" className="bg-[#F1F5F9] py-12 lg:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="max-w-2xl mx-auto text-center">
          <h2
            className="font-display font-bold text-[#0F172A] text-3xl sm:text-4xl tracking-tight"
            style={{ textWrap: 'balance' }}
          >
            See the SparklePure Difference
          </h2>
          <p className="mt-2.5 text-slate-600 text-base">
            Drag the slider left or right to compare before and after results across our most
            requested deep-cleaning areas.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="mt-6 flex justify-center">
          <div
            role="tablist"
            aria-label="Before and after transformation categories"
            className="inline-flex flex-wrap justify-center gap-1.5 p-1.5 bg-white border border-slate-200 rounded-xl shadow-xs"
          >
            {TRANSFORMATIONS.map((item) => {
              const selected = item.id === activeItem.id;
              return (
                <button
                  key={item.id}
                  role="tab"
                  type="button"
                  aria-selected={selected}
                  aria-controls={`panel-${item.id}`}
                  id={`tab-${item.id}`}
                  onClick={() => handleTabChange(item.id)}
                  className={`px-4 py-2 text-sm font-semibold rounded-lg transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0284C7] ${
                    selected
                      ? 'bg-[#0284C7] text-white shadow-xs'
                      : 'text-slate-600 hover:text-[#0F172A] hover:bg-[#F1F5F9]'
                  }`}
                >
                  {item.tabLabel}
                </button>
              );
            })}
          </div>
        </div>

        {/* Slider Frame + Caption */}
        <div
          id={`panel-${activeItem.id}`}
          role="tabpanel"
          aria-labelledby={`tab-${activeItem.id}`}
          className="mt-6 max-w-4xl mx-auto bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm"
        >
          <div
            ref={containerRef}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            style={{ touchAction: 'pan-y' }}
            className="relative aspect-[16/9] w-full overflow-hidden select-none cursor-ew-resize bg-slate-200"
            data-testid="before-after-stage"
            data-position={Math.round(position)}
          >
            {/* AFTER Base Layer (full spotless photo) */}
            {!hasError ? (
              <img
                src={activeItem.image}
                alt={activeItem.altAfter}
                draggable={false}
                referrerPolicy="no-referrer"
                onError={() =>
                  setImgErrors((prev) => ({ ...prev, [activeItem.id]: true }))
                }
                className="absolute inset-0 w-full h-full object-cover pointer-events-none"
              />
            ) : (
              <div className="absolute inset-0 bg-gradient-to-br from-white via-[#F1F5F9] to-[#0284C7]/15 flex items-center justify-center">
                <Sparkles className="w-12 h-12 text-[#0284C7]" aria-hidden="true" />
              </div>
            )}

            {/* BEFORE Clipped Layer (pixel-aligned grime/dull overlay) */}
            <div
              className="absolute inset-0 overflow-hidden pointer-events-none"
              style={{
                clipPath: `inset(0 ${100 - position}% 0 0)`,
              }}
            >
              {!hasError ? (
                <img
                  src={activeItem.image}
                  alt={activeItem.altBefore}
                  draggable={false}
                  referrerPolicy="no-referrer"
                  className="absolute inset-0 w-full h-full object-cover"
                  style={{ filter: activeItem.beforeFilter }}
                />
              ) : (
                <div className="absolute inset-0 bg-gradient-to-br from-stone-300 via-stone-200 to-stone-400" />
              )}
              <BeforeGrimeOverlay id={activeItem.id} />
            </div>

            {/* BEFORE / AFTER Badges */}
            <span className="pointer-events-none absolute top-4 left-4 z-10 px-3 py-1 rounded-md bg-[#0F172A]/85 text-white text-xs font-bold tracking-wider">
              BEFORE
            </span>
            <span className="pointer-events-none absolute top-4 right-4 z-10 px-3 py-1 rounded-md bg-[#0284C7]/95 text-white text-xs font-bold tracking-wider">
              AFTER
            </span>

            {/* Vertical Divider & Draggable Handle */}
            <div
              className="pointer-events-none absolute inset-y-0 z-20 w-[3px] bg-white shadow-[0_0_12px_rgba(15,23,42,0.45)]"
              style={{ left: `${position}%`, transform: 'translateX(-50%)' }}
            >
              <div
                className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white border-2 border-[#0284C7] shadow-lg flex items-center justify-center text-[#0284C7] transition-transform duration-100 ${
                  isDragging ? 'scale-110' : 'scale-100'
                }`}
              >
                <MoveHorizontal className="w-5 h-5" strokeWidth={2.2} aria-hidden="true" />
              </div>
            </div>

            {/* Keyboard & Screen Reader Accessible Range Input */}
            <input
              type="range"
              min={4}
              max={96}
              step={1}
              value={Math.round(position)}
              onChange={(e) => setPosition(Number(e.target.value))}
              aria-label={`Before and after comparison slider for ${activeItem.tabLabel}`}
              className="sr-only focus:not-sr-only focus:absolute focus:bottom-3 focus:left-1/2 focus:-translate-x-1/2 focus:z-30 focus:w-48 focus:accent-[#0284C7]"
            />
          </div>

          {/* Caption Row */}
          <div className="p-6 sm:p-7 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="max-w-xl">
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500">
                <span>{activeItem.serviceUsed}</span>
                <span aria-hidden="true">·</span>
                <span>Avg. completion {activeItem.duration}</span>
              </div>
              <h3 className="mt-1.5 font-display font-bold text-lg sm:text-xl text-[#0F172A]">
                {activeItem.title}
              </h3>
              <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                {activeItem.summary}
              </p>
            </div>

            <ul className="space-y-2 shrink-0 lg:border-l lg:border-slate-200 lg:pl-6">
              {activeItem.highlights.map((point) => (
                <li key={point} className="flex items-center gap-2.5 text-sm text-[#0F172A]">
                  <Check className="w-4 h-4 text-[#0284C7] shrink-0" strokeWidth={2.4} aria-hidden="true" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
