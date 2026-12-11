import type { SVGProps } from "react";

type P = SVGProps<SVGSVGElement>;

/** قبعة روسية (أوشانكا) — بدون أي علم */
export const Ushanka = (p: P) => (
  <svg viewBox="0 0 200 170" fill="none" {...p}>
    <defs>
      <linearGradient id="ush" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#dff3ff" />
        <stop offset="1" stopColor="#6aa7ff" />
      </linearGradient>
    </defs>
    <path
      d="M40 90c0-38 26-62 60-62s60 24 60 62v6H40z"
      fill="url(#ush)"
      fillOpacity=".18"
      stroke="url(#ush)"
      strokeWidth="3"
    />
    <path
      d="M34 92c-12 6-18 26-16 48 1 12 8 22 16 22 10 0 16-10 16-24V92zM166 92c12 6 18 26 16 48-1 12-8 22-16 22-10 0-16-10-16-24V92z"
      fill="url(#ush)"
      fillOpacity=".25"
      stroke="url(#ush)"
      strokeWidth="3"
      strokeLinejoin="round"
    />
    <path d="M34 96h132c0 10-6 16-14 16H48c-8 0-14-6-14-16z" fill="url(#ush)" fillOpacity=".4" stroke="url(#ush)" strokeWidth="3" />
    <path d="M52 112l6 10 6-10 6 10 6-10M92 112l6 10 6-10 6 10 6-10" stroke="url(#ush)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M100 28v30M78 36l8 24M122 36l-8 24" stroke="url(#ush)" strokeWidth="2" strokeOpacity=".6" />
    <path d="M100 34l5 8-5 8-5-8z" fill="#eaf6ff" />
  </svg>
);

/** بندقية صيد */
export const Rifle = (p: P) => (
  <svg viewBox="0 0 520 110" fill="none" {...p}>
    <defs>
      <linearGradient id="rf" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor="#6aa7ff" />
        <stop offset="1" stopColor="#dff3ff" />
      </linearGradient>
    </defs>
    {/* barrel */}
    <rect x="250" y="40" width="262" height="10" rx="3" fill="url(#rf)" fillOpacity=".5" stroke="url(#rf)" strokeWidth="2" />
    <rect x="500" y="34" width="14" height="22" rx="3" stroke="url(#rf)" strokeWidth="2" />
    <path d="M512 28v-6h4v6" stroke="url(#rf)" strokeWidth="2" />
    {/* scope */}
    <rect x="290" y="14" width="120" height="14" rx="7" fill="url(#rf)" fillOpacity=".35" stroke="url(#rf)" strokeWidth="2" />
    <circle cx="414" cy="21" r="9" stroke="url(#rf)" strokeWidth="2" />
    <path d="M312 28v12M388 28v12" stroke="url(#rf)" strokeWidth="2" />
    {/* receiver */}
    <path d="M190 36h112v22H190z" fill="url(#rf)" fillOpacity=".3" stroke="url(#rf)" strokeWidth="2" />
    <path d="M232 36v-8h30v8" stroke="url(#rf)" strokeWidth="2" />
    {/* wood stock */}
    <path
      d="M8 54c30-6 90-8 182-12v26c-38 2-60 10-70 24-4 6-12 8-20 6-30-8-70-14-92-12z"
      fill="url(#rf)"
      fillOpacity=".22"
      stroke="url(#rf)"
      strokeWidth="2"
      strokeLinejoin="round"
    />
    <path d="M250 50h110v10c-30 4-70 8-110 8z" fill="url(#rf)" fillOpacity=".22" stroke="url(#rf)" strokeWidth="2" />
    {/* trigger */}
    <path d="M214 58v10c0 8 12 8 12 0v-6" stroke="url(#rf)" strokeWidth="2" />
    <path d="M60 52c24-3 60-4 100-6" stroke="#eaf6ff" strokeOpacity=".35" strokeWidth="1.5" />
  </svg>
);

export const Crosshair = (p: P) => (
  <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" {...p}>
    <circle cx="32" cy="32" r="18" />
    <circle cx="32" cy="32" r="3" fill="currentColor" />
    <path d="M32 4v14M32 46v14M4 32h14M46 32h14" />
  </svg>
);

export const YouTube = (p: P) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...p}>
    <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8zM9.6 15.6V8.4l6.2 3.6z" />
  </svg>
);

export const TikTok = (p: P) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...p}>
    <path d="M19.6 6.7a5.6 5.6 0 0 1-3.4-1.9A5.6 5.6 0 0 1 14.8 1h-3.4v13.6a2.9 2.9 0 1 1-2-2.8V8.3a6.3 6.3 0 1 0 5.4 6.3V8.9a9 9 0 0 0 5.3 1.7z" />
  </svg>
);

export const Instagram = (p: P) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" {...p}>
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="1.2" fill="currentColor" stroke="none" />
  </svg>
);

export const Discord = (p: P) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...p}>
    <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028 14.09 14.09 0 0 0 1.226-1.994.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
  </svg>
);

export const Lock = (p: P) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" {...p}>
    <rect x="4" y="10" width="16" height="11" rx="3" />
    <path d="M8 10V7a4 4 0 0 1 8 0v3" />
  </svg>
);

export const Arrow = (p: P) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" {...p}>
    <path d="M19 12H5M11 6l-6 6 6 6" />
  </svg>
);
