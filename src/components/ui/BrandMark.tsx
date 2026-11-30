interface BrandMarkProps {
  size?: number;
  className?: string;
}

export function BrandMark({ size = 40, className = '' }: BrandMarkProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      aria-hidden="true"
      className={className}
    >
      <rect width="64" height="64" rx="14" fill="#5E1A2A" />
      <rect
        x="2"
        y="2"
        width="60"
        height="60"
        rx="12"
        fill="none"
        stroke="#C9A24A"
        strokeOpacity="0.6"
        strokeWidth="1.5"
      />
      <text
        x="32"
        y="42"
        textAnchor="middle"
        fill="#C9A24A"
        fontFamily="'Lora', Georgia, 'Times New Roman', serif"
        fontSize="28"
        fontWeight="700"
        letterSpacing="1.5"
      >
        JD
      </text>
    </svg>
  );
}
