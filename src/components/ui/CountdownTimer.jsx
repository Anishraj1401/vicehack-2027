import useCountdown from '../../hooks/useCountdown';
import { useDarkModeContext } from '../../context/DarkModeContext';

export default function CountdownTimer({ targetDate, label }) {
  const { days, hours, minutes, seconds, isExpired } = useCountdown(targetDate);
  const { isDark } = useDarkModeContext();

  if (isExpired) {
    return (
      <div className="text-center" role="timer" aria-live="polite">
        {label && <p className="font-tech text-xs uppercase tracking-widest mb-2 text-vice-cyan">{label}</p>}
        <p className="font-vice text-2xl tracking-wider text-vice-gold">HEIST IS LIVE!</p>
      </div>
    );
  }

  const blocks = [
    { value: days, unit: 'Days' },
    { value: hours, unit: 'Hours' },
    { value: minutes, unit: 'Min' },
    { value: seconds, unit: 'Sec' },
  ];

  return (
    <div className="text-center" role="timer" aria-live="polite" aria-label={label || 'Countdown timer'}>
      {label && (
        <p className="font-tech text-xs uppercase tracking-widest mb-4 text-vice-gold font-bold">
          {label}
        </p>
      )}
      <div className="flex justify-center gap-3 sm:gap-4">
        {blocks.map(({ value, unit }) => (
          <div
            key={unit}
            className={`flex flex-col items-center rounded-xl px-3 py-3 sm:px-5 sm:py-4 min-w-[64px] sm:min-w-[84px] backdrop-blur-md ${
              isDark
                ? 'bg-vice-dark-card/90 border border-vice-pink/40 shadow-[0_0_20px_rgba(255,46,147,0.18)]'
                : 'bg-white/90 border border-pink-200 shadow-md'
            }`}
          >
            <span className={`font-vice text-3xl sm:text-4xl leading-none ${isDark ? 'text-vice-cyan' : 'text-vice-pink'}`}>
              {String(value).padStart(2, '0')}
            </span>
            <span className={`text-[10px] sm:text-xs mt-1.5 uppercase tracking-widest font-semibold ${isDark ? 'text-vice-gray' : 'text-gray-500'}`}>
              {unit}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
