import { useEffect, useId, useRef, useState, type FormEvent } from 'react';
import {
  ArrowRight,
  CalendarCheck,
  CheckCircle2,
  Instagram,
  MapPin,
  MessageCircle,
  Phone,
  X,
} from 'lucide-react';
import { SERVICES, STUDIO_CONTACT } from '../data/studioData';
import { CrosshairMark } from './StudioIcons';
import { MagneticPill, StudioReveal } from './MotionPrimitives';

interface FooterProps {
  onOpenBooking: (preselectedService?: string) => void;
}

export function StudioFooter({ onOpenBooking }: FooterProps) {
  return (
    <footer id="contact" className="bg-[#111214] pt-4 pb-12 text-white">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <div aria-hidden="true" className="tick-ruler-dark mb-14" />

        <div className="grid grid-cols-1 gap-12 border-b border-white/10 pb-14 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <StudioReveal>
              <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-white/70">
                <CrosshairMark className="h-4 w-4 text-white" />
                <span>BOOK YOUR STUDIO SLOT</span>
              </div>
              <h2 className="mt-4 text-[clamp(2.1rem,4.5vw,3.6rem)] font-medium leading-[1.05] tracking-[-0.03em]">
                Ready for That
                <br />
                Showroom Glow?
              </h2>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-white/70">
                Call or DM <strong className="text-white">{STUDIO_CONTACT.phoneDisplay}</strong> for
                instant slot availability, doorstep pick-up inquiry, or custom PPF &amp; ceramic
                inspections.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <MagneticPill
                  onClick={() => onOpenBooking()}
                  className="group inline-flex items-center gap-3 rounded-full bg-[#0044CC] py-2 pr-2 pl-6 text-sm font-medium text-white shadow-lg transition-colors hover:bg-[#0037A8] cursor-pointer"
                >
                  <span>Reserve Appointment</span>
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#0044CC] transition-transform duration-300 group-hover:translate-x-0.5">
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </MagneticPill>

                <a
                  href={STUDIO_CONTACT.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-3 text-xs font-medium text-white transition-colors hover:border-white hover:bg-white/10"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>WhatsApp Studio</span>
                </a>
              </div>
            </StudioReveal>
          </div>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:col-span-6 lg:pl-12">
            <div>
              <h3 className="font-mono text-[11px] uppercase tracking-widest text-white/50">
                DIRECT STUDIO LINE
              </h3>
              <ul className="mt-4 space-y-3 text-sm">
                <li>
                  <a
                    href={STUDIO_CONTACT.telHref}
                    className="inline-flex items-center gap-2.5 text-white hover:text-[#5C8EFF]"
                  >
                    <Phone className="h-4 w-4 text-[#0044CC]" aria-hidden="true" />
                    <span>{STUDIO_CONTACT.phoneDisplay}</span>
                  </a>
                </li>
                <li className="inline-flex items-center gap-2.5 text-white/75">
                  <MapPin className="h-4 w-4 text-[#0044CC]" aria-hidden="true" />
                  <span>{STUDIO_CONTACT.location}</span>
                </li>
                <li className="font-mono text-xs text-white/55">{STUDIO_CONTACT.hours}</li>
              </ul>
            </div>

            <div>
              <h3 className="font-mono text-[11px] uppercase tracking-widest text-white/50">
                FOLLOW {STUDIO_CONTACT.handle.toUpperCase()}
              </h3>
              <ul className="mt-4 space-y-3 text-sm">
                <li>
                  <a
                    href={STUDIO_CONTACT.instagramHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-white/85 hover:text-white"
                  >
                    <Instagram className="h-4 w-4 text-[#5C8EFF]" aria-hidden="true" />
                    <span>Instagram · {STUDIO_CONTACT.handle}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={STUDIO_CONTACT.facebookHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white/70 hover:text-white"
                  >
                    Facebook · Glow On Wheels Studio
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-4 font-mono text-[11px] uppercase tracking-wider text-white/45 sm:flex-row sm:items-center">
          <div className="flex items-center gap-2 text-white/80">
            <CrosshairMark className="h-4 w-4" />
            <span>GLOW ON WHEELS · LUXURY DETAILING STUDIO</span>
          </div>
          <p>© {new Date().getFullYear()} GLOW ON WHEELS · PREMIUM AUTO CARE</p>
        </div>
      </div>
    </footer>
  );
}

interface BookingModalProps {
  open: boolean;
  initialService: string;
  onClose: () => void;
}

export function BookingModal({ open, initialService, onClose }: BookingModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [vehicle, setVehicle] = useState('');
  const [service, setService] = useState(initialService || SERVICES[0].tag);
  const [date, setDate] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setService(initialService || SERVICES[0].tag);
  }, [initialService]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) {
      setSubmitted(false);
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  // Fallback for browsers without native closedby="any" light dismiss
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || 'closedBy' in HTMLDialogElement.prototype) return;

    let pressedOutside = false;
    const isOutside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return (
        e.clientX < r.left ||
        e.clientX > r.right ||
        e.clientY < r.top ||
        e.clientY > r.bottom
      );
    };

    const onDown = (e: PointerEvent) => {
      pressedOutside = isOutside(e);
    };
    const onUp = (e: PointerEvent) => {
      if (pressedOutside && isOutside(e)) dialog.close();
    };

    dialog.addEventListener('pointerdown', onDown);
    dialog.addEventListener('pointerup', onUp);
    return () => {
      dialog.removeEventListener('pointerdown', onDown);
      dialog.removeEventListener('pointerup', onUp);
    };
  }, []);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.checkValidity()) {
      const firstInvalid = form.querySelector(':invalid') as HTMLElement | null;
      firstInvalid?.focus();
      return;
    }
    setSubmitted(true);
  };

  const whatsappSummaryHref = `https://wa.me/917988868968?text=${encodeURIComponent(
    `Hi Glow On Wheels! Appointment Request:\nName: ${name}\nPhone: ${phone}\nVehicle: ${vehicle}\nService: ${service}\nPreferred Date: ${date || 'Flexible'}`
  )}`;

  return (
    <dialog
      ref={dialogRef}
      closedby="any"
      aria-labelledby={titleId}
      onClose={onClose}
      className="studio-dialog m-auto w-[min(94vw,560px)] rounded-[28px] bg-white p-6 text-[#111214] shadow-2xl sm:p-8"
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-medium uppercase tracking-widest text-[#0044CC]">
            <CrosshairMark className="h-3.5 w-3.5" />
            <span>GLOW ON WHEELS · STUDIO BAY</span>
          </span>
          <h1 id={titleId} className="mt-1.5 text-2xl font-semibold tracking-tight">
            {submitted ? 'Slot Request Confirmed' : 'Book Your Studio Detail'}
          </h1>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close booking dialog"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#EAEDF2] text-[#111214] hover:bg-[#DDE2EA] cursor-pointer"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {submitted ? (
        <div className="mt-6 rounded-2xl bg-[#EAEDF2] p-6" role="status" aria-live="polite">
          <div className="flex items-center gap-3 text-[#0044CC]">
            <CheckCircle2 className="h-6 w-6 shrink-0" aria-hidden="true" />
            <p className="text-base font-semibold text-[#111214]">
              Thank you, {name}! Your bay slot is queued.
            </p>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-[#4B515C]">
            We&apos;ve prepared your booking summary for <strong>{vehicle}</strong> ({service}).
            Send directly via WhatsApp or call us at{' '}
            <a href={STUDIO_CONTACT.telHref} className="font-semibold text-[#0044CC] underline">
              {STUDIO_CONTACT.phoneDisplay}
            </a>{' '}
            to lock in exact drop-off timing.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={whatsappSummaryHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#0044CC] px-5 py-3 text-xs font-semibold text-white hover:bg-[#0037A8]"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>Confirm on WhatsApp</span>
            </a>
            <button
              type="button"
              onClick={onClose}
              className="rounded-full border border-[#111214]/15 bg-white px-5 py-3 text-xs font-semibold text-[#111214] hover:bg-[#F7F8FA] cursor-pointer"
            >
              Done
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
          <div>
            <label htmlFor="bk-name" className="block text-xs font-semibold text-[#111214]">
              Full Name <span aria-hidden="true" className="text-[#0044CC]">*</span>
            </label>
            <input
              id="bk-name"
              name="name"
              type="text"
              required
              autoFocus
              autoComplete="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Harpreet Singh"
              className="studio-input mt-1.5 w-full rounded-xl border border-[#111214]/15 bg-[#F8F9FB] px-4 py-3 text-base text-[#111214] focus:outline-2 focus:outline-[#0044CC]"
            />
            <p className="studio-error-msg mt-1 hidden items-center gap-1 text-xs text-[#d93025]">
              Please enter your full name.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="bk-phone" className="block text-xs font-semibold text-[#111214]">
                Phone / WhatsApp <span aria-hidden="true" className="text-[#0044CC]">*</span>
              </label>
              <input
                id="bk-phone"
                name="phone"
                type="tel"
                inputMode="tel"
                required
                pattern="[0-9+\s\-]{10,15}"
                autoComplete="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+91 98XXX XXXXX"
                className="studio-input mt-1.5 w-full rounded-xl border border-[#111214]/15 bg-[#F8F9FB] px-4 py-3 text-base text-[#111214] focus:outline-2 focus:outline-[#0044CC]"
              />
              <p className="studio-error-msg mt-1 hidden items-center gap-1 text-xs text-[#d93025]">
                Enter a valid 10-digit phone number.
              </p>
            </div>

            <div>
              <label htmlFor="bk-date" className="block text-xs font-semibold text-[#111214]">
                Preferred Date
              </label>
              <input
                id="bk-date"
                name="date"
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="studio-input mt-1.5 w-full rounded-xl border border-[#111214]/15 bg-[#F8F9FB] px-4 py-3 text-base text-[#111214] focus:outline-2 focus:outline-[#0044CC]"
              />
            </div>
          </div>

          <div>
            <label htmlFor="bk-vehicle" className="block text-xs font-semibold text-[#111214]">
              Car Make &amp; Model <span aria-hidden="true" className="text-[#0044CC]">*</span>
            </label>
            <input
              id="bk-vehicle"
              name="vehicle"
              type="text"
              required
              value={vehicle}
              onChange={(e) => setVehicle(e.target.value)}
              placeholder="e.g. BMW 530d / Ford Endeavour / Pajero"
              className="studio-input mt-1.5 w-full rounded-xl border border-[#111214]/15 bg-[#F8F9FB] px-4 py-3 text-base text-[#111214] focus:outline-2 focus:outline-[#0044CC]"
            />
            <p className="studio-error-msg mt-1 hidden items-center gap-1 text-xs text-[#d93025]">
              Please specify your vehicle model.
            </p>
          </div>

          <div>
            <label htmlFor="bk-service" className="block text-xs font-semibold text-[#111214]">
              Detailing Package
            </label>
            <select
              id="bk-service"
              name="service"
              value={service}
              onChange={(e) => setService(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-[#111214]/15 bg-[#F8F9FB] px-4 py-3 text-base text-[#111214] focus:outline-2 focus:outline-[#0044CC]"
            >
              {SERVICES.map((svc) => (
                <option key={svc.id} value={svc.tag}>
                  {svc.tag} — {svc.subtitle} ({svc.startingPrice}+)
                </option>
              ))}
              <option value="9H Ceramic Studio Shield">9H Ceramic Studio Shield</option>
              <option value="TPU PPF & Total Armor">TPU PPF &amp; Total Armor</option>
            </select>
          </div>

          <div className="pt-2 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <span className="font-mono text-[11px] text-[#6B7280]">
              OR CALL: {STUDIO_CONTACT.phoneDisplay}
            </span>
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#0044CC] px-6 py-3.5 text-sm font-semibold text-white shadow-md transition-colors hover:bg-[#0037A8] cursor-pointer"
            >
              <CalendarCheck className="h-4 w-4" aria-hidden="true" />
              <span>Request Studio Slot</span>
            </button>
          </div>
        </form>
      )}
    </dialog>
  );
}
