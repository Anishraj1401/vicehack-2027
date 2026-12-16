import { Link } from 'react-router-dom';
import { useDarkModeContext } from '../context/DarkModeContext';
import config from '../config/eventConfig';
import CountdownTimer from '../components/ui/CountdownTimer';
import AnimatedCounter from '../components/ui/AnimatedCounter';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import SectionHeading from '../components/ui/SectionHeading';
import Badge from '../components/ui/Badge';
import useInView from '../hooks/useInView';
import {
  HiClock,
  HiGlobe,
  HiUserGroup,
  HiAcademicCap,
  HiCurrencyDollar,
  HiLocationMarker,
  HiArrowRight,
} from 'react-icons/hi';

function FloatingStar({ className, style }) {
  return (
    <svg
      className={`absolute animate-float opacity-20 ${className}`}
      style={style}
      viewBox="0 0 100 100"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <polygon
        points="50,10 61,36 89,39 68,57 74,85 50,70 26,85 32,57 11,39 39,36"
        fill="none"
        stroke="#00E5FF"
        strokeWidth="4"
      />
    </svg>
  );
}

function HeroSection() {
  const { isDark } = useDarkModeContext();

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#0A0614]">
      {/* Vice City Street Backdrop from Poster */}
      <img
        src={config.heroBgImage}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover object-center opacity-55"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#0A0614]/85 via-[#170A2E]/65 to-[#0A0614]" />
      <div className="absolute inset-0 vice-grid-bg opacity-50" />

      {/* Floating Wanted Stars */}
      <FloatingStar className="w-14 top-[14%] left-[6%]" style={{ animationDelay: '0s' }} />
      <FloatingStar className="w-20 top-[24%] right-[8%]" style={{ animationDelay: '1.8s' }} />
      <FloatingStar className="w-10 bottom-[26%] left-[14%]" style={{ animationDelay: '1s' }} />
      <FloatingStar className="w-16 bottom-[18%] right-[14%]" style={{ animationDelay: '2.8s' }} />

      <div className="relative z-10 text-center px-4 sm:px-6 max-w-5xl mx-auto pt-20 pb-20 w-full">
        {/* Official Poster-Style Top Lockup: AceHack 6.0 + UEM + IIC */}
        <div className="flex flex-wrap items-center justify-between gap-4 px-4 py-3 mb-8 rounded-2xl bg-[#0A0614]/75 backdrop-blur-md border border-white/15 animate-slide-up">
          <div className="flex items-center gap-3">
            <img
              src={config.logo}
              alt={config.name}
              className="h-10 sm:h-12 w-auto object-contain"
            />
            <span className="hidden sm:inline-block text-xs font-tech uppercase tracking-widest text-vice-gold border-l border-white/20 pl-3">
              6th Edition • GTA 6 Theme
            </span>
          </div>

          <div className="flex items-center gap-3 sm:gap-4 ml-auto">
            <img
              src={config.organizerLogo}
              alt={config.organizer}
              className="h-9 sm:h-11 w-auto object-contain"
            />
            <span className="h-7 w-px bg-white/20" aria-hidden="true" />
            <img
              src={config.councilLogo}
              alt={config.councilName}
              className="h-9 sm:h-11 w-auto object-contain"
            />
          </div>
        </div>

        {/* 6 Wanted Stars for Edition 6.0 */}
        <div className="flex justify-center gap-1.5 mb-4 animate-slide-up" aria-hidden="true">
          {[0, 1, 2, 3, 4, 5].map((s) => (
            <span key={s} className="text-vice-gold text-base drop-shadow-[0_0_8px_rgba(255,209,102,0.8)]">
              ★
            </span>
          ))}
        </div>

        {/* Event badge */}
        <Badge color="cyan" size="lg" className="mb-5 animate-slide-up">
          🌴 6th Edition National Hackathon — {config.hackathonDuration}
        </Badge>

        {/* Event name */}
        <h1 className="font-vice text-5xl sm:text-7xl md:text-8xl text-transparent bg-clip-text bg-gradient-to-r from-[#FF2E93] via-[#FF7A38] to-[#FFD166] mb-2 animate-slide-up tracking-wider leading-none drop-shadow-[0_4px_24px_rgba(255,46,147,0.45)]">
          {config.name}
        </h1>
        <p className="font-tech text-sm sm:text-base uppercase tracking-[0.3em] text-vice-cyan mb-5 animate-slide-up font-bold" style={{ animationDelay: '0.15s' }}>
          {config.subtitle}
        </p>

        {/* Tagline & Edition 6.0 x GTA 6 connection */}
        <p className="text-base sm:text-xl text-gray-200 mb-3 max-w-2xl mx-auto animate-slide-up" style={{ animationDelay: '0.25s' }}>
          {config.tagline}
        </p>
        <p className="text-xs sm:text-sm text-vice-gold/95 mb-8 max-w-2xl mx-auto animate-slide-up font-medium" style={{ animationDelay: '0.3s' }}>
          Hosted by {config.organizer} &amp; {config.councilName} — celebrating our 6th chapter with Vice City energy.
        </p>

        {/* Event details badges */}
        <div className="flex flex-wrap justify-center gap-3 mb-8 animate-slide-up" style={{ animationDelay: '0.35s' }}>
          <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm text-white text-sm border border-vice-cyan/30">
            <HiClock className="w-4 h-4 text-vice-cyan" />
            {new Date(config.eventStart).toLocaleDateString('en-IN', { month: 'short', day: 'numeric' })} —{' '}
            {new Date(config.eventEnd).toLocaleDateString('en-IN', { month: 'short', day: 'numeric', year: 'numeric' })}
          </span>
          <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm text-white text-sm border border-vice-pink/30">
            <HiLocationMarker className="w-4 h-4 text-vice-pink" />
            {config.format} — {config.venue.city}
          </span>
          <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm text-white text-sm border border-vice-gold/30">
            <HiUserGroup className="w-4 h-4 text-vice-gold" />
            Crews of {config.teamSize.min}–{config.teamSize.max}
          </span>
        </div>

        {/* Countdown */}
        <div className="mb-10 animate-slide-up" style={{ animationDelay: '0.45s' }}>
          <CountdownTimer targetDate={config.registrationDeadline} label="Crew Registration Locks In" />
        </div>

        {/* CTAs */}
        <div className="flex flex-wrap justify-center gap-4 animate-slide-up" style={{ animationDelay: '0.55s' }}>
          <Link to="/register">
            <Button variant="primary" size="lg" className="animate-neon-glow">
              ★ Join the Crew
            </Button>
          </Link>
          <a href="#about">
            <Button variant="outline" size="lg" className="border-vice-cyan/70 text-vice-cyan hover:bg-vice-cyan hover:text-vice-black">
              Why Edition 6.0 × GTA 6 ↓
            </Button>
          </a>
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div className={`absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t ${isDark ? 'from-vice-dark-bg' : 'from-[#FFFBF7]'}`} />
    </section>
  );
}

