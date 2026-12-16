import { useDarkModeContext } from '../../context/DarkModeContext';

export default function Card({
  children,
  className = '',
  hover = true,
  gradient,
  vice = false,
}) {
  const { isDark } = useDarkModeContext();

  const base = isDark
    ? 'bg-vice-dark-card border border-vice-dark-surface text-white'
    : 'bg-white border border-pink-100 text-vice-black shadow-sm';

  return (
    <div
      className={`
        rounded-2xl overflow-hidden
        ${base}
        ${hover ? 'card-hover' : ''}
        ${vice ? 'vice-border' : ''}
        ${className}
      `.trim()}
    >
      {gradient && !vice && (
        <div className={`h-1 bg-gradient-to-r ${gradient}`} />
      )}
      {children}
    </div>
  );
}
