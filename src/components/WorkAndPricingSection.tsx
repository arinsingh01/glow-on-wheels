import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight, Check, Instagram, Sparkles } from 'lucide-react';
import {
  PRICING_TIERS,
  STUDIO_CONTACT,
  STUDIO_WORK,
  type PricingTier,
} from '../data/studioData';
import { CrosshairMark } from './StudioIcons';
import { SNAPPY_SPRING, StudioReveal } from './MotionPrimitives';

const WORK_FILTERS = ['All', 'Ceramic', 'Foam Wash', 'Restoration', 'PPF'] as const;

interface WorkAndPricingSectionProps {
  onSelectTier: (tier: PricingTier, vehicleType: 'sedan' | 'suv') => void;
}

export function WorkAndPricingSection({ onSelectTier }: WorkAndPricingSectionProps) {
  const [workFilter, setWorkFilter] = useState<(typeof WORK_FILTERS)[number]>('All');
  const [vehicleSize, setVehicleSize] = useState<'sedan' | 'suv'>('sedan');
  const shouldReduceMotion = useReducedMotion();

  const visibleWork =
    workFilter === 'All'
      ? STUDIO_WORK
      : STUDIO_WORK.filter((item) => item.category === workFilter);

  return (
    <>
      {/* Section 6: Our Studio Work (Inspired by @glow_on_wheels Instagram Grid) */}
      <section id="work" className="bg-white py-20 text-[#111214] sm:py-28">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <StudioReveal>
              <div className="inline-flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-widest text-[#3B404A]">
                <CrosshairMark className="h-4 w-4 text-[#111214]" />
                <span>OUR WORK · {STUDIO_CONTACT.handle}</span>
              </div>
              <h2 className="mt-4 max-w-2xl text-[clamp(2rem,4.3vw,3.4rem)] font-medium leading-[1.08] tracking-[-0.03em]">
                Fresh Out of Our Studio Bays.
              </h2>
            </StudioReveal>

            {/* Interactive Filter Tabs with Motion layoutId */}
            <div className="flex flex-wrap items-center gap-2">
              <div
                role="tablist"
                aria-label="Filter studio vehicles by treatment"
                className="inline-flex flex-wrap gap-1 rounded-full bg-[#EAEDF2] p-1"
              >
                {WORK_FILTERS.map((cat) => {
                  const selected = workFilter === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => setWorkFilter(cat)}
                      className={`relative rounded-full px-4 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                        selected ? 'text-white' : 'text-[#555B66] hover:text-[#111214]'
                      }`}
                    >
                      {selected && (
                        <motion.span
                          layoutId="work-filter-pill"
                          transition={SNAPPY_SPRING}
                          className="absolute inset-0 rounded-full bg-[#111214]"
                        />
                      )}
                      <span className="relative z-10">{cat}</span>
                    </button>
                  );
                })}
              </div>

              <a
                href={STUDIO_CONTACT.instagramHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#111214]/15 px-4 py-2 text-xs font-medium text-[#111214] transition-colors hover:border-[#0044CC] hover:text-[#0044CC]"
              >
                <Instagram className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{STUDIO_CONTACT.stats.posts} Posts</span>
              </a>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {visibleWork.map((work, i) => (
              <motion.article
                key={work.id}
                layout={!shouldReduceMotion}
                initial={shouldReduceMotion ? undefined : { opacity: 0, y: 20 }}
                whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: i * 0.06 }}
                whileHover={
                  shouldReduceMotion
                    ? undefined
                    : { y: -6, boxShadow: '0 20px 40px rgba(17,18,20,0.08)' }
                }
                className="group overflow-hidden rounded-[24px] border border-[#111214]/10 bg-[#EAEDF2]/60 p-3"
              >
                <div className="relative aspect-[4/3] overflow-hidden rounded-[18px] bg-[#16181D]">
                  <img
                    src={work.image}
                    alt={`${work.vehicle} detailed at Glow On Wheels`}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute top-3 left-3 rounded-full bg-black/55 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-white backdrop-blur-sm">
                    {work.category}
                  </span>
                </div>
                <div className="px-2 pt-4 pb-2">
                  <span className="block font-mono text-[10px] uppercase tracking-widest text-[#6B7280]">
                    {work.plateRegion}
                  </span>
                  <h3 className="mt-1 text-lg font-medium tracking-tight text-[#111214]">
                    {work.vehicle}
                  </h3>
                  <p className="mt-1 text-xs text-[#4B515C]">{work.treatment}</p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Section 7: Transparent Studio Pricing */}
      <section id="pricing" className="bg-[#EAEDF2] py-20 text-[#111214] sm:py-28">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <StudioReveal>
              <div className="inline-flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-widest text-[#3B404A]">
                <CrosshairMark className="h-4 w-4 text-[#111214]" />
                <span>TRANSPARENT PRICING</span>
              </div>
              <h2 className="mt-4 text-[clamp(2rem,4.3vw,3.4rem)] font-medium leading-[1.08] tracking-[-0.03em]">
                Tailored Protection Packages.
              </h2>
            </StudioReveal>

            {/* Vehicle Size Toggle with Motion layoutId */}
            <div
              role="group"
              aria-label="Select vehicle body type for pricing"
              className="inline-flex self-start rounded-full bg-white p-1.5 shadow-xs"
            >
              {(
                [
                  { id: 'sedan', label: 'Hatch / Sedan' },
                  { id: 'suv', label: 'SUV / 4×4' },
                ] as const
              ).map((opt) => {
                const active = vehicleSize === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setVehicleSize(opt.id)}
                    className={`relative rounded-full px-5 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                      active ? 'text-white' : 'text-[#555B66] hover:text-[#111214]'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="vehicle-size-pill"
                        transition={SNAPPY_SPRING}
                        className="absolute inset-0 rounded-full bg-[#0044CC]"
                      />
                    )}
                    <span className="relative z-10">{opt.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {PRICING_TIERS.map((tier, idx) => {
              const price = vehicleSize === 'sedan' ? tier.sedanPrice : tier.suvPrice;
              const isDark = Boolean(tier.featured);
              return (
                <motion.div
                  key={tier.id}
                  initial={shouldReduceMotion ? undefined : { opacity: 0, y: 24 }}
                  whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: idx * 0.08 }}
                  whileHover={shouldReduceMotion ? undefined : { y: -6 }}
                  className={`flex flex-col justify-between rounded-[28px] p-7 sm:p-8 ${
                    isDark
                      ? 'bg-[#111214] text-white shadow-2xl'
                      : 'bg-white text-[#111214] shadow-[0_6px_24px_rgba(17,18,20,0.04)]'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`font-mono text-[11px] uppercase tracking-widest ${
                          isDark ? 'text-white/60' : 'text-[#6B7280]'
                        }`}
                      >
                        {tier.code} · {tier.duration}
                      </span>
                      {isDark && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-[#0044CC] px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-wider text-white">
                          <Sparkles className="h-3 w-3" aria-hidden="true" />
                          Most Popular
                        </span>
                      )}
                    </div>

                    <h3 className="mt-4 text-2xl font-medium tracking-tight">{tier.name}</h3>
                    <p
                      className={`mt-2 text-sm leading-relaxed ${
                        isDark ? 'text-white/70' : 'text-[#4B515C]'
                      }`}
                    >
                      {tier.tagline}
                    </p>

                    <div className="mt-6 flex items-baseline gap-2 border-b pb-6 border-current/10">
                      <span className="text-4xl font-semibold tracking-tight">{price}</span>
                      <span
                        className={`font-mono text-xs uppercase ${
                          isDark ? 'text-white/60' : 'text-[#6B7280]'
                        }`}
                      >
                        / {vehicleSize === 'sedan' ? 'Sedan' : 'SUV'}
                      </span>
                    </div>

                    <ul className="mt-6 space-y-3.5 text-sm">
                      {tier.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-3">
                          <span
                            className={`mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
                              isDark
                                ? 'bg-[#0044CC] text-white'
                                : 'bg-[#EAEDF2] text-[#0044CC]'
                            }`}
                          >
                            <Check className="h-3 w-3" aria-hidden="true" />
                          </span>
                          <span className={isDark ? 'text-white/85' : 'text-[#2E323A]'}>
                            {feat}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectTier(tier, vehicleSize)}
                    className={`group mt-8 inline-flex w-full items-center justify-between rounded-full py-2 pr-2 pl-5 text-sm font-medium transition-transform active:scale-[0.99] cursor-pointer ${
                      isDark
                        ? 'bg-white text-[#111214] hover:bg-[#EAEDF2]'
                        : 'bg-[#111214] text-white hover:bg-[#0044CC]'
                    }`}
                  >
                    <span>Book {tier.name.split(' ')[0]} Slot</span>
                    <span
                      className={`inline-flex h-9 w-9 items-center justify-center rounded-full transition-transform duration-300 group-hover:translate-x-0.5 ${
                        isDark ? 'bg-[#0044CC] text-white' : 'bg-white/15 text-white'
                      }`}
                    >
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </button>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
