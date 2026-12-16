import { HiSun, HiMoon } from 'react-icons/hi';
import { useDarkModeContext } from '../../context/DarkModeContext';

export default function DarkModeToggle({ className = '' }) {
  const { isDark, toggleDark } = useDarkModeContext();

  return (
    <button
      onClick={toggleDark}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      title={isDark ? 'Vice Daylight Mode' : 'Vice Midnight Mode'}
      className={`p-2 rounded-full transition-colors duration-200 ${
        isDark
          ? 'text-vice-gold hover:bg-vice-dark-surface'
          : 'text-vice-pink hover:bg-pink-100'
      } ${className}`}
    >
      {isDark ? <HiSun className="w-5 h-5" /> : <HiMoon className="w-5 h-5" />}
    </button>
  );
}
