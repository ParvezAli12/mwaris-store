export default function Podium({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" className={className} viewBox="0 0 640 200" fill="none">
<defs>
<linearGradient id="pd-side" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#0A0A0B"/><stop offset="0.5" stopColor="#202126"/><stop offset="1" stopColor="#0A0A0B"/></linearGradient>
<linearGradient id="pd-top" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2B2C32"/><stop offset="1" stopColor="#0D0E10"/></linearGradient>
<filter id="pd-blur" x="-20%" y="-60%" width="140%" height="220%"><feGaussianBlur stdDeviation="9"/></filter>
</defs>
<ellipse cx="320" cy="168" rx="300" ry="28" fill="#F97316" fillOpacity="0.5" filter="url(#pd-blur)" className="animate-pulse-glow" style={{ transformBox: "fill-box", transformOrigin: "center" }}/>
<path d="M20 78V132A300 52 0 0 0 620 132V78Z" fill="url(#pd-side)"/>
<path d="M20 132A300 52 0 0 0 620 132" stroke="#F97316" strokeWidth="3"/>
<ellipse cx="320" cy="78" rx="300" ry="52" fill="url(#pd-top)"/>
<ellipse cx="320" cy="78" rx="300" ry="52" stroke="#F97316" strokeOpacity="0.9" strokeWidth="2"/>
<ellipse cx="320" cy="78" rx="266" ry="42" stroke="#F97316" strokeOpacity="0.3"/>
</svg>
  );
}
