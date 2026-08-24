export function BuildPattern() {
  // Blueprint / bracket grid — represents code & structure
  return (
    <svg viewBox="0 0 400 200" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
      <defs>
        <pattern id="build-grid" width="24" height="24" patternUnits="userSpaceOnUse">
          <path d="M24 0H0V24" fill="none" stroke="#c6ff3d" strokeOpacity="0.12" strokeWidth="1" />
        </pattern>
      </defs>
      <rect width="400" height="200" fill="url(#build-grid)" />
      <text x="60" y="120" fontFamily="monospace" fontSize="90" fill="#c6ff3d" fillOpacity="0.35">{"{"}</text>
      <text x="300" y="120" fontFamily="monospace" fontSize="90" fill="#c6ff3d" fillOpacity="0.35">{"}"}</text>
      <line x1="150" y1="70" x2="250" y2="70" stroke="#c6ff3d" strokeOpacity="0.25" strokeWidth="3" strokeLinecap="round" />
      <line x1="150" y1="100" x2="220" y2="100" stroke="#c6ff3d" strokeOpacity="0.25" strokeWidth="3" strokeLinecap="round" />
      <line x1="150" y1="130" x2="240" y2="130" stroke="#c6ff3d" strokeOpacity="0.25" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

export function AutomatePattern() {
  // Flowing connected nodes — represents workflow/automation
  return (
    <svg viewBox="0 0 400 200" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
      <g stroke="#c6ff3d" strokeOpacity="0.3" strokeWidth="2" fill="none">
        <path d="M20 100 H100 L140 60 H220 L260 140 H340 L380 100" />
      </g>
      {[20, 100, 140, 220, 260, 340, 380].map((x, i) => (
        <circle
          key={x}
          cx={x}
          cy={i % 2 === 0 ? 100 : i === 1 ? 100 : i === 2 ? 60 : i === 4 ? 140 : 100}
          r={i === 3 ? 7 : 4}
          fill="#c6ff3d"
          fillOpacity={i === 3 ? 0.9 : 0.4}
        />
      ))}
    </svg>
  );
}

export function ConnectPattern() {
  // Network mesh — represents connectivity
  return (
    <svg viewBox="0 0 400 200" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
      <g stroke="#c6ff3d" strokeOpacity="0.22" strokeWidth="1.5">
        <line x1="60" y1="40" x2="180" y2="90" />
        <line x1="180" y1="90" x2="320" y2="50" />
        <line x1="180" y1="90" x2="240" y2="160" />
        <line x1="60" y1="40" x2="90" y2="150" />
        <line x1="90" y1="150" x2="240" y2="160" />
        <line x1="320" y1="50" x2="360" y2="130" />
        <line x1="240" y1="160" x2="360" y2="130" />
      </g>
      {[[60,40],[180,90],[320,50],[90,150],[240,160],[360,130]].map(([x,y], i) => (
        <circle key={i} cx={x} cy={y} r={i === 1 ? 7 : 4} fill="#c6ff3d" fillOpacity={i === 1 ? 0.9 : 0.45} />
      ))}
    </svg>
  );
}

export function ManagePattern() {
  // Radar/monitoring rings — represents oversight & monitoring
  return (
    <svg viewBox="0 0 400 200" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
      <g fill="none" stroke="#c6ff3d">
        <circle cx="200" cy="100" r="30" strokeOpacity="0.4" strokeWidth="2" />
        <circle cx="200" cy="100" r="55" strokeOpacity="0.25" strokeWidth="1.5" />
        <circle cx="200" cy="100" r="80" strokeOpacity="0.12" strokeWidth="1.5" />
      </g>
      <circle cx="200" cy="100" r="5" fill="#c6ff3d" fillOpacity="0.9" />
      <line x1="200" y1="100" x2="245" y2="70" stroke="#c6ff3d" strokeOpacity="0.5" strokeWidth="2" />
    </svg>
  );
}

export function IotPattern() {
  // Sensor pulse / waveform — represents sensing & data
  return (
    <svg viewBox="0 0 400 200" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
      <path
        d="M0 100 H120 L140 60 L160 140 L180 80 L200 100 H400"
        fill="none"
        stroke="#c6ff3d"
        strokeOpacity="0.35"
        strokeWidth="2.5"
      />
      <circle cx="140" cy="60" r="4" fill="#c6ff3d" fillOpacity="0.7" />
      <circle cx="160" cy="140" r="4" fill="#c6ff3d" fillOpacity="0.7" />
      <circle cx="320" cy="100" r="30" stroke="#c6ff3d" strokeOpacity="0.2" strokeWidth="1.5" fill="none" />
    </svg>
  );
}
