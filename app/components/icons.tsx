export function StarIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 1.5l2.9 6.62 7.2.66-5.45 4.8 1.64 7.06L12 16.9l-6.29 3.74 1.64-7.06-5.45-4.8 7.2-.66L12 1.5z" />
    </svg>
  );
}

export function WreathIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" fill="none" className={className} aria-hidden="true">
      <path
        d="M50 12c-16 8-24 24-24 40 0 18 10 30 24 36 14-6 24-18 24-36 0-16-8-32-24-40z"
        stroke="currentColor"
        strokeWidth="2.5"
      />
      <path
        d="M28 30c-4 10-6 20-4 34M72 30c4 10 6 20 4 34"
        stroke="currentColor"
        strokeWidth="1.5"
      />
    </svg>
  );
}

export function FlameIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 2c1 3-2 4-2 7 0 1.5 1 2.5 2 2.5s2-1 2-2.2c1.4 1.4 3 3.6 3 6.7 0 4-3.1 6-5 6s-5-2-5-6c0-2 .7-3.4 1.6-4.8-.4 1-.2 2 .6 2.6.9.6 1.9.2 2-.8.3-2.6-1.6-4-1.6-6.5 0-1.7.8-3.2 2.4-4.4z" />
    </svg>
  );
}

export function TankIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 240 100" fill="none" className={className} aria-hidden="true">
      <rect x="10" y="62" width="170" height="14" rx="2" fill="currentColor" opacity="0.9" />
      {Array.from({ length: 8 }).map((_, i) => (
        <circle key={i} cx={22 + i * 20} cy="76" r="9" fill="currentColor" />
      ))}
      <path
        d="M30 62 L34 40 Q36 34 44 34 H150 Q158 34 160 42 L166 62 Z"
        fill="currentColor"
      />
      <rect x="90" y="14" width="26" height="22" rx="2" fill="currentColor" />
      <rect x="112" y="21" width="90" height="7" rx="3" fill="currentColor" />
    </svg>
  );
}

export function MedalRibbon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 10" preserveAspectRatio="none" className={className} aria-hidden="true">
      <rect width="120" height="10" fill="currentColor" opacity="0.15" />
      <rect x="0" width="14" height="10" fill="currentColor" opacity="0.6" />
      <rect x="28" width="14" height="10" fill="currentColor" opacity="0.6" />
      <rect x="56" width="14" height="10" fill="currentColor" opacity="0.6" />
      <rect x="84" width="14" height="10" fill="currentColor" opacity="0.6" />
      <rect x="106" width="14" height="10" fill="currentColor" opacity="0.6" />
    </svg>
  );
}
