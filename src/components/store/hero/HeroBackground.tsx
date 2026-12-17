export default function HeroBackground({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" className={className} viewBox="0 0 2048 768" preserveAspectRatio="xMidYMid slice">
<defs>
<linearGradient id="hb-or" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#FB923C"/><stop offset="1" stopColor="#EA580C"/></linearGradient>
<radialGradient id="hb-glow" cx="0.8" cy="0.72" r="0.5"><stop offset="0" stopColor="#F97316" stopOpacity="0.4"/><stop offset="1" stopColor="#F97316" stopOpacity="0"/></radialGradient>
<radialGradient id="hb-left" cx="0.3" cy="0.45" r="0.6"><stop offset="0" stopColor="#ffffff" stopOpacity="0.05"/><stop offset="1" stopColor="#ffffff" stopOpacity="0"/></radialGradient>
<pattern id="hb-dots" width="14" height="14" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.6" fill="#ffffff" fillOpacity="0.3"/></pattern>
</defs>
<rect width="2048" height="768" fill="#0A0A0B"/>
<rect width="2048" height="768" fill="url(#hb-left)"/>
<polygon points="880,0 1330,0 1010,240 660,240" fill="#ffffff" fillOpacity="0.025"/>
<polygon points="0,430 560,0 780,0 0,600" fill="#ffffff" fillOpacity="0.02"/>
<polygon points="1250,768 1700,300 1800,300 1450,768" fill="#ffffff" fillOpacity="0.025"/>
<rect width="2048" height="768" fill="url(#hb-glow)"/>
<polygon points="0,0 190,0 0,205" fill="url(#hb-or)"/>
<polygon points="215,0 238,0 0,238 0,215" fill="#F97316" fillOpacity="0.85"/>
<polygon points="0,588 360,768 245,768 0,650" fill="url(#hb-or)"/>
<polygon points="0,672 150,768 116,768 0,698" fill="#F97316" fillOpacity="0.7"/>
<polygon points="2048,205 2048,330 1905,500 1815,500" fill="url(#hb-or)" fillOpacity="0.92"/>
<polygon points="2048,430 2048,540 1965,640 1895,640" fill="url(#hb-or)" fillOpacity="0.85"/>
<line x1="2048" y1="140" x2="1740" y2="520" stroke="#F97316" strokeOpacity="0.55" strokeWidth="3"/>
<line x1="1400" y1="768" x2="1700" y2="420" stroke="#F97316" strokeOpacity="0.3" strokeWidth="2"/>
<rect x="1850" y="22" width="190" height="84" fill="url(#hb-dots)" opacity="0.7"/>
<rect x="10" y="430" width="190" height="120" fill="url(#hb-dots)" opacity="0.5"/>
</svg>
  );
}
