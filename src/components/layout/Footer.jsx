import { useState } from 'react';
import { FaInstagram, FaLinkedin, FaDiscord, FaYoutube } from 'react-icons/fa';
import { FaXTwitter } from 'react-icons/fa6';
import { Link } from 'react-router-dom';
import { useDarkModeContext } from '../../context/DarkModeContext';
import eventConfig from '../../config/eventConfig';

const quickLinks = [
  {
    title: 'Explore',
    links: [
      { label: 'About', to: '/about' },
      { label: 'Districts (Tracks)', to: '/tracks' },
      { label: 'Eligibility & Crew Rules', to: '/eligibility' },
      { label: 'Heist Blueprint', to: '/schedule' },
      { label: 'Join the Crew', to: '/register' },
    ],
  },
  {
    title: 'Event & Syndicate',
    links: [
      { label: 'The Take (Prizes)', to: '/prizes' },
      { label: 'Judging Criteria', to: '/judging' },
      { label: 'Bosses & Fixers', to: '/team' },
      { label: 'Sponsors & Partners', to: '/sponsors' },
      { label: 'The Safehouse (Venue)', to: '/venue' },
    ],
  },
  {
    title: 'Support & Intel',
    links: [
      { label: 'Dispatch & Resources', to: '/updates' },
      { label: 'Heist Archives', to: '/past-editions' },
      { label: 'FAQs & Support', to: '/faq' },
      { label: 'Street Code & Rules', to: '/rules' },
    ],
  },
];

const socials = [
  { icon: FaInstagram, href: eventConfig.socials.instagram, label: 'Instagram' },
  { icon: FaLinkedin, href: eventConfig.socials.linkedin, label: 'LinkedIn' },
  { icon: FaXTwitter, href: eventConfig.socials.x, label: 'X (Twitter)' },
  { icon: FaDiscord, href: eventConfig.socials.discord, label: 'Discord' },
  { icon: FaYoutube, href: eventConfig.socials.youtube, label: 'YouTube' },
];

export default function Footer() {
  const { isDark } = useDarkModeContext();
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(newsletterEmail)) {
      setSubscribed(true);
      setNewsletterEmail('');
    }
  };

  return (
    <footer
      className={`border-t ${
        isDark ? 'bg-vice-dark-bg border-vice-pink/25 text-white' : 'bg-[#FFF5EE] border-pink-200 text-vice-black'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Brand column */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-3">
              <div className={`inline-block rounded-lg px-2.5 py-1.5 ${isDark ? 'bg-vice-dark-card border border-white/10' : 'bg-[#0A0614]'}`}>
                <img src={eventConfig.logo} alt={eventConfig.name} className="h-9 w-auto object-contain" />
              </div>
            </div>
            <p className={`text-sm mb-3 max-w-xs ${isDark ? 'text-vice-gray' : 'text-gray-600'}`}>
              {eventConfig.tagline}
            </p>

            {/* Institutional Hosts: UEM + IIC */}
            <div className="mb-4">
              <p className={`text-[11px] uppercase tracking-widest font-semibold mb-2 ${isDark ? 'text-vice-cyan' : 'text-vice-pink'}`}>
                Organized &amp; Backed By
              </p>
              <div className="inline-flex flex-wrap items-center gap-3 rounded-xl px-3.5 py-2.5 bg-[#0A0614] border border-white/10">
                <img
                  src={eventConfig.organizerLogo}
                  alt={eventConfig.organizer}
                  className="h-9 w-auto object-contain"
                />
                <span className="h-7 w-px bg-white/15" aria-hidden="true" />
                <img
                  src={eventConfig.councilLogo}
                  alt={eventConfig.councilName}
                  className="h-9 w-auto object-contain"
                />
              </div>
              <p className={`text-xs mt-2 ${isDark ? 'text-vice-gray' : 'text-gray-500'}`}>
                <strong className={isDark ? 'text-white' : 'text-vice-black'}>{eventConfig.organizer}</strong> • {eventConfig.councilName}
              </p>
            </div>

            {/* Social icons */}
            <div className="flex items-center gap-3 mb-4">
              {socials.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className={`p-2 rounded-full transition-colors ${
                    isDark ? 'text-vice-gray hover:text-vice-cyan hover:bg-vice-dark-surface' : 'text-gray-600 hover:text-vice-pink hover:bg-pink-100'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>

            {/* Contact email */}
            <p className={`text-sm ${isDark ? 'text-vice-gray' : 'text-gray-600'}`}>
              Dispatch:{' '}
              <a
                href={`mailto:${eventConfig.email}`}
                className={`underline font-medium ${isDark ? 'text-vice-cyan' : 'text-vice-pink'}`}
              >
                {eventConfig.email}
              </a>
            </p>

            {/* Newsletter */}
            <form onSubmit={handleSubscribe} className="mt-4">
              <p className={`text-sm font-medium mb-2 ${isDark ? 'text-white' : 'text-vice-black'}`}>
                Stay on the frequency
              </p>
              {subscribed ? (
                <p className="text-xs text-vice-green font-medium">Locked in! Watch your inbox for AceHack 6.0 dispatches.</p>
              ) : (
                <div className="flex gap-2 max-w-xs">
                  <input
                    type="email"
                    required
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    placeholder="your@email.com"
                    aria-label="Email for newsletter"
                    className={`flex-1 px-3 py-2 text-sm rounded-lg border transition-colors ${
                      isDark
                        ? 'bg-vice-dark-surface border-vice-dark-surface text-white placeholder-vice-gray focus:border-vice-cyan'
                        : 'bg-white border-pink-200 text-vice-black placeholder-gray-400 focus:border-vice-pink'
                    } focus:outline-none`}
                  />
                  <button
                    type="submit"
                    className="px-4 py-2 text-sm rounded-lg bg-gradient-to-r from-vice-pink to-vice-orange text-white font-semibold hover:brightness-110 transition-all"
                  >
                    Subscribe
                  </button>
                </div>
              )}
            </form>
          </div>

          {/* Quick link columns */}
          {quickLinks.map((col) => (
            <div key={col.title}>
              <h3 className={`font-semibold text-sm mb-3 ${isDark ? 'text-white' : 'text-vice-black'}`}>
                {col.title}
              </h3>
              <ul className="space-y-2">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.to}
                      className={`text-sm transition-colors ${
                        isDark ? 'text-vice-gray hover:text-vice-cyan' : 'text-gray-600 hover:text-vice-pink'
                      }`}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className={`mt-10 pt-6 border-t text-center text-xs space-y-2 ${isDark ? 'border-vice-dark-surface text-vice-gray' : 'border-pink-200 text-gray-600'}`}>
          <p>© 2027 {eventConfig.name} • {eventConfig.organizer} &amp; {eventConfig.councilName}. All rights reserved.</p>
          <p className="italic">
            Fan-inspired GTA 6 / Vice City theme celebrating AceHack&apos;s 6th edition. Not affiliated with or endorsed by Rockstar Games or Take-Two Interactive.
          </p>
          <div className="flex justify-center gap-4 mt-2">
            <Link to="/rules" className={`hover:underline ${isDark ? 'text-vice-gray hover:text-vice-cyan' : 'text-gray-600 hover:text-vice-pink'}`}>
              Privacy Policy
            </Link>
            <Link to="/rules" className={`hover:underline ${isDark ? 'text-vice-gray hover:text-vice-cyan' : 'text-gray-600 hover:text-vice-pink'}`}>
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
