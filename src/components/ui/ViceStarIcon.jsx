export default function ViceStarIcon({ className = 'w-6 h-6', isDark = true }) {
  return (
    <svg
      className={className}
      viewBox="0 0 100 100"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="viceStarGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FF2E93" />
          <stop offset="55%" stopColor="#FF7A38" />
          <stop offset="100%" stopColor="#00E5FF" />
        </linearGradient>
      </defs>
      <circle
        cx="50"
        cy="50"
        r="45"
        fill={isDark ? '#140D26' : '#FFFFFF'}
        stroke="url(#viceStarGrad)"
        strokeWidth="5"
      />
      <polygon
        points="50,18 59,39 82,42 65,57 70,80 50,68 30,80 35,57 18,42 41,39"
        fill="url(#viceStarGrad)"
      />
    </svg>
  );
}
