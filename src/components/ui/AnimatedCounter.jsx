import { useState, useEffect } from 'react';
import useInView from '../../hooks/useInView';
import { useDarkModeContext } from '../../context/DarkModeContext';

export default function AnimatedCounter({
  end,
  duration = 2000,
  prefix = '',
  suffix = '',
}) {
  const [ref, isInView] = useInView();
  const [count, setCount] = useState(0);
  const { isDark } = useDarkModeContext();

  const numericEnd = typeof end === 'string' ? parseInt(end.replace(/[^0-9]/g, ''), 10) || 0 : end;
  const trailingSuffix = typeof end === 'string' ? end.replace(/[0-9,]/g, '') : '';

  useEffect(() => {
    if (!isInView) return;
    const startTime = performance.now();

    const step = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * numericEnd));
      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        setCount(numericEnd);
      }
    };

    requestAnimationFrame(step);
  }, [isInView, numericEnd, duration]);

  return (
    <span
      ref={ref}
      className={`font-vice text-3xl sm:text-4xl tracking-wider ${isDark ? 'text-vice-gold' : 'text-vice-pink'}`}
    >
      {prefix}
      {count.toLocaleString()}
      {trailingSuffix || suffix}
    </span>
  );
}
