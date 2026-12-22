"use client";
import { useId } from "react";
// Recognizable Instagram glyph (lucide-react no longer ships brand icons):
// rounded-square outline, lens circle and flash dot over the brand gradient.
export function InstagramIcon({ size = 20 }: { size?: number }) {
  const id = "ig-" + useId().replaceAll(":", "");
  const stroke = `url(#${id})`;
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id={id} x1="0" y1="24" x2="24" y2="0">
          <stop offset="0" stopColor="#feda75" />
          <stop offset="0.35" stopColor="#fa7e1e" />
          <stop offset="0.6" stopColor="#d62976" />
          <stop offset="0.85" stopColor="#962fbf" />
          <stop offset="1" stopColor="#4f5bd5" />
        </linearGradient>
      </defs>
      <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" stroke={stroke} strokeWidth="2.2" />
      <circle cx="12" cy="12" r="4.4" stroke={stroke} strokeWidth="2.2" />
      <circle cx="17.4" cy="6.6" r="1.5" fill={stroke} />
    </svg>
  );
}
