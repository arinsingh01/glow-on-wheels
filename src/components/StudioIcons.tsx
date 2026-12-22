import type { SVGProps } from 'react';

export function CrosshairMark({ className = 'w-4 h-4', ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      aria-hidden="true"
      className={className}
      {...props}
    >
      <circle cx="12" cy="12" r="9" />
      <path d="M12 3v18M3 12h18" />
    </svg>
  );
}

export function TopCenterNotch({ fill = '#111214', className = 'w-24 h-4' }: { fill?: string; className?: string }) {
  return (
    <svg
      viewBox="0 0 120 20"
      fill="none"
      aria-hidden="true"
      className={className}
      preserveAspectRatio="none"
    >
      <path
        d="M0 0C14 0 18 18 32 18H88C102 18 106 0 120 0H0Z"
        fill={fill}
      />
    </svg>
  );
}

export function TopRightNotch({ fill = '#FFFFFF', className = 'w-16 h-16' }: { fill?: string; className?: string }) {
  return (
    <svg
      viewBox="0 0 72 72"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M0 0H72V72C72 56 64 52 46 52H36C24 52 20 44 20 32V22C20 8 12 0 0 0Z"
        fill={fill}
      />
    </svg>
  );
}
