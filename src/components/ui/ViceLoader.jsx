import { useDarkModeContext } from '../../context/DarkModeContext';
import eventConfig from '../../config/eventConfig';

export default function ViceLoader() {
  const { isDark } = useDarkModeContext();

  return (
    <div
      className={`fixed inset-0 z-[9999] flex flex-col items-center justify-center transition-opacity duration-300 ${
        isDark ? 'bg-vice-dark-bg' : 'bg-[#0A0614]'
      }`}
      role="status"
      aria-label="Loading AceHack 6.0"
    >
      <div className="relative flex items-center justify-center w-28 h-28">
        <svg
          className="w-28 h-28 animate-radar-spin"
          viewBox="0 0 100 100"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="loaderRing" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FF2E93" />
              <stop offset="50%" stopColor="#FF7A38" />
              <stop offset="100%" stopColor="#00E5FF" />
            </linearGradient>
          </defs>
          <circle
            cx="50"
            cy="50"
            r="44"
            fill="none"
            stroke="url(#loaderRing)"
            strokeWidth="5"
            strokeDasharray="195 85"
            strokeLinecap="round"
          />
        </svg>

        <img
          src={eventConfig.logo}
          alt={eventConfig.name}
          className="w-20 h-auto object-contain absolute animate-pulse"
        />
      </div>

      {/* 6 Wanted Stars for Edition 6.0 */}
      <div className="flex items-center gap-1.5 mt-5" aria-hidden="true">
        {[0, 1, 2, 3, 4, 5].map((star) => (
          <span
            key={star}
            className="text-vice-gold text-sm animate-pulse"
            style={{ animationDelay: `${star * 0.12}s` }}
          >
            ★
          </span>
        ))}
      </div>

      <p className="font-vice text-xl tracking-widest mt-3 text-vice-cyan">
        LOADING ACEHACK 6.0...
      </p>
    </div>
  );
}
