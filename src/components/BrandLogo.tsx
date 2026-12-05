interface BrandLogoProps {
  className?: string;
}

function Cube({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      {/* top face */}
      <path d="M0 -9 L9 -4.5 L0 0 L-9 -4.5 Z" fill="url(#logo-top)" stroke="rgba(255,255,255,.85)" strokeWidth=".8" strokeLinejoin="round" />
      <path d="M0 -6.2 L5.5 -3.6 L0 -1 L-5.5 -3.6 Z" fill="#0b1120" opacity=".65" />
      {/* left face */}
      <path d="M-9 -4.5 L0 0 L0 9 L-9 4.5 Z" fill="url(#logo-left)" stroke="rgba(255,255,255,.7)" strokeWidth=".8" strokeLinejoin="round" />
      <path d="M-6.2 -3.1 L-2.2 -1 L-2.2 6.2 L-6.2 4.1 Z" fill="#0b1120" opacity=".55" />
      {/* right face */}
      <path d="M0 0 L9 -4.5 L9 4.5 L0 9 Z" fill="url(#logo-right)" stroke="rgba(255,255,255,.6)" strokeWidth=".8" strokeLinejoin="round" />
      <path d="M2.2 -1 L6.2 -3.1 L6.2 4.1 L2.2 6.2 Z" fill="#0b1120" opacity=".5" />
    </g>
  );
}

export default function BrandLogo({ className }: BrandLogoProps) {
  return (
    <svg className={className} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id="logo-border" x1="4" y1="4" x2="60" y2="60" gradientUnits="userSpaceOnUse">
          <stop stopColor="#6366F1" />
          <stop offset=".55" stopColor="#22D3EE" />
          <stop offset="1" stopColor="#A855F7" />
        </linearGradient>
        <linearGradient id="logo-top" x1="0" y1="-9" x2="0" y2="0" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FFFFFF" />
          <stop offset="1" stopColor="#A5D8FF" />
        </linearGradient>
        <linearGradient id="logo-left" x1="-9" y1="-4" x2="0" y2="9" gradientUnits="userSpaceOnUse">
          <stop stopColor="#93C5FD" />
          <stop offset="1" stopColor="#4F46E5" />
        </linearGradient>
        <linearGradient id="logo-right" x1="0" y1="0" x2="9" y2="9" gradientUnits="userSpaceOnUse">
          <stop stopColor="#22D3EE" />
          <stop offset="1" stopColor="#6366F1" />
        </linearGradient>
      </defs>
      <rect x="2.5" y="2.5" width="59" height="59" rx="16" fill="rgba(6,12,30,.25)" stroke="url(#logo-border)" strokeWidth="2" />
      <Cube x={32} y={21} />
      <Cube x={21} y={38} />
      <Cube x={43} y={38} />
    </svg>
  );
}
