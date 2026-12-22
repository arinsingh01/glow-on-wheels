import { useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ChevronLeft, ChevronRight, Play, X } from 'lucide-react';
import { STUDIO_CONTACT, TESTIMONIALS } from '../data/studioData';
import { SNAPPY_SPRING, STUDIO_EASE } from './MotionPrimitives';

export function TestimonialSection() {
  const [index, setIndex] = useState(0);
  const [reelOpen, setReelOpen] = useState(false);
  const reelDialogRef = useRef<HTMLDialogElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const current = TESTIMONIALS[index];

  const handleStep = (delta: number) => {
    setIndex((prev) => (prev + delta + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  const openReel = () => {
    setReelOpen(true);
    reelDialogRef.current?.showModal();
  };

  const closeReel = () => {
    reelDialogRef.current?.close();
    setReelOpen(false);
  };

  return (
    <section
      aria-label="Client Testimonials"
      className="grid grid-cols-1 lg:grid-cols-2 min-h-[680px] bg-[#EAEDF2] text-[#111214]"
    >
      {/* Left Split Pane: Quote + Hairline Metadata + Video Thumbnail + Nav */}
      <div className="flex flex-col justify-between px-6 py-14 sm:px-10 lg:px-14 lg:py-16">
        <div className="max-w-xl">
          <AnimatePresence mode="wait">
            <motion.blockquote
              key={current.id}
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -12 }}
              transition={{ duration: 0.4, ease: STUDIO_EASE }}
              className="text-[clamp(1.65rem,2.7vw,2.35rem)] font-medium leading-[1.2] tracking-[-0.025em]"
            >
              <span className="text-[#8E94A0]">{current.quoteLead}</span>
              <span className="text-[#111214]">{current.quoteHighlight}</span>
            </motion.blockquote>
          </AnimatePresence>

          {/* Hairline Divider + 3 Mono Tags */}
          <div className="mt-14 border-t border-[#111214]/12 pt-5">
            <div className="grid grid-cols-3 gap-3 font-mono text-[10px] font-medium uppercase tracking-widest text-[#3D424D] sm:text-[11px]">
              {current.tags.map((tag) => (
                <span key={tag} className="truncate">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Left Video Preview + Bottom Right Prev/Next */}
        <div className="mt-12 flex flex-wrap items-end justify-between gap-6">
          <motion.button
            type="button"
            onClick={openReel}
            whileHover={shouldReduceMotion ? undefined : { scale: 1.02 }}
            whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
            transition={SNAPPY_SPRING}
            aria-label={`Play studio reel: ${current.reelTitle}`}
            className="group relative h-44 w-72 overflow-hidden rounded-[20px] bg-[#16181D] shadow-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0044CC] cursor-pointer"
          >
            <img
              src={current.videoThumbImage}
              alt={current.reelTitle}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-black/20 transition-colors group-hover:bg-black/35"
            />
            <span className="absolute top-1/2 left-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white/95 text-[#111214] shadow-xl transition-transform duration-300 group-hover:scale-110">
              <Play className="ml-0.5 h-4 w-4 fill-current" aria-hidden="true" />
            </span>
            <span className="absolute bottom-3 left-3 rounded-full bg-black/55 px-2.5 py-1 font-mono text-[10px] text-white backdrop-blur-sm">
              {current.reelDuration}
            </span>
          </motion.button>

          <div className="flex items-center gap-2.5">
            <motion.button
              type="button"
              aria-label="Previous client testimonial"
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
              aria-label="Next client testimonial"
              whileHover={shouldReduceMotion ? undefined : { scale: 1.06 }}
              whileTap={shouldReduceMotion ? undefined : { scale: 0.94 }}
              transition={SNAPPY_SPRING}
              onClick={() => handleStep(1)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#0044CC] text-white shadow-md transition-colors hover:bg-[#0037A8] cursor-pointer"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </motion.button>
          </div>
        </div>
      </div>

      {/* Right Split Pane: Full-Bleed Enthusiast Portrait + Name Badge */}
      <div className="relative min-h-[460px] lg:min-h-full overflow-hidden bg-[#16181D]">
        <AnimatePresence mode="wait">
          <motion.img
            key={current.id + '-portrait'}
            src={current.portraitImage}
            alt={`${current.clientName} — ${current.vehicleBadge}`}
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0.5, scale: 1.03 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0.5 }}
            transition={{ duration: 0.5, ease: STUDIO_EASE }}
            className="h-full w-full object-cover object-top"
          />
        </AnimatePresence>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent"
        />

        <div className="absolute right-6 bottom-6 z-10 text-right sm:right-10 sm:bottom-10">
          <p className="text-2xl font-medium tracking-tight text-white sm:text-3xl">
            {current.clientName}
          </p>
          <span className="mt-2 inline-block rounded-md border border-white/25 bg-black/35 px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-widest text-white backdrop-blur-md">
            {current.vehicleBadge}
          </span>
        </div>
      </div>

      {/* Native Lightbox Modal for Studio Reel Preview */}
      <dialog
        ref={reelDialogRef}
        closedby="any"
        aria-labelledby="reel-modal-title"
        onClose={() => setReelOpen(false)}
        onClick={(e) => {
          if (e.target === reelDialogRef.current) {
            const rect = reelDialogRef.current.getBoundingClientRect();
            const inside =
              e.clientX >= rect.left &&
              e.clientX <= rect.right &&
              e.clientY >= rect.top &&
              e.clientY <= rect.bottom;
            if (!inside) closeReel();
          }
        }}
        className="studio-dialog m-auto w-[min(92vw,760px)] rounded-[28px] border border-white/15 bg-[#111214] p-6 text-white shadow-2xl"
      >
        {reelOpen && (
          <div>
            <div className="flex items-start justify-between gap-4 pb-4">
              <div>
                <span className="font-mono text-[10px] uppercase tracking-widest text-[#5C8EFF]">
                  {STUDIO_CONTACT.handle} · STUDIO REEL
                </span>
                <h1 id="reel-modal-title" className="mt-1 text-xl font-medium">
                  {current.reelTitle}
                </h1>
              </div>
              <button
                type="button"
                onClick={closeReel}
                aria-label="Close studio reel"
                autoFocus
                className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="overflow-hidden rounded-2xl bg-black">
              <img
                src={current.videoThumbImage}
                alt={current.reelTitle}
                className="aspect-video w-full object-cover"
              />
            </div>

            <div className="mt-5 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
              <p className="text-sm text-white/75">
                Watch full transformations, foam-wash reels, and bay updates on our official Instagram page.
              </p>
              <a
                href={STUDIO_CONTACT.instagramHref}
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 rounded-full bg-[#0044CC] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#0037A8]"
              >
                Open {STUDIO_CONTACT.handle}
              </a>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
