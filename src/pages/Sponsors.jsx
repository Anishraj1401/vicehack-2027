import { useDarkModeContext } from '../context/DarkModeContext';
import config from '../config/eventConfig';
import SectionHeading from '../components/ui/SectionHeading';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';
import useInView from '../hooks/useInView';
import { HiExternalLink, HiMail, HiSparkles } from 'react-icons/hi';

const tierStyles = {
  title: {
    title: '5-Star Kingpin Tier — Title Sponsors',
    badge: 'gold',
    boxClass: 'h-32 text-3xl',
    cols: 'grid-cols-1 max-w-md mx-auto',
    gradient: 'from-vice-gold via-vice-orange to-vice-pink',
  },
  gold: {
    title: '4-Star Gold Sponsors',
    badge: 'orange',
    boxClass: 'h-24 text-2xl',
    cols: 'grid-cols-1 sm:grid-cols-2 max-w-3xl mx-auto',
    gradient: 'from-amber-400 to-vice-orange',
  },
  silver: {
    title: '3-Star Silver Sponsors',
    badge: 'cyan',
    boxClass: 'h-20 text-xl',
    cols: 'grid-cols-1 sm:grid-cols-3 max-w-4xl mx-auto',
    gradient: 'from-vice-cyan to-blue-500',
  },
  community: {
    title: 'Street Allies — Community Partners',
    badge: 'pink',
    boxClass: 'h-16 text-lg',
    cols: 'grid-cols-1 sm:grid-cols-3 max-w-4xl mx-auto',
    gradient: 'from-vice-pink to-purple-600',
  },
};

function SponsorTier({ tierKey, items }) {
  const { isDark } = useDarkModeContext();
  const style = tierStyles[tierKey];

  return (
    <div className="mb-16 last:mb-0">
      <div className="text-center mb-6">
        <Badge color={style.badge} size="md" className="mb-2">
          {style.title}
        </Badge>
      </div>
      <div className={`grid gap-6 ${style.cols}`}>
        {items.map((sponsor) => (
          <a
            key={sponsor.name}
            href={sponsor.url}
            target="_blank"
            rel="noopener noreferrer"
            className="block group focus:outline-none"
            aria-label={`Visit ${sponsor.name} (${sponsor.contribution})`}
          >
            <Card className="p-6 text-center h-full flex flex-col justify-between" gradient={style.gradient}>
              <div
                className={`rounded-xl flex items-center justify-center font-vice tracking-widest mb-4 transition-transform group-hover:scale-105 ${style.boxClass} ${
                  isDark
                    ? 'bg-vice-dark-surface text-white border border-white/10'
                    : 'bg-pink-50 text-vice-black border border-pink-100'
                }`}
              >
                {sponsor.logo ? (
                  <img src={sponsor.logo} alt={`${sponsor.name} logo`} className="max-h-14 object-contain" />
                ) : (
                  <span className="px-4 text-center">{sponsor.name}</span>
                )}
              </div>
              <div>
                <div className="flex items-center justify-center gap-1.5 mb-1">
                  <span className={`font-bold text-sm ${isDark ? 'text-white' : 'text-vice-black'}`}>
                    {sponsor.name}
                  </span>
                  <HiExternalLink className={`w-4 h-4 ${isDark ? 'text-vice-gray' : 'text-gray-400'}`} />
                </div>
                <p className={`text-xs ${isDark ? 'text-vice-cyan' : 'text-vice-pink'}`}>
                  {sponsor.contribution}
                </p>
              </div>
            </Card>
          </a>
        ))}
      </div>
    </div>
  );
}

