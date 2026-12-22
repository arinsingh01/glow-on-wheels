import { motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight, Users } from 'lucide-react';
import { STUDIO_CONTACT } from '../data/studioData';
import { CrosshairMark, TopCenterNotch } from './StudioIcons';
import { ParallaxFrame, STUDIO_EASE, StudioReveal } from './MotionPrimitives';

const BAR_COUNT = 16;
const FILLED_BARS = 11;

export function WhyUsSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="why-us"
      className="relative bg-[#111214] pt-4 pb-20 text-white sm:pb-28 overflow-x-clip"
    >
      {/* Top Architectural Tick-Mark Ruler */}
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <div aria-hidden="true" className="tick-ruler-dark mb-12" />

        {/* Header Row */}
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-start">
          <StudioReveal>
            <h2 className="max-w-lg text-[clamp(2rem,4.3vw,3.4rem)] font-medium leading-[1.08] tracking-[-0.03em] text-white">
              Detail Is Not an Extra.
              <br />
              It&apos;s Our Standard.
            </h2>
          </StudioReveal>

          <StudioReveal delay={0.1}>
            <div className="inline-flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-widest text-white/75">
              <CrosshairMark className="h-4 w-4 text-white" />
              <span>WHY US</span>
            </div>
          </StudioReveal>
        </div>

        {/* Center Stadium-Rounded Feature Image + Overlapping White Satisfaction Card */}
        <div className="relative mt-12 lg:mt-16">
          <StudioReveal delay={0.12}>
            <div className="relative overflow-hidden rounded-[44px] sm:rounded-[110px] lg:rounded-[180px] bg-[#191B1F] shadow-2xl">
              <ParallaxFrame className="h-[320px] sm:h-[420px] lg:h-[480px] w-full">
                <img
                  src="/images/why-us-coating.jpg"
                  alt="Technician in black nitrile gloves applying ceramic coating to deep cobalt blue hood"
                  loading="lazy"
                  className="h-[112%] w-full object-cover object-center"
                />
              </ParallaxFrame>

              {/* Subtle gradient scrim for legible overlay text */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-black/45 via-transparent to-black/35"
              />

              {/* Top-right Stat Overlay inside Stadium */}
              <div className="absolute top-8 right-8 sm:top-12 sm:right-16 text-right">
                <span className="block text-2xl font-medium tracking-tight text-white sm:text-4xl">
                  {STUDIO_CONTACT.stats.servicesCompleted} Services
                </span>
                <span className="mt-1 block font-mono text-[11px] uppercase tracking-widest text-white/75">
                  STUDIO VERIFIED CARE
                </span>
              </div>
            </div>
          </StudioReveal>

          {/* Bottom Grid: Overlapping White Card (Left) + Tagline & Arrow (Right) */}
          <div className="relative z-10 mt-6 grid grid-cols-1 items-end gap-8 lg:-mt-28 lg:grid-cols-12 lg:px-10">
            {/* Overlapping White Card with Top Notch */}
            <div className="lg:col-span-5">
              <StudioReveal delay={0.2}>
                <div className="relative overflow-hidden rounded-[26px] bg-white p-6 text-[#111214] shadow-[0_28px_60px_rgba(0,0,0,0.45)] sm:p-7">
                  {/* Top-Center Notch matching reference screenshot */}
                  <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2">
                    <TopCenterNotch fill="#111214" className="h-3.5 w-24" />
                  </div>

                  <div className="mt-2 flex items-start justify-between gap-4">
                    <div>
                      <span className="block text-4xl font-semibold tracking-tight text-[#111214] sm:text-5xl">
                        {STUDIO_CONTACT.stats.satisfaction}
                      </span>
                      <span className="mt-1 block font-mono text-[10px] font-medium uppercase tracking-widest text-[#6B7280]">
                        CUSTOMER SATISFACTION
                      </span>
                    </div>

                    <div className="h-12 w-20 overflow-hidden rounded-full border border-[#111214]/10 bg-[#EAEDF2]">
                      <img
                        src="/images/testimonial-client.jpg"
                        alt="Satisfied Glow On Wheels client"
                        loading="lazy"
                        className="h-full w-full object-cover object-top"
                      />
                    </div>
                  </div>

                  {/* Animated 16-bar Pill Meter */}
                  <div
                    aria-label="96 percent customer satisfaction meter"
                    className="mt-6 flex items-center justify-between gap-1.5"
                  >
                    {Array.from({ length: BAR_COUNT }).map((_, i) => {
                      const isFilled = i < FILLED_BARS;
                      return (
                        <motion.span
                          key={i}
                          initial={
                            shouldReduceMotion
                              ? undefined
                              : { scaleY: 0.35, opacity: 0.4 }
                          }
                          whileInView={
                            shouldReduceMotion
                              ? undefined
                              : { scaleY: 1, opacity: 1 }
                          }
                          viewport={{ once: true, amount: 0.5 }}
                          transition={{
                            duration: 0.4,
                            delay: i * 0.03,
                            ease: STUDIO_EASE,
                          }}
                          className={`h-8 flex-1 origin-bottom rounded-full ${
                            isFilled ? 'bg-[#0044CC]' : 'bg-[#D9DDE5]'
                          }`}
                        />
                      );
                    })}
                  </div>

                  <div className="mt-5 flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-wider text-[#3B404A]">
                    <Users className="h-4 w-4 text-[#0044CC]" aria-hidden="true" />
                    <span>{STUDIO_CONTACT.stats.happyCustomers} HAPPY CUSTOMERS</span>
                  </div>
                </div>
              </StudioReveal>
            </div>

            {/* Right Statement + Diagonal Arrow */}
            <div className="flex items-end justify-between gap-6 lg:col-span-7 lg:pb-4 lg:pl-8">
              <StudioReveal delay={0.25}>
                <p className="max-w-xs text-xl font-normal leading-snug tracking-tight text-white/90 sm:text-2xl">
                  Care that focuses on the smallest details.
                </p>
              </StudioReveal>

              <a
                href="#work"
                aria-label="View our studio transformations"
                className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:border-[#0044CC] hover:bg-[#0044CC]"
              >
                <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
