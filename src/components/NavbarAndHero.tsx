import { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { ArrowRight, ArrowUpRight, Menu, Phone, X } from 'lucide-react';
import { STUDIO_CONTACT } from '../data/studioData';
import { CrosshairMark } from './StudioIcons';
import { HeroFadeUp, MagneticPill, SNAPPY_SPRING, STUDIO_EASE } from './MotionPrimitives';

const NAV_LINKS = [
  { id: 'services', label: 'Services', href: '#services' },
  { id: 'why-us', label: 'About Us', href: '#why-us' },
  { id: 'work', label: 'Our Work', href: '#work' },
  { id: 'pricing', label: 'Pricing', href: '#pricing' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

interface NavbarAndHeroProps {
  onOpenBooking: (preselectedService?: string) => void;
}

export function NavbarAndHero({ onOpenBooking }: NavbarAndHeroProps) {
  const [activeNav, setActiveNav] = useState('services');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  return (
    <header className="relative bg-[#EAEDF2] text-[#111214] overflow-x-clip">
      {/* Top Architectural Navigation Bar */}
      <nav
        aria-label="Primary Navigation"
        className="mx-auto flex max-w-[1400px] items-center justify-between gap-4 px-5 py-5 sm:px-8 lg:px-12"
      >
        <div className="flex items-center gap-6 lg:gap-10">
          <a
            href="#"
            className="group inline-flex items-center gap-2.5 text-sm font-bold tracking-tight text-[#111214] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0044CC]"
          >
            <CrosshairMark className="h-5 w-5 text-[#111214] transition-transform duration-300 group-hover:rotate-90" />
            <span className="tracking-[-0.02em] uppercase">GLOW ON WHEELS</span>
          </a>

          <a
            href={STUDIO_CONTACT.telHref}
            className="hidden items-center gap-1.5 font-mono text-xs font-medium tracking-wider text-[#3F444E] transition-colors hover:text-[#0044CC] xl:inline-flex"
          >
            <Phone className="h-3.5 w-3.5" aria-hidden="true" />
            <span>CALL: {STUDIO_CONTACT.phoneDisplay}</span>
          </a>
        </div>

        {/* Desktop Pill Nav */}
        <div className="hidden items-center gap-1 rounded-full bg-[#E1E5EC]/75 p-1 backdrop-blur-sm lg:flex">
          {NAV_LINKS.map((link) => {
            const isActive = activeNav === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                onClick={() => setActiveNav(link.id)}
                className={`relative rounded-full px-4 py-1.5 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0044CC] ${
                  isActive ? 'text-[#111214]' : 'text-[#555B66] hover:text-[#111214]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="active-nav-pill"
                    transition={SNAPPY_SPRING}
                    className="absolute inset-0 rounded-full bg-white shadow-xs"
                  />
                )}
                <span className="relative z-10">{link.label}</span>
              </a>
            );
          })}
        </div>

        <div className="flex items-center gap-3">
          <MagneticPill
            onClick={() => onOpenBooking()}
            className="hidden sm:inline-flex items-center gap-2 rounded-full bg-[#1C1E22] px-5 py-2.5 text-xs font-medium text-white shadow-sm transition-colors hover:bg-[#0044CC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0044CC] cursor-pointer"
          >
            <span>Book a Detail</span>
          </MagneticPill>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#111214]/15 bg-white text-[#111214] lg:hidden cursor-pointer"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Nav Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: STUDIO_EASE }}
            className="overflow-hidden border-b border-[#111214]/10 bg-white px-5 lg:hidden"
          >
            <div className="flex flex-col gap-2 py-5">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={() => {
                    setActiveNav(link.id);
                    setMobileMenuOpen(false);
                  }}
                  className="rounded-xl px-4 py-2.5 text-sm font-medium text-[#111214] hover:bg-[#EAEDF2]"
                >
                  {link.label}
                </a>
              ))}
              <a
                href={STUDIO_CONTACT.telHref}
                className="mt-1 inline-flex items-center gap-2 px-4 py-2 font-mono text-xs text-[#0044CC]"
              >
                <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                CALL: {STUDIO_CONTACT.phoneDisplay}
              </a>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenBooking();
                }}
                className="mt-2 w-full rounded-full bg-[#1C1E22] py-3 text-sm font-medium text-white cursor-pointer"
              >
                Book a Detail
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Editorial Canvas */}
      <div className="mx-auto max-w-[1400px] px-5 pt-6 pb-10 sm:px-8 lg:px-12 lg:pt-10 lg:pb-14">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* Left Rail Tag & Diagonal Arrow */}
          <div className="flex items-center justify-between lg:col-span-4 lg:flex-col lg:items-start lg:gap-14">
            <HeroFadeUp delay={0.05}>
              <p className="font-mono text-xs font-medium uppercase leading-relaxed tracking-widest text-[#2E323A]">
                LUXURY DETAILING
                <br />
                STUDIO · {STUDIO_CONTACT.handle.toUpperCase()}
              </p>
            </HeroFadeUp>

            <HeroFadeUp delay={0.12}>
              <a
                href="#services"
                aria-label="Scroll to services"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#111214]/15 bg-white/70 text-[#111214] transition-colors hover:border-[#0044CC] hover:bg-[#0044CC] hover:text-white"
              >
                <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
              </a>
            </HeroFadeUp>
          </div>

          {/* Right Headline & Mono Copy */}
          <div className="lg:col-span-8">
            <HeroFadeUp delay={0.08}>
              <h1 className="text-[clamp(2.85rem,6.6vw,5.4rem)] font-medium leading-[0.98] tracking-[-0.035em] text-[#111214]">
                Flawless Finish
                <br />
                For Your Car
              </h1>
            </HeroFadeUp>

            <HeroFadeUp delay={0.18}>
              <p className="mt-6 max-w-xl font-mono text-xs uppercase leading-relaxed tracking-wider text-[#4B515C] sm:text-[13px]">
                A METICULOUS AUTOMOTIVE CARE EXPERIENCE DESIGNED TO RESTORE YOUR
                VEHICLE&apos;S SHINE, PROTECT ITS FINISH, AND BRING EVERY DETAIL BACK
                TO LIFE.
              </p>
            </HeroFadeUp>
          </div>
        </div>

        {/* Centerpiece Studio Car & Floating Cobalt Blue Action Card */}
        <div className="relative mt-6 lg:mt-4">
          <HeroFadeUp delay={0.22}>
            <div className="relative mx-auto overflow-hidden rounded-[28px] bg-[#EAEDF2]">
              <img
                src="/images/hero-studio-car.jpg"
                alt="Cobalt blue luxury touring car with open doors and hood inside Glow On Wheels white studio bay"
                className="mx-auto max-h-[540px] w-full object-cover object-center mix-blend-multiply sm:object-contain"
              />
            </div>
          </HeroFadeUp>

          {/* Bottom Row: Cobalt Blue Card (Left) + Mono Studio Signature (Right) */}
          <div className="mt-6 flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end lg:mt-0 lg:pointer-events-none lg:absolute lg:inset-x-0 lg:bottom-4">
            <HeroFadeUp delay={0.3}>
              <motion.div
                whileHover={shouldReduceMotion ? undefined : { y: -4 }}
                transition={SNAPPY_SPRING}
                className="pointer-events-auto relative w-full max-w-[300px] overflow-hidden rounded-[24px] bg-[#0044CC] p-6 text-white shadow-[0_24px_48px_rgba(0,68,204,0.28)]"
              >
                {/* Top-right subtle dark cutout detail matching reference blue card */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-2 -right-2 h-8 w-8 rounded-bl-2xl bg-[#EAEDF2]/10"
                />
                <p className="text-xl font-medium leading-snug tracking-tight">
                  Restore the Shine.
                  <br />
                  Elevate the Drive.
                </p>

                <a
                  href="#services"
                  className="group mt-6 inline-flex w-full items-center justify-between rounded-full bg-white py-1.5 pr-1.5 pl-4 text-xs font-semibold text-[#111214] shadow-sm transition-transform active:scale-[0.98]"
                >
                  <span>Explore Services</span>
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#0044CC] text-white transition-transform duration-300 group-hover:translate-x-0.5">
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </a>
              </motion.div>
            </HeroFadeUp>

            <HeroFadeUp delay={0.34}>
              <div className="pointer-events-auto flex flex-col items-start sm:items-end gap-1 font-mono text-xs tracking-widest text-[#3D424D]">
                <span>(TRUSTED STUDIO)</span>
                <span className="text-[11px] text-[#666D7A]">
                  102+ REELS · {STUDIO_CONTACT.handle.toUpperCase()}
                </span>
              </div>
            </HeroFadeUp>
          </div>
        </div>
      </div>
    </header>
  );
}
