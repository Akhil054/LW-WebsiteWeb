interface MonogramLogoProps {
  initials: string;
  hue: number;
  className?: string;
}

export const MonogramLogo = ({ initials, hue, className }: MonogramLogoProps) => (
  <svg viewBox="0 0 48 48" className={className ?? 'size-12'} aria-hidden="true" focusable="false">
    <rect width="48" height="48" rx="12" fill={`hsl(${hue} 65% 36%)`} />
    <circle cx="38" cy="10" r="14" fill={`hsl(${hue} 75% 55%)`} opacity="0.35" />
    <text
      x="24"
      y="30"
      textAnchor="middle"
      fill="#fff"
      fontFamily="var(--font-heading)"
      fontSize="17"
      fontWeight="800"
      letterSpacing="-0.5"
    >
      {initials}
    </text>
  </svg>
);
