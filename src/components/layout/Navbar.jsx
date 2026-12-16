import { useState, useEffect, useRef } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { HiMenu, HiX, HiChevronDown } from 'react-icons/hi';
import DarkModeToggle from '../ui/DarkModeToggle';
import { useDarkModeContext } from '../../context/DarkModeContext';
import eventConfig from '../../config/eventConfig';

const primaryLinks = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/tracks', label: 'Districts' },
  { to: '/schedule', label: 'Heist Blueprint' },
  { to: '/prizes', label: 'The Take' },
  { to: '/team', label: 'Syndicate' },
];

const moreLinks = [
  { to: '/eligibility', label: 'Eligibility & Crew Rules' },
  { to: '/judging', label: 'Judging Criteria' },
  { to: '/sponsors', label: 'Sponsors & Partners' },
  { to: '/venue', label: 'The Safehouse (Venue)' },
  { to: '/rules', label: 'Street Code & Rules' },
  { to: '/faq', label: 'FAQs & Support' },
  { to: '/updates', label: 'Dispatch & Resources' },
  { to: '/past-editions', label: 'Heist Archives' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const moreRef = useRef(null);
  const { isDark } = useDarkModeContext();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (moreRef.current && !moreRef.current.contains(e.target)) {
        setMoreOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const navBg = isDark
    ? scrolled
      ? 'bg-vice-dark-bg/95 backdrop-blur-md border-b border-vice-pink/30 shadow-lg'
      : 'bg-vice-dark-bg/85 backdrop-blur-md border-b border-white/10'
    : scrolled
      ? 'bg-white/95 backdrop-blur-md border-b border-pink-200 shadow-sm'
      : 'bg-white/90 backdrop-blur-md border-b border-pink-100';

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${navBg}`}>
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" aria-label="Main navigation">
        <div className="flex items-center justify-between h-16">
          {/* Official AceHack 6.0 Logo */}
          <Link to="/" className="flex items-center gap-2.5 shrink-0" aria-label={`${eventConfig.name} Home`}>
            <div
              className={`rounded-lg px-2 py-1 transition-colors ${
                isDark ? 'bg-transparent' : 'bg-[#0A0614] shadow-sm'
              }`}
            >
              <img
                src={eventConfig.logo}
                alt={eventConfig.name}
                className="h-8 sm:h-9 w-auto object-contain"
              />
            </div>
          </Link>

          {/* Desktop links */}
          <div className="hidden lg:flex items-center gap-1">
            {primaryLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  `px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                    isActive
                      ? isDark
                        ? 'text-vice-cyan bg-vice-dark-surface'
                        : 'text-vice-pink bg-pink-50'
                      : isDark
                        ? 'text-vice-gray hover:text-white hover:bg-vice-dark-surface'
                        : 'text-gray-700 hover:text-vice-black hover:bg-pink-50/70'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}

            {/* More Dropdown */}
            <div className="relative" ref={moreRef}>
              <button
                type="button"
                onClick={() => setMoreOpen((o) => !o)}
                aria-expanded={moreOpen}
                aria-haspopup="true"
                className={`inline-flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  isDark
                    ? 'text-vice-gray hover:text-white hover:bg-vice-dark-surface'
                    : 'text-gray-700 hover:text-vice-black hover:bg-pink-50/70'
                }`}
              >
                More
                <HiChevronDown className={`w-4 h-4 transition-transform ${moreOpen ? 'rotate-180' : ''}`} />
              </button>

              {moreOpen && (
                <div
                  className={`absolute right-0 mt-2 w-60 rounded-xl border shadow-xl py-2 z-50 ${
                    isDark ? 'bg-vice-dark-card border-vice-pink/30' : 'bg-white border-pink-100'
                  }`}
                >
                  {moreLinks.map((link) => (
                    <NavLink
                      key={link.to}
                      to={link.to}
                      onClick={() => setMoreOpen(false)}
                      className={({ isActive }) =>
                        `block px-4 py-2 text-sm transition-colors ${
                          isActive
                            ? isDark
                              ? 'text-vice-cyan bg-vice-dark-surface font-semibold'
                              : 'text-vice-pink bg-pink-50 font-semibold'
                            : isDark
                              ? 'text-vice-gray hover:text-white hover:bg-vice-dark-surface'
                              : 'text-gray-700 hover:text-vice-black hover:bg-pink-50/70'
                        }`
                      }
                    >
                      {link.label}
                    </NavLink>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Right actions */}
          <div className="flex items-center gap-2">
            <DarkModeToggle />
            <Link
              to="/register"
              className="hidden sm:inline-flex items-center px-5 py-2 rounded-full bg-gradient-to-r from-vice-pink to-vice-orange text-white text-sm font-semibold hover:brightness-110 transition-all animate-neon-glow"
            >
              Join the Crew
            </Link>

            {/* Mobile hamburger */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className={`lg:hidden p-2 rounded-lg transition-colors ${
                isDark ? 'text-white hover:bg-vice-dark-surface' : 'text-vice-black hover:bg-pink-50'
              }`}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <HiX className="w-6 h-6" /> : <HiMenu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile backdrop */}
      <div
        className={`fixed inset-0 bg-black/60 z-40 lg:hidden transition-opacity duration-300 ${
          mobileOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
        onClick={() => setMobileOpen(false)}
        aria-hidden="true"
      />

      {/* Mobile drawer panel */}
      <div
        className={`fixed top-0 right-0 bottom-0 w-72 z-50 lg:hidden transform transition-transform duration-300 overflow-y-auto ${
          mobileOpen ? 'translate-x-0' : 'translate-x-full'
        } ${isDark ? 'bg-vice-dark-bg border-l border-vice-pink/30' : 'bg-white border-l border-pink-100'}`}
        role="dialog"
        aria-label="Mobile navigation"
      >
        <div className="flex items-center justify-between px-5 h-16 border-b border-white/10">
          <div className={`rounded-lg px-2 py-1 ${isDark ? '' : 'bg-[#0A0614]'}`}>
            <img src={eventConfig.logo} alt={eventConfig.name} className="h-7 w-auto object-contain" />
          </div>
          <button
            onClick={() => setMobileOpen(false)}
            className={`p-2 rounded-lg ${isDark ? 'text-white hover:bg-vice-dark-surface' : 'text-vice-black hover:bg-pink-50'}`}
            aria-label="Close navigation menu"
          >
            <HiX className="w-6 h-6" />
          </button>
        </div>

        <div className="p-4 space-y-1">
          {[...primaryLinks, ...moreLinks].map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) =>
                `block px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                  isActive
                    ? isDark
                      ? 'text-vice-cyan bg-vice-dark-surface'
                      : 'text-vice-pink bg-pink-50'
                    : isDark
                      ? 'text-vice-gray hover:text-white hover:bg-vice-dark-surface'
                      : 'text-gray-700 hover:text-vice-black hover:bg-pink-50/70'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
          <div className="pt-4">
            <Link
              to="/register"
              onClick={() => setMobileOpen(false)}
              className="block w-full text-center px-5 py-3 rounded-full bg-gradient-to-r from-vice-pink to-vice-orange text-white text-sm font-semibold"
            >
              ★ Join the Crew
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
