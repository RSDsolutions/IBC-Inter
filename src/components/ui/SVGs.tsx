export const GeometricGrid = ({ className = "" }: { className?: string }) => (
  <div className={`absolute inset-0 w-full h-full bg-grid-pattern opacity-15 pointer-events-none ${className}`} />
);

export const DotMatrix = ({ className = "" }: { className?: string }) => (
  <svg className={`absolute inset-0 w-full h-full text-navy-border opacity-15 pointer-events-none ${className}`} xmlns="http://www.w3.org/2000/svg">
    <defs>
      <pattern id="dot-pattern" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
        <circle cx="2" cy="2" r="1.5" fill="currentColor" />
      </pattern>
    </defs>
    <rect x="0" y="0" width="100%" height="100%" fill="url(#dot-pattern)" />
  </svg>
);

export const ChartPlaceholder = ({ className = "" }: { className?: string }) => (
  <svg viewBox="0 0 400 300" className={`w-full h-full ${className}`} xmlns="http://www.w3.org/2000/svg">
    <rect width="400" height="300" fill="#1E293B" rx="12" />
    <path d="M50 250 L350 250 M50 250 L50 50" stroke="#334155" strokeWidth="2" fill="none" />
    <path d="M50 200 L100 220 L150 150 L200 170 L250 80 L350 40" stroke="#1D4ED8" strokeWidth="4" fill="none" strokeLinejoin="round" strokeLinecap="round" />
    <path d="M150 150 L200 170 L250 80 L350 40 L350 250 L150 250 Z" fill="url(#chart-blue-gradient)" opacity="0.1" />
    <circle cx="250" cy="80" r="6" fill="#38BDF8" />
    <circle cx="350" cy="40" r="6" fill="#38BDF8" />
    <defs>
      <linearGradient id="chart-blue-gradient" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#38BDF8" />
        <stop offset="100%" stopColor="#1E293B" />
      </linearGradient>
    </defs>
  </svg>
);

export const NetworkPlaceholder = ({ className = "" }: { className?: string }) => (
  <svg viewBox="0 0 400 300" className={`w-full h-full ${className}`} xmlns="http://www.w3.org/2000/svg">
    <rect width="400" height="300" fill="#1E293B" rx="12" />
    <circle cx="200" cy="150" r="40" stroke="#334155" strokeWidth="2" fill="none" />
    <circle cx="100" cy="100" r="20" stroke="#334155" strokeWidth="2" fill="none" />
    <circle cx="300" cy="100" r="20" stroke="#334155" strokeWidth="2" fill="none" />
    <circle cx="100" cy="200" r="20" stroke="#334155" strokeWidth="2" fill="none" />
    <circle cx="300" cy="200" r="20" stroke="#334155" strokeWidth="2" fill="none" />
    
    <path d="M117 110 L166 133 M283 110 L234 133 M117 190 L166 167 M283 190 L234 167 M100 120 L100 180 M300 120 L300 180" stroke="#334155" strokeWidth="2" fill="none" />
    
    <circle cx="200" cy="150" r="8" fill="#38BDF8" />
    <circle cx="100" cy="100" r="6" fill="#1D4ED8" />
    <circle cx="300" cy="100" r="6" fill="#1D4ED8" />
    <circle cx="100" cy="200" r="6" fill="#1D4ED8" />
    <circle cx="300" cy="200" r="6" fill="#1D4ED8" />
  </svg>
);

export const DocumentPlaceholder = ({ className = "" }: { className?: string }) => (
  <svg viewBox="0 0 400 300" className={`w-full h-full ${className}`} xmlns="http://www.w3.org/2000/svg">
    <rect width="400" height="300" fill="#1E293B" rx="12" />
    <rect x="120" y="40" width="160" height="220" fill="none" stroke="#334155" strokeWidth="2" rx="4" />
    <path d="M150 80 L250 80 M150 110 L250 110 M150 140 L220 140 M150 170 L250 170 M150 200 L200 200" stroke="#1D4ED8" strokeWidth="4" strokeLinecap="round" />
    <circle cx="260" cy="220" r="20" fill="#38BDF8" opacity="0.2" />
    <path d="M250 220 L270 200 L275 205 L255 225 Z" fill="#38BDF8" />
  </svg>
);

export const PersonPlaceholder = ({ className = "" }: { className?: string }) => (
  <svg viewBox="0 0 100 100" className={`w-full h-full ${className}`} xmlns="http://www.w3.org/2000/svg">
    <rect width="100" height="100" fill="#1E293B" />
    <circle cx="50" cy="35" r="18" fill="#334155" />
    <path d="M10 100 Q50 60 90 100" fill="#334155" />
  </svg>
);
