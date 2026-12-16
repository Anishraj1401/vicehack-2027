import { Link } from 'react-router-dom';
import { useDarkModeContext } from '../context/DarkModeContext';
import Button from '../components/ui/Button';
import ViceStarIcon from '../components/ui/ViceStarIcon';

export default function NotFound() {
  const { isDark } = useDarkModeContext();

  return (
    <section
      className={`relative min-h-[80vh] flex items-center justify-center overflow-hidden px-4 py-24 ${
        isDark ? 'bg-vice-dark-bg text-white' : 'bg-[#FFFBF7] text-vice-black'
      }`}
    >
      <img
        src="/images/scene-chase.jpg"
        alt=""
        aria-hidden="true"
        className={`absolute inset-0 w-full h-full object-cover object-center ${isDark ? 'opacity-15' : 'opacity-10'}`}
      />
      <div className="relative z-10 text-center max-w-lg mx-auto">
        <div className="flex justify-center mb-6">
          <ViceStarIcon className="w-24 h-24 animate-star-pulse" isDark={isDark} />
        </div>

        <h1 className="font-vice text-6xl sm:text-7xl tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-vice-pink via-vice-orange to-vice-cyan mb-2">
          404 — WASTED
        </h1>
        <p className="font-tech text-sm uppercase tracking-widest mb-4 text-vice-gold font-bold">
          Signal Lost Off the Leonida Radar
        </p>
        <p className={`text-base mb-8 ${isDark ? 'text-vice-gray' : 'text-gray-600'}`}>
          The route you tried to hit doesn&apos;t exist on this map. Fall back to the Safehouse and pick a valid District.
        </p>

        <div className="flex flex-wrap justify-center gap-4">
          <Link to="/">
            <Button variant="primary" size="lg">Back to Safehouse</Button>
          </Link>
          <Link to="/tracks">
            <Button variant="outline" size="lg">Explore Districts</Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