function StatsSection() {
  const { isDark } = useDarkModeContext();
  const [ref, isInView] = useInView();

  const stats = [
    { label: 'Expected Builders', value: config.stats.expectedParticipants, icon: HiUserGroup },
    { label: 'Total Take (Pool)', value: config.stats.prizePool, icon: HiCurrencyDollar },
    { label: 'Leonida Districts', value: String(config.stats.tracks), icon: HiGlobe },
    { label: 'Industry Fixers', value: config.stats.mentors, icon: HiAcademicCap },
  ];

  return (
    <section ref={ref} className={`py-20 ${isDark ? 'bg-vice-dark-bg' : 'bg-[#FFF5EE]'}`}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className={`grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 ${isInView ? 'animate-slide-up' : 'opacity-0'}`}>
          {stats.map(({ label, value, icon: Icon }) => (
            <Card key={label} className="p-6 text-center" vice>
              <Icon className={`w-8 h-8 mx-auto mb-3 ${isDark ? 'text-vice-cyan' : 'text-vice-pink'}`} />
              <AnimatedCounter end={value} />
              <p className={`text-sm mt-2 ${isDark ? 'text-vice-gray' : 'text-gray-600'}`}>{label}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

function IntroSection() {
  const { isDark } = useDarkModeContext();
  const [ref, isInView] = useInView();

  return (
    <section id="about" ref={ref} className={`py-20 ${isDark ? 'bg-vice-dark-card' : 'bg-white'}`}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className={`grid md:grid-cols-2 gap-12 items-center ${isInView ? 'animate-slide-up' : 'opacity-0'}`}>
          <div>
            <SectionHeading title="Edition 6.0 × GTA 6" subtitle="" centered={false} />
            <p className={`text-base leading-relaxed mb-4 ${isDark ? 'text-vice-gray' : 'text-gray-600'}`}>
              {config.themeStory}
            </p>
            <p className={`text-base leading-relaxed mb-6 ${isDark ? 'text-vice-gray' : 'text-gray-600'}`}>
              Organized by <strong className={isDark ? 'text-white' : 'text-vice-black'}>{config.organizer}</strong> and{' '}
              <strong className={isDark ? 'text-white' : 'text-vice-black'}>{config.councilName}</strong>,{' '}
              {config.name} unites {config.stats.expectedParticipants} student builders from {config.stats.colleges}{' '}
              colleges across {config.stats.states} states for {config.hackathonDuration} of non-stop building.
            </p>
            <Link to="/about">
              <Button variant="outline">
                Read the Full Story <HiArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
          </div>

          {/* Official Institutional Lockup & Mission Card */}
          <Card className="overflow-hidden" vice>
            <div className="relative h-48 overflow-hidden">
              <img
                src="/images/scene-sunset-car.jpg"
                alt="AceHack 6.0 GTA 6 Vice City sunset artwork"
                className="w-full h-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A0614] via-[#0A0614]/35 to-transparent" />
              <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
                <Badge color="pink" size="sm">CHAPTER 06 • VICE CITY</Badge>
                <div className="flex gap-0.5 text-vice-gold text-sm drop-shadow" aria-label="6-Star Edition Level">★★★★★★</div>
              </div>
            </div>

            <div className="p-6 sm:p-8">
              <div className="flex items-center justify-around gap-4 p-3.5 rounded-xl bg-[#0A0614] border border-white/10 mb-5">
                <img src={config.logo} alt={config.name} className="h-9 w-auto object-contain" />
                <img src={config.organizerLogo} alt={config.organizer} className="h-9 w-auto object-contain" />
                <img src={config.councilLogo} alt={config.councilName} className="h-9 w-auto object-contain" />
              </div>

              <div className="space-y-3">
                {[
                  { label: 'Edition', val: 'AceHack 6.0 (6th Annual Hackathon)' },
                  { label: 'Sprint Window', val: config.hackathonDuration },
                  { label: 'Crew Size', val: `${config.teamSize.min}–${config.teamSize.max} Operatives` },
                  { label: 'Prize Pool', val: config.stats.prizePool },
                ].map((row) => (
                  <div
                    key={row.label}
                    className={`flex items-center justify-between py-2 border-b last:border-b-0 ${
                      isDark ? 'border-vice-dark-surface' : 'border-pink-100'
                    }`}
                  >
                    <span className={`text-sm ${isDark ? 'text-vice-gray' : 'text-gray-600'}`}>{row.label}</span>
                    <span className={`font-tech font-bold text-sm ${isDark ? 'text-vice-cyan' : 'text-vice-pink'}`}>
                      {row.val}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}

function DistrictsPreview() {
  const { isDark } = useDarkModeContext();
  const [ref, isInView] = useInView();

  return (
    <section ref={ref} className={`py-20 ${isDark ? 'bg-vice-dark-bg' : 'bg-[#FFF5EE]'}`}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <SectionHeading
          title="Leonida Districts"
          subtitle="Pick your territory and build for the challenge that matches your crew's edge"
        />
        <div className={`grid sm:grid-cols-2 lg:grid-cols-3 gap-6 ${isInView ? 'animate-slide-up' : 'opacity-0'}`}>
          {config.tracks.map((track) => (
            <Card key={track.id} gradient={track.color} className="overflow-hidden flex flex-col">
              {track.image && (
                <div className="relative h-40 overflow-hidden">
                  <img
                    src={track.image}
                    alt={`${track.name} — ${track.subtitle}`}
                    className="w-full h-full object-cover object-center transition-transform duration-500 hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0A0614]/90 via-transparent to-transparent" />
                  <span className="absolute bottom-2.5 left-4 text-2xl">{track.icon}</span>
                </div>
              )}
              <div className="p-6 flex-1">
                <p className={`font-tech text-xs uppercase tracking-widest font-bold mb-1 ${isDark ? 'text-vice-cyan' : 'text-vice-pink'}`}>
                  {track.name}
                </p>
                <h3 className={`font-bold text-lg mb-2 ${isDark ? 'text-white' : 'text-vice-black'}`}>
                  {track.subtitle}
                </h3>
                <p className={`text-sm leading-relaxed ${isDark ? 'text-vice-gray' : 'text-gray-600'}`}>
                  {track.description}
                </p>
              </div>
            </Card>
          ))}
        </div>
        <div className="text-center mt-10">
          <Link to="/tracks">
            <Button variant="primary">Explore All Districts &amp; Bounties →</Button>
          </Link>
        </div>
      </div>
    </section>
  );
}

function TimelinePreview() {
  const { isDark } = useDarkModeContext();
  const milestones = config.schedule.slice(0, 4);

  return (
    <section className={`py-20 ${isDark ? 'bg-vice-dark-card' : 'bg-white'}`}>
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <SectionHeading title="Heist Blueprint" subtitle="Key dates from crew lock-in to the 36-hour sprint" />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {milestones.map((m) => (
            <Card key={m.phase} className="p-5">
              <span className="text-2xl block mb-2">{m.badgeIcon}</span>
              <Badge color="gold" size="sm" className="mb-2">{m.badge}</Badge>
              <h3 className={`font-bold text-base mb-1 ${isDark ? 'text-white' : 'text-vice-black'}`}>{m.phase}</h3>
              <p className={`text-xs font-semibold mb-2 ${isDark ? 'text-vice-cyan' : 'text-vice-pink'}`}>{m.date}</p>
              <p className={`text-xs leading-relaxed ${isDark ? 'text-vice-gray' : 'text-gray-600'}`}>{m.description}</p>
            </Card>
          ))}
        </div>
        <div className="text-center mt-8">
          <Link to="/schedule">
            <Button variant="outline">View Full Heist Blueprint</Button>
          </Link>
        </div>
      </div>
    </section>
  );
}

function CTASection() {
  return (
    <section className="relative py-24 overflow-hidden bg-[#0A0614] text-white text-center">
      <img
        src="/images/scene-dock-skyline.jpg"
        alt=""
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover object-center opacity-35"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#FF2E93]/75 via-[#7C3AED]/70 to-[#0A0614]/85" />
      <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6">
        <h2 className="font-vice text-4xl sm:text-5xl tracking-wider mb-3">Ready for AceHack 6.0?</h2>
        <p className="text-base sm:text-lg text-white/95 mb-8">
          Assemble your crew of {config.teamSize.min}–{config.teamSize.max}, pick your Leonida District, and make the 6th edition unforgettable.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Link to="/register">
            <Button variant="secondary" size="lg">★ Join the Crew Now</Button>
          </Link>
          <Link to="/faq">
            <Button variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-vice-black">
              Read FAQs
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <HeroSection />
      <StatsSection />
      <IntroSection />
      <DistrictsPreview />
      <TimelinePreview />
      <CTASection />
    </>
  );
}
