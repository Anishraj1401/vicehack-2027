const colorMap = {
  pink: 'bg-pink-500/15 text-pink-400 border-pink-500/30',
  cyan: 'bg-cyan-500/15 text-cyan-300 border-cyan-400/30',
  orange: 'bg-orange-500/15 text-orange-300 border-orange-400/30',
  gold: 'bg-amber-400/20 text-amber-300 border-amber-400/35',
  green: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30',
  purple: 'bg-purple-500/15 text-purple-300 border-purple-500/30',
  gray: 'bg-slate-500/15 text-slate-300 border-slate-500/30',
  // Semantic aliases
  red: 'bg-pink-500/15 text-pink-400 border-pink-500/30',
  blue: 'bg-cyan-500/15 text-cyan-400 border-cyan-400/30',
  yellow: 'bg-amber-400/20 text-amber-400 border-amber-400/35',
};

const lightColorMap = {
  pink: 'bg-pink-100 text-pink-700 border-pink-200',
  cyan: 'bg-cyan-100 text-cyan-800 border-cyan-200',
  orange: 'bg-orange-100 text-orange-800 border-orange-200',
  gold: 'bg-amber-100 text-amber-800 border-amber-200',
  green: 'bg-emerald-100 text-emerald-700 border-emerald-200',
  purple: 'bg-purple-100 text-purple-700 border-purple-200',
  gray: 'bg-gray-100 text-gray-700 border-gray-200',
  red: 'bg-pink-100 text-pink-700 border-pink-200',
  blue: 'bg-cyan-100 text-cyan-800 border-cyan-200',
  yellow: 'bg-amber-100 text-amber-800 border-amber-200',
};

const sizeMap = {
  sm: 'px-2.5 py-0.5 text-[11px]',
  md: 'px-3 py-1 text-xs',
  lg: 'px-4 py-1.5 text-sm',
};

import { useDarkModeContext } from '../../context/DarkModeContext';

export default function Badge({ children, color = 'pink', size = 'md', className = '' }) {
  const { isDark } = useDarkModeContext();
  const palette = isDark ? colorMap : lightColorMap;

  return (
    <span
      className={`
        inline-flex items-center rounded-full border font-semibold
        ${palette[color] ?? palette.pink}
        ${sizeMap[size] ?? sizeMap.md}
        ${className}
      `.trim()}
    >
      {children}
    </span>
  );
}