export default function Sponsors() {
  const { isDark } = useDarkModeContext();
  const [ref, inView] = useInView();

  return (
    <>
      {/* Hero */}
      <section className="relative pt-28 pb-16 bg-gradient-to-br from-[#2B0938] via-[#170A2E] to-vice-dark-bg">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <h1 className="font-vice text-4xl sm:text-5xl text-white mb-3 tracking-wider">Hosts &amp; Sponsors</h1>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            {config.name} is hosted by {config.organizer} &amp; {config.councilName}, backed by visionary industry partners.
          </p>
        </div>
      </section>

      {/* Institutional Hosts */}
      <section className={`py-16 ${isDark ? 'bg-vice-dark-card' : 'bg-[#FFF5EE]'}`}>
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <SectionHeading title="Institutional Hosts" subtitle="The academic & innovation pillars powering AceHack 6.0" />
          <div className="grid sm:grid-cols-2 gap-6">
            <Card className="p-6 text-center" vice>
              <div className="rounded-xl px-5 py-4 bg-[#0A0614] border border-white/10 inline-flex items-center justify-center mb-4">
                <img src={config.organizerLogo} alt={config.organizer} className="h-16 w-auto object-contain" />
              </div>
              <h3 className={`font-bold text-base mb-1 ${isDark ? 'text-white' : 'text-vice-black'}`}>{config.organizer}</h3>
              <p className={`text-xs ${isDark ? 'text-vice-cyan' : 'text-vice-pink'}`}>Host University • {config.organizerTagline}</p>
            </Card>
            <Card className="p-6 text-center" vice>
              <div className="rounded-xl px-5 py-4 bg-[#0A0614] border border-white/10 inline-flex items-center justify-center mb-4">
                <img src={config.councilLogo} alt={config.councilName} className="h-16 w-auto object-contain" />
              </div>
              <h3 className={`font-bold text-base mb-1 ${isDark ? 'text-white' : 'text-vice-black'}`}>{config.councilName}</h3>
              <p className={`text-xs ${isDark ? 'text-vice-gold' : 'text-vice-pink'}`}>{config.councilSubtitle}</p>
            </Card>
          </div>
        </div>
      </section>

      {/* Tiers */}
      <section ref={ref} className={`py-20 ${isDark ? 'bg-vice-dark-bg' : 'bg-[#FFFBF7]'}`}>
        <div className={`max-w-6xl mx-auto px-4 sm:px-6 ${inView ? 'animate-slide-up' : 'opacity-0'}`}>
          <SectionHeading title="Sponsor Roster" subtitle="Explore the organizations fueling the 36-hour sprint" />
          <SponsorTier tierKey="title" items={config.sponsors.title} />
          <SponsorTier tierKey="gold" items={config.sponsors.gold} />
          <SponsorTier tierKey="silver" items={config.sponsors.silver} />
          <SponsorTier tierKey="community" items={config.sponsors.community} />
        </div>
      </section>

      {/* Become a Sponsor CTA */}
      <section className={`py-20 ${isDark ? 'bg-vice-dark-card' : 'bg-[#FFF5EE]'}`}>
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <Card className="p-8 sm:p-10" vice>
            <HiSparkles className={`w-10 h-10 mx-auto mb-4 ${isDark ? 'text-vice-gold' : 'text-vice-pink'}`} />
            <h2 className={`font-vice text-3xl sm:text-4xl tracking-wider mb-3 ${isDark ? 'text-vice-cyan' : 'text-vice-pink'}`}>
              Back AceHack 6.0
            </h2>
            <p className={`text-sm sm:text-base mb-6 leading-relaxed ${isDark ? 'text-vice-gray' : 'text-gray-600'}`}>
              Reach {config.stats.expectedParticipants} builders from {config.stats.colleges} colleges. Sponsor a Leonida
              District, host a live workshop, and recruit top-tier engineering talent.
            </p>
            <Button href={`mailto:${config.email}?subject=Sponsorship%20Inquiry%20-%20${encodeURIComponent(config.name)}`} variant="primary" size="lg">
              <HiMail className="w-5 h-5 mr-2" />
              Request Partner Deck
            </Button>
          </Card>
        </div>
      </section>
    </>
  );
}
