// Hand-drawn strokes. Paths are deliberately a little wobbly.
type Props = { className?: string };

const stroke = {
  fill: "none",
  stroke: "currentColor",
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  pathLength: 1,
};

export function Underline({ className = "" }: Props) {
  return (
    <svg viewBox="0 0 300 24" preserveAspectRatio="none" aria-hidden="true" className={`draw ${className}`}>
      <path {...stroke} strokeWidth="4" d="M4 15c40-6 92-10 148-9 52 1 98 4 142 2M38 20c50-4 120-6 196-3" />
    </svg>
  );
}

export function Arrow({ className = "" }: Props) {
  return (
    <svg viewBox="0 0 120 80" aria-hidden="true" className={`draw ${className}`}>
      <path {...stroke} strokeWidth="2.5" d="M6 8c18 2 44 10 62 28 12 12 18 24 20 36M74 62l14 12 8-18" />
    </svg>
  );
}

export function Circle({ className = "" }: Props) {
  return (
    <svg viewBox="0 0 200 120" preserveAspectRatio="none" aria-hidden="true" className={`draw ${className}`}>
      <path
        {...stroke}
        strokeWidth="3"
        d="M150 14C112 2 46 6 20 34 0 56 12 92 60 106c48 14 112 6 128-26 14-28-8-58-58-68-30-6-62-2-84 6"
      />
    </svg>
  );
}

export function Squiggle({ className = "" }: Props) {
  return (
    <svg viewBox="0 0 120 20" aria-hidden="true" className={`draw ${className}`}>
      <path {...stroke} strokeWidth="3" d="M3 12c8-8 14-8 20 0s12 8 20 0 14-8 20 0 12 8 20 0 14-8 20 0 10 6 14 2" />
    </svg>
  );
}

export function Star({ className = "" }: Props) {
  return (
    <svg viewBox="0 0 40 40" aria-hidden="true" className={`draw ${className}`}>
      <path {...stroke} strokeWidth="2.5" d="M20 4c1 8 2 13 4 15 3 2 8 2 13 2-6 1-10 2-12 4s-3 7-5 13c-1-6-2-10-4-12s-7-3-13-4c6-1 10-2 12-4s3-7 5-14Z" />
    </svg>
  );
}
