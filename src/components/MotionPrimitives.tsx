import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type HTMLMotionProps,
} from 'motion/react';
import { useRef, type MouseEvent, type ReactNode } from 'react';

export const STUDIO_EASE = [0.22, 1, 0.36, 1] as const;

export const STUDIO_SPRING = {
  type: 'spring' as const,
  stiffness: 320,
  damping: 24,
  mass: 1,
};

export const SNAPPY_SPRING = {
  type: 'spring' as const,
  stiffness: 420,
  damping: 22,
};

interface RevealProps extends HTMLMotionProps<'div'> {
  children: ReactNode;
  delay?: number;
  yOffset?: number;
  className?: string;
}

export function StudioReveal({
  children,
  delay = 0,
  yOffset = 24,
  className = '',
  ...rest
}: RevealProps) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: yOffset }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.65, delay, ease: STUDIO_EASE }}
      className={className}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

interface HeroFadeUpProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

export function HeroFadeUp({ children, delay = 0, className = '' }: HeroFadeUpProps) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.75, delay, ease: STUDIO_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface MagneticButtonProps {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
  ariaLabel?: string;
  href?: string;
}

export function MagneticPill({
  children,
  className = '',
  onClick,
  type = 'button',
  ariaLabel,
  href,
}: MagneticButtonProps) {
  const shouldReduceMotion = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 300, damping: 20 });
  const springY = useSpring(y, { stiffness: 300, damping: 20 });

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (shouldReduceMotion || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    x.set(dx * 0.16);
    y.set(dy * 0.16);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const content = href ? (
    <motion.a
      href={href}
      aria-label={ariaLabel}
      whileHover={shouldReduceMotion ? undefined : { scale: 1.02 }}
      whileTap={shouldReduceMotion ? undefined : { scale: 0.96 }}
      transition={SNAPPY_SPRING}
      className={className}
    >
      {children}
    </motion.a>
  ) : (
    <motion.button
      type={type}
      onClick={onClick}
      aria-label={ariaLabel}
      whileHover={shouldReduceMotion ? undefined : { scale: 1.02 }}
      whileTap={shouldReduceMotion ? undefined : { scale: 0.96 }}
      transition={SNAPPY_SPRING}
      className={className}
    >
      {children}
    </motion.button>
  );

  return (
    <motion.div
      ref={ref}
      style={shouldReduceMotion ? undefined : { x: springX, y: springY }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="inline-flex"
    >
      {content}
    </motion.div>
  );
}

interface ParallaxFrameProps {
  children: ReactNode;
  className?: string;
  offsetRange?: [string, string];
}

export function ParallaxFrame({
  children,
  className = '',
  offsetRange = ['-4%', '4%'],
}: ParallaxFrameProps) {
  const shouldReduceMotion = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], offsetRange);

  return (
    <div ref={ref} className={`overflow-hidden ${className}`}>
      <motion.div
        style={shouldReduceMotion ? undefined : { y, willChange: 'transform' }}
        className="h-full w-full"
      >
        {children}
      </motion.div>
    </div>
  );
}
