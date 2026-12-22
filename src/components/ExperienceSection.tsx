import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowRight, ChevronLeft, ChevronRight, ShieldCheck, UserCheck } from 'lucide-react';
import { EXPERIENCE_SLIDES } from '../data/studioData';
import { CrosshairMark, TopCenterNotch } from './StudioIcons';
import { SNAPPY_SPRING, STUDIO_EASE, StudioReveal } from './MotionPrimitives';

interface ExperienceSectionProps {
  onOpenBooking: (preselectedService?: string) => void;
}

export function ExperienceSection({ onOpenBooking }: ExperienceSectionProps) {
  const [index, setIndex] = useState(0);
  const shouldReduceMotion = useReducedMotion();
  const current = EXPERIENCE_SLIDES[index];

  const handleStep = (delta: number) => {
    setIndex((prev) => (prev + delta + EXPERIENCE_SLIDES.length) % EXPERIENCE_SLIDES.length);
  };

  return (
    <section className="bg-white pt-4 pb-20 text-[#111214] sm:pb-28">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        {/* Top Architectural Tick-Mark Ruler */}
        <div aria-hidden="true" className="tick-ruler-light mb-12" />

        {/* Eyebrow & Two-Tone Display Headline */}
        <StudioReveal>
          <div className="inline-flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-widest text-[#3B404A]">
            <CrosshairMark className="h-4 w-4 text-[#111214]" />
            <span>SAVOR THE EXPERIENCE</span>
          </div>

          <h2 className="mt-4 max-w-3xl text-[clamp(2.2rem,4.7vw,3.85rem)] font-medium leading-[1.06] tracking-[-0.03em]">
            <span className="text-[#949AA6]">Your Vehicle Deserves More Than </span>
            <span className="text-[#111214]">a Quick Wash.</span>
          </h2>
        </StudioReveal>

        {/* 3-Column Bento Grid matching reference screenshot 3 */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
          {/* Left Column: Microfiber / Studio Detail Photo */}
          <div className="lg:col-span-4 flex flex-col justify-end">
            <div className="relative h-[320px] sm:h-[360px] overflow-hidden rounded-[24px] bg-[#EAEDF2]">
              <AnimatePresence mode="wait">
                <motion.img
                  key={current.id + '-left'}
                  src={current.leftImage}
                  alt={current.leftAlt}
                  initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 1.04 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.45, ease: STUDIO_EASE }}
                  className="h-full w-full object-cover"
                />
              </AnimatePresence>
            </div>
          </div>

          {/* Middle Column: Arrows + Counter /01 at top, Bordered Trust Card at bottom */}
          <div className="flex flex-col justify-between gap-6 lg:col-span-3">
            <div className="flex items-center justify-between pt-2">
              <div className="flex items-center gap-2.5">
                <motion.button
                  type="button"
                  aria-label="Previous experience highlight"
                  whileHover={shouldReduceMotion ? undefined : { scale: 1.06 }}
                  whileTap={shouldReduceMotion ? undefined : { scale: 0.94 }}
                  transition={SNAPPY_SPRING}
                  onClick={() => handleStep(-1)}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#0044CC]/35 text-[#0044CC] transition-colors hover:bg-[#0044CC]/10 cursor-pointer"
                >
                  <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                </motion.button>
                <motion.button
                  type="button"
                  aria-label="Next experience highlight"
                  whileHover={shouldReduceMotion ? undefined : { scale: 1.06 }}
                  whileTap={shouldReduceMotion ? undefined : { scale: 0.94 }}
                  transition={SNAPPY_SPRING}
                  onClick={() => handleStep(1)}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#0044CC] text-white shadow-md transition-colors hover:bg-[#0037A8] cursor-pointer"
                >
                  <ChevronRight className="h-5 w-5" aria-hidden="true" />
                </motion.button>
              </div>

              <span className="font-mono text-sm font-medium text-[#7C828E]" aria-live="polite">
                {current.counter}
              </span>
            </div>

            <motion.div
              layout
              className="flex flex-1 flex-col justify-between rounded-[24px] border border-[#111214]/12 bg-white p-6"
            >
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#F2F4F7] text-[#111214]">
                <ShieldCheck className="h-5 w-5" aria-hidden="true" />
              </div>

              <div className="mt-10">
                <span className="block font-mono text-[10px] font-medium uppercase tracking-widest text-[#7C828E]">
                  {current.badgeLabel}
                </span>
                <h3 className="mt-2 text-2xl font-medium leading-tight tracking-tight text-[#111214]">
                  {current.badgeTitle}
                  <br />
                  {current.badgeSubtitle}
                </h3>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Tall Notched Feature Card */}
          <div className="lg:col-span-5">
            <div className="relative h-[440px] sm:h-[500px] lg:h-full lg:min-h-[490px] overflow-hidden rounded-[26px] bg-[#0B162C] text-white shadow-xl">
              <AnimatePresence mode="wait">
                <motion.img
                  key={current.id + '-right'}
                  src={current.rightImage}
                  alt={current.rightAlt}
                  initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 1.04 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0 }}
                  transition={{ duration: 0.45, ease: STUDIO_EASE }}
                  className="h-full w-full object-cover"
                />
              </AnimatePresence>

              {/* Top-Center White Notch */}
              <div className="pointer-events-none absolute top-0 left-1/2 z-20 -translate-x-1/2">
                <TopCenterNotch fill="#FFFFFF" className="h-4 w-28" />
              </div>

              {/* Scrim */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-black/30"
              />

              {/* Top-left Glass Pill */}
              <div className="absolute top-5 left-5 z-20 inline-flex items-center gap-2 rounded-full bg-black/35 px-3.5 py-1.5 backdrop-blur-md border border-white/15">
                <UserCheck className="h-3.5 w-3.5 text-white/85" aria-hidden="true" />
                <span className="font-mono text-[10px] font-medium uppercase tracking-widest text-white">
                  {current.rightPill}
                </span>
              </div>

              {/* Bottom Statement + Pill CTA */}
              <div className="absolute inset-x-0 bottom-0 z-20 p-6 sm:p-7">
                <p className="max-w-sm text-2xl font-normal leading-snug tracking-tight text-white">
                  {current.rightTitle}
                </p>

                <button
                  type="button"
                  onClick={() => onOpenBooking()}
                  className="group mt-5 inline-flex w-full items-center justify-between rounded-full bg-white py-2 pr-2 pl-5 text-sm font-medium text-[#111214] shadow-lg transition-transform hover:scale-[1.01] active:scale-[0.99] cursor-pointer"
                >
                  <span>Book an Experience</span>
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#0044CC] text-white transition-transform duration-300 group-hover:translate-x-0.5">
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
