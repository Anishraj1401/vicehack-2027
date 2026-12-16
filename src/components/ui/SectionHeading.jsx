import { useDarkModeContext } from '../../context/DarkModeContext';
import ViceStarIcon from './ViceStarIcon';

export default function SectionHeading({
  title,
  subtitle,
  centered = true,
  className = '',
}) {
  const { isDark } = useDarkModeContext();

  return (
    <div className={`mb-10 ${centered ? 'text-center' : ''} ${className}`}>
      <div className={`inline-flex items-center gap-3 mb-2 ${centered ? 'justify-center' : ''}`}>
        <ViceStarIcon className="w-6 h-6 shrink-0" isDark={isDark} />
        <h2
          className={`font-vice text-2xl sm:text-3xl tracking-wider uppercase ${
            isDark ? 'text-vice-cyan' : 'text-vice-pink'
          }`}
        >
          {title}
        </h2>
      </div>
      {subtitle && (
        <p className={`text-base sm:text-lg max-w-2xl ${centered ? 'mx-auto' : ''} ${isDark ? 'text-vice-gray' : 'text-gray-600'}`}>
          {subtitle}
        </p>
      )}
    </div>
  );
}
