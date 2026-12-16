import useInView from '../../hooks/useInView';
import { useDarkModeContext } from '../../context/DarkModeContext';

export default function ProgressBar({ value = 0, label, color = 'bg-vice-pink' }) {
  const [ref, isInView] = useInView();
  const { isDark } = useDarkModeContext();
  const clamped = Math.min(100, Math.max(0, value));

  return (
    <div ref={ref} className="w-full">
      {label && (
        <div className="flex justify-between mb-1">
          <span className={`text-sm font-medium ${isDark ? 'text-white' : 'text-vice-black'}`}>{label}</span>
          <span className={`text-sm font-medium ${isDark ? 'text-vice-cyan' : 'text-gray-600'}`}>{clamped}%</span>
        </div>
      )}
      <div className={`w-full h-3 rounded-full overflow-hidden ${isDark ? 'bg-vice-dark-surface' : 'bg-pink-100'}`}>
        <div
          className={`h-full rounded-full transition-all duration-1000 ease-out ${color}`}
          style={{ width: isInView ? `${clamped}%` : '0%' }}
        />
      </div>
    </div>
  );
}
