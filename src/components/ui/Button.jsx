import { useDarkModeContext } from '../../context/DarkModeContext';

const variants = {
  primary: () =>
    'bg-gradient-to-r from-vice-pink to-vice-orange text-white hover:brightness-110 shadow-md hover:shadow-lg',
  secondary: () =>
    'bg-vice-cyan text-vice-black hover:bg-cyan-300 shadow-md hover:shadow-lg',
  outline: (isDark) =>
    isDark
      ? 'border-2 border-vice-cyan text-vice-cyan hover:bg-vice-cyan hover:text-vice-black'
      : 'border-2 border-vice-pink text-vice-pink hover:bg-vice-pink hover:text-white',
  ghost: (isDark) =>
    isDark
      ? 'text-vice-gray hover:text-white hover:bg-vice-dark-surface'
      : 'text-gray-700 hover:text-vice-black hover:bg-pink-50',
};

const sizes = {
  sm: 'px-4 py-1.5 text-sm',
  md: 'px-6 py-2.5 text-base',
  lg: 'px-8 py-3 text-lg',
};

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  href,
  className = '',
  ...rest
}) {
  const { isDark } = useDarkModeContext();

  const classes = `
    inline-flex items-center justify-center rounded-full font-semibold
    transition-all duration-200 focus-visible:outline-none focus-visible:ring-2
    focus-visible:ring-vice-cyan focus-visible:ring-offset-2
    ${variants[variant]?.(isDark) ?? variants.primary(isDark)}
    ${sizes[size] ?? sizes.md}
    ${className}
  `.trim();

  if (href) {
    return (
      <a href={href} className={classes} {...rest}>
        {children}
      </a>
    );
  }

  return (
    <button className={classes} {...rest}>
      {children}
    </button>
  );
}
