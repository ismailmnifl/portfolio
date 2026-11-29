import { useId } from "react";

export function LogoMark({ size = 36, className = "" }) {
  const uid = useId();
  const surfaceId = `im-matte-surface-${uid}`;
  const rimId = `im-matte-rim-${uid}`;
  const glyphId = `im-matte-glyph-${uid}`;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        {/* Matte Deep Obsidian-Plum Surface */}
        <linearGradient
          id={surfaceId}
          x1="32"
          y1="2"
          x2="32"
          y2="62"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#190A33" />
          <stop offset="100%" stopColor="#0B0318" />
        </linearGradient>

        {/* Subtle Apple-Style Top Edge Rim */}
        <linearGradient
          id={rimId}
          x1="32"
          y1="2"
          x2="32"
          y2="62"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#ECE6F8" stopOpacity="0.22" />
          <stop offset="45%" stopColor="#ECE6F8" stopOpacity="0.06" />
          <stop offset="100%" stopColor="#000000" stopOpacity="0.35" />
        </linearGradient>

        {/* Matte Satin Lavender Glyph */}
        <linearGradient
          id={glyphId}
          x1="32"
          y1="18"
          x2="32"
          y2="46"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#F2EEFB" />
          <stop offset="100%" stopColor="#BFB0E3" />
        </linearGradient>
      </defs>

      {/* Matte Squircle Base */}
      <rect
        x="2"
        y="2"
        width="60"
        height="60"
        rx="15"
        fill={`url(#${surfaceId})`}
      />

      {/* Hairline Anodized Border */}
      <rect
        x="2.75"
        y="2.75"
        width="58.5"
        height="58.5"
        rx="14.25"
        stroke={`url(#${rimId})`}
        strokeWidth="1.5"
      />

      {/* Minimalist "i" Dot (Focus / Node) */}
      <circle cx="17" cy="21" r="2.8" fill="#9D74F7" />

      {/* Minimalist "i" Pillar */}
      <path
        d="M17 29.5V42.5"
        stroke={`url(#${glyphId})`}
        strokeWidth="5.2"
        strokeLinecap="round"
      />

      {/* Sculpted Geometric "M" Arch */}
      <path
        d="M25.5 42.5V21.2L36.25 33.2L47 21.2V42.5"
        stroke={`url(#${glyphId})`}
        strokeWidth="5.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function Logo({
  size = 36,
  showText = true,
  className = "",
}) {
  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <LogoMark size={size} className="shrink-0" />

      {showText && (
        <span className="text-[15px] font-medium tracking-tight text-white/95">
          Ismail{" "}
          <span className="font-serif font-normal italic text-[#cbb6f8]">
            Mnifil
          </span>
        </span>
      )}
    </span>
  );
}