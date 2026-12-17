// Drawn approximation of the MW logo. Add public/hero/logo.png to replace it.
export default function MwLogo({ className }: { className?: string }) {
  const font = { fontFamily: "var(--font-jakarta), 'Arial Black', sans-serif" };
  return (
    <svg viewBox="0 0 300 230" fill="none" aria-hidden="true" className={className}>
      <defs>
        <linearGradient id="mw-or" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#EA580C" />
          <stop offset="1" stopColor="#FB923C" />
        </linearGradient>
        <linearGradient id="mw-wh" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset="1" stopColor="#C9CED6" />
        </linearGradient>
      </defs>
      <g transform="rotate(16 195 105)">
        <rect x="140" y="22" width="112" height="170" rx="22" stroke="#fff" strokeWidth="5" />
        <rect x="177" y="36" width="38" height="7" rx="3.5" fill="#fff" />
      </g>
      <text x="14" y="165" fontSize="128" fontWeight="900" fontStyle="italic" letterSpacing="-10" fill="url(#mw-wh)" style={font}>M</text>
      <text x="122" y="165" fontSize="128" fontWeight="900" fontStyle="italic" letterSpacing="-10" fill="url(#mw-or)" style={font}>W</text>
      <path d="M8 178C70 214 210 196 292 72C248 168 100 232 8 178Z" fill="url(#mw-or)" />
    </svg>
  );
}
