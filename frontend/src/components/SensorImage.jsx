const COLORS = ['#1d4ed8', '#0e7490', '#4338ca', '#0369a1', '#1e40af'];
// Illustrated industrial sensor used when a product has no uploaded photo
export default function SensorImage({ seed = 0, view = 'front', label = 'Industrial sensor' }) {
  const c = COLORS[Math.abs(seed) % COLORS.length], id = `g${seed}${view}`;
  return (
    <svg viewBox="0 0 320 220" className="sensor-img" role="img" aria-label={label}>
      <defs><linearGradient id={id} x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#f8fafc" /><stop offset=".5" stopColor="#cbd5e1" /><stop offset="1" stopColor="#64748b" /></linearGradient></defs>
      <rect width="320" height="220" fill="#eef3f9" />
      {view === 'side' ? (
        <g><circle cx="160" cy="110" r="70" fill={`url(#${id})`} stroke="#475569" strokeWidth="3" /><circle cx="160" cy="110" r="48" fill={c} /><circle cx="160" cy="110" r="30" fill="#e2e8f0" /><circle cx="160" cy="110" r="12" fill="#0f172a" /><circle cx="200" cy="70" r="5" fill="#22c55e" /></g>
      ) : (
        <g transform={view === 'top' ? 'rotate(-90 160 110) translate(0 0)' : ''}>
          <path d="M10 110H72" stroke="#111827" strokeWidth="9" strokeLinecap="round" />
          <rect x="70" y="85" width="125" height="50" rx="6" fill={`url(#${id})`} stroke="#475569" strokeWidth="2" />
          {[85, 95, 105, 115, 125, 135, 145].map(x => <line key={x} x1={x} y1="86" x2={x} y2="134" stroke="#94a3b8" strokeWidth="2" />)}
          <rect x="150" y="75" width="20" height="70" rx="3" fill="#94a3b8" stroke="#475569" strokeWidth="2" />
          <rect x="195" y="88" width="45" height="44" rx="8" fill={c} /><rect x="240" y="93" width="12" height="34" rx="3" fill="#e2e8f0" />
          <circle cx="215" cy="98" r="4" fill="#22c55e" />
          <path d="M262 90a30 30 0 0 1 0 40M274 78a48 48 0 0 1 0 64" stroke={c} strokeWidth="3" fill="none" opacity=".5" strokeLinecap="round" />
        </g>
      )}
    </svg>
  );
}
