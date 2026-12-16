import { useDarkModeContext } from '../context/DarkModeContext';
import config from '../config/eventConfig';
import SectionHeading from '../components/ui/SectionHeading';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import useInView from '../hooks/useInView';

export default function Schedule() {
  const { isDark } = useDarkModeContext();
  const [ref, inView] = useInView();

  return (
    <>
      {/* Hero */}
      <section className="relative pt-28 pb-16 overflow-hidden bg-[#0A0614]">
        <img
          src="/images/scene-red-car.jpg"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#2B0938]/80 via-[#170A2E]/75 to-[#0A0614]" />
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <h1 className="font-vice text-4xl sm:text-5xl text-white mb-3 tracking-wider">Heist Blueprint</h1>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            From crew registration to the Kingpin coronation — every phase of AceHack 6.0 mapped on the radar.
          </p>
        </div>
      </section>

      {/* Timeline */}
      <section ref={ref} className={`py-20 ${isDark ? 'bg-vice-dark-bg' : 'bg-[#FFFBF7]'}`}>
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <SectionHeading title="Mission Timeline" subtitle="Climb from 1-Star Rookie to 5-Star Kingpin" />

          <div className={`relative ${inView ? 'animate-slide-up' : 'opacity-0'}`}>
            {/* Vertical neon spine */}
            <div className={`absolute left-6 md:left-1/2 top-0 bottom-0 w-0.5 ${isDark ? 'bg-gradient-to-b from-vice-pink via-vice-orange to-vice-cyan' : 'bg-pink-200'}`} />

            <div className="space-y-8">
              {config.schedule.map((item, i) => {
                const isLeft = i % 2 === 0;
                return (
                  <div
                    key={item.phase}
                    className={`relative flex items-start gap-4 md:gap-0 ${
                      isLeft ? 'md:flex-row' : 'md:flex-row-reverse'
                    }`}
                  >
                    <div className={`flex-1 pl-14 md:pl-0 ${isLeft ? 'md:pr-12 md:text-right' : 'md:pl-12'}`}>
                      <Card className="p-5 inline-block w-full">
                        <div className={`flex items-center gap-2 mb-2 ${isLeft ? 'md:justify-end' : ''}`}>
                          <Badge color={i === config.schedule.length - 1 ? 'gold' : 'cyan'} size="sm">
                            {item.badge}
                          </Badge>
                        </div>
                        <h3 className={`font-bold text-base mb-1 ${isDark ? 'text-white' : 'text-vice-black'}`}>
                          {item.phase}
                        </h3>
                        <p className={`text-xs font-semibold mb-2 ${isDark ? 'text-vice-pink' : 'text-vice-pink'}`}>
                          {item.date} {item.time && `• ${item.time}`}
                        </p>
                        <p className={`text-sm ${isDark ? 'text-vice-gray' : 'text-gray-600'}`}>
                          {item.description}
                        </p>
                      </Card>
                    </div>

                    {/* Timeline marker */}
                    <div className="absolute left-6 md:left-1/2 -translate-x-1/2 flex items-center justify-center">
                      <div
                        className={`w-12 h-12 rounded-full flex items-center justify-center text-xl border-4 ${
                          isDark
                            ? 'bg-vice-dark-card border-vice-pink shadow-[0_0_15px_rgba(255,46,147,0.4)]'
                            : 'bg-white border-pink-400 shadow-md'
                        }`}
                      >
                        {item.badgeIcon}
                      </div>
                    </div>

                    <div className="hidden md:block flex-1" />
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Note */}
      <section className={`py-12 ${isDark ? 'bg-vice-dark-card' : 'bg-[#FFF5EE]'}`}>
        <div className="max-w-2xl mx-auto px-4 sm:px-6 text-center">
          <p className={`text-sm ${isDark ? 'text-vice-gray' : 'text-gray-600'}`}>
            ⏰ All times are in IST (UTC+5:30). Live updates broadcast directly on our{' '}
            <a
              href={config.socials.discord}
              target="_blank"
              rel="noopener noreferrer"
              className={`underline ${isDark ? 'text-vice-cyan' : 'text-vice-pink'}`}
            >
              Discord Dispatch
            </a>
            .
          </p>
        </div>
      </section>
    </>
  );
}
