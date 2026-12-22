import { useCallback, useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { SERVICES, type ServiceItem } from '../data/studioData';
import { CrosshairMark, TopRightNotch } from './StudioIcons';
import { SNAPPY_SPRING, StudioReveal } from './MotionPrimitives';

interface ServicesSectionProps {
  onSelectService: (service: ServiceItem) => void;
}

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeSlide, setActiveSlide] = useState(0);
  const [liveStatus, setLiveStatus] = useState('');
  const shouldReduceMotion = useReducedMotion();

  const scrollToSlide = useCallback(
    (index: number) => {
      const track = trackRef.current;
      if (!track) return;
      const cards = Array.from(track.children) as HTMLElement[];
      if (!cards.length) return;
      const bounded = ((index % cards.length) + cards.length) % cards.length;
      const target = cards[bounded];
      const offset = target.offsetLeft - track.offsetLeft;
      track.scrollTo({
        left: offset,
        behavior: shouldReduceMotion ? 'auto' : 'smooth',
      });
      setActiveSlide(bounded);
      setLiveStatus(`Showing service ${bounded + 1} of ${cards.length}: ${SERVICES[bounded].tag}`);
    },
    [shouldReduceMotion]
  );

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    let rafId = 0;

    const handleScroll = () => {
      if (rafId) return;
      rafId = requestAnimationFrame(() => {
        rafId = 0;
        const cards = Array.from(track.children) as HTMLElement[];
        if (!cards.length) return;
        const trackLeft = track.scrollLeft;
        let closestIdx = 0;
        let minDist = Infinity;
        cards.forEach((card, i) => {
          const dist = Math.abs(card.offsetLeft - track.offsetLeft - trackLeft);
          if (dist < minDist) {
            minDist = dist;
            closestIdx = i;
          }
        });
        setActiveSlide(closestIdx);
      });
    };

    track.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      track.removeEventListener('scroll', handleScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section
      id="services"
      aria-roledescription="carousel"
      aria-label="Our Detailing Services"
      className="bg-[#EAEDF2] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        {/* Top Row: Eyebrow + Headline + Mono Summary */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <StudioReveal>
              <div className="inline-flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-widest text-[#3B404A]">
                <CrosshairMark className="h-4 w-4 text-[#111214]" />
                <span>OUR SERVICE</span>
              </div>
            </StudioReveal>
          </div>

          <div className="lg:col-span-9">
            <StudioReveal delay={0.05}>
              <h2 className="max-w-2xl text-[clamp(2.1rem,4.5vw,3.75rem)] font-medium leading-[1.06] tracking-[-0.03em] text-[#111214]">
                Care That Goes
                <br />
                Beyond the Surface.
              </h2>
            </StudioReveal>

            <div className="mt-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div className="hidden sm:block" />
              <StudioReveal delay={0.12}>
                <p className="max-w-md font-mono text-xs uppercase leading-relaxed tracking-wider text-[#555B66]">
                  WE PROVIDE PROFESSIONAL CLEANING, STEAM SANITIZATION, AND
                  CERAMIC PROTECTION TO KEEP YOUR CAR SPOTLESS, FRESH, AND
                  SHINING LIKE NEW EVERY TIME.
                </p>
              </StudioReveal>
            </div>
          </div>
        </div>

        {/* Service Cards Carousel + Bottom-Left Nav Arrows */}
        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          {/* Bottom-Left Controls (matching reference screenshot 1) */}
          <div className="order-2 flex items-center justify-between lg:order-1 lg:col-span-3 lg:flex-col lg:items-start lg:gap-5">
            <div className="flex items-center gap-2.5">
              <motion.button
                type="button"
                aria-label="Previous service slide"
                whileHover={shouldReduceMotion ? undefined : { scale: 1.06 }}
                whileTap={shouldReduceMotion ? undefined : { scale: 0.94 }}
                transition={SNAPPY_SPRING}
                onClick={() => scrollToSlide(activeSlide - 1)}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#0044CC]/35 bg-transparent text-[#0044CC] transition-colors hover:border-[#0044CC] hover:bg-[#0044CC]/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0044CC] cursor-pointer"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </motion.button>
              <motion.button
                type="button"
                aria-label="Next service slide"
                whileHover={shouldReduceMotion ? undefined : { scale: 1.06 }}
                whileTap={shouldReduceMotion ? undefined : { scale: 0.94 }}
                transition={SNAPPY_SPRING}
                onClick={() => scrollToSlide(activeSlide + 1)}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#0044CC] text-white shadow-md transition-colors hover:bg-[#0037A8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0044CC] cursor-pointer"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </motion.button>
            </div>

            {/* Slide Indicator Dots */}
            <nav aria-label="Choose a service slide" className="flex items-center gap-2">
              {SERVICES.map((svc, idx) => {
                const current = activeSlide === idx;
                return (
                  <button
                    key={svc.id}
                    type="button"
                    aria-label={`Go to ${svc.tag}`}
                    aria-current={current ? 'true' : undefined}
                    onClick={() => scrollToSlide(idx)}
                    className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                      current
                        ? 'w-7 bg-[#0044CC]'
                        : 'w-2 bg-[#111214]/20 hover:bg-[#111214]/40'
                    }`}
                  />
                );
              })}
            </nav>
          </div>

          {/* Horizontal Scroll-Snap Cards */}
          <div className="order-1 lg:order-2 lg:col-span-9">
            <div
              ref={trackRef}
              tabIndex={0}
              role="group"
              aria-label="Service slides"
              className="studio-carousel-track gap-5 pb-3"
            >
              {SERVICES.map((service, idx) => (
                <motion.article
                  key={service.id}
                  role="group"
                  aria-roledescription="slide"
                  aria-label={`${idx + 1} of ${SERVICES.length}: ${service.title}`}
                  initial={shouldReduceMotion ? undefined : { opacity: 0, y: 24 }}
                  whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.55, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
                  whileHover={
                    shouldReduceMotion
                      ? undefined
                      : { y: -6, boxShadow: '0 22px 44px rgba(17, 18, 20, 0.09)' }
                  }
                  className="group relative flex-none w-[86%] sm:w-[48%] xl:w-[32%] snap-start rounded-[26px] bg-white p-4 shadow-[0_6px_24px_rgba(17,18,20,0.04)] transition-shadow"
                >
                  {/* Image container with signature top-right white cutout notch */}
                  <div className="relative aspect-[4/3.3] overflow-hidden rounded-[20px] bg-[#16181D]">
                    <img
                      src={service.image}
                      alt={service.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    {/* Top-right white notched cutout holding the ↗ arrow */}
                    <div className="pointer-events-none absolute top-0 right-0 z-10">
                      <TopRightNotch fill="#FFFFFF" className="h-[62px] w-[62px]" />
                    </div>
                    <button
                      type="button"
                      onClick={() => onSelectService(service)}
                      aria-label={`Book or view ${service.tag}`}
                      className="absolute top-1.5 right-1.5 z-20 inline-flex h-10 w-10 items-center justify-center rounded-full text-[#111214] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 hover:bg-[#EAEDF2] focus-visible:outline-2 focus-visible:outline-[#0044CC] cursor-pointer"
                    >
                      <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
                    </button>
                  </div>

                  {/* Card Metadata */}
                  <div className="px-1 pt-5 pb-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center rounded-full border border-[#111214]/15 px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-widest text-[#3D424D]">
                        {service.tag}
                      </span>
                      <span className="font-mono text-[11px] font-medium text-[#0044CC]">
                        From {service.startingPrice}
                      </span>
                    </div>

                    <div className="mt-4 flex items-end justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => onSelectService(service)}
                        className="text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0044CC] cursor-pointer"
                      >
                        <h3 className="text-lg font-medium leading-snug tracking-tight text-[#111214] group-hover:text-[#0044CC] transition-colors">
                          {service.title}
                        </h3>
                      </button>
                      <span className="shrink-0 font-mono text-sm font-medium text-[#B0B6C2]">
                        {service.index}
                      </span>
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>
            <p className="visually-hidden" role="status" aria-live="polite">
              {liveStatus}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
