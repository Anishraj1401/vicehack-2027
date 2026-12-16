import { useDarkModeContext } from '../context/DarkModeContext';
import config from '../config/eventConfig';
import SectionHeading from '../components/ui/SectionHeading';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import useInView from '../hooks/useInView';
import { HiLocationMarker, HiGlobeAlt, HiSparkles, HiHeart, HiCheckCircle } from 'react-icons/hi';

export default function Venue() {
  const { isDark } = useDarkModeContext();
  const [ref1, inView1] = useInView();
  const [ref2, inView2] = useInView();

  const checklist = [
    'Laptop & power charger (plus surge strip if bringing extra gear)',
    'Valid College/University ID & Government Photo ID',
    'Digital or printed Safehouse clearance pass',
    'Reusable water bottle (24/7 hydration & espresso bars on-site)',
    'Hoodie, toiletries & light blanket for midnight chill zones',
    'Hardware boards, sensors, or VR gear if building in hardware',
    'Noise-canceling headphones & unstoppable focus',
  ];

  const travelCards = [
    {
      icon: '✈️',
      title: 'By Air',
      detail: 'Indira Gandhi International Airport (DEL) is ~40 km away (~60 mins via Express Metro & cab). [REPLACE with local airport info]',
    },
    {
      icon: '🚆',
      title: 'By Rail / Metro',
      detail: 'New Delhi Railway Station is 22 km away. Nearest Metro Station: Noida Sector 62 (Blue Line, 5-min walk). [REPLACE]',
    },
    {
      icon: '🏨',
      title: 'Safehouse Bunks',
      detail: 'On-campus resting zones & sleeping pods included for hackers. Partner hotels within 2 km offer discounted student rates. [REPLACE]',
    },
  ];

  return (
    <>
      {/* Hero */}
      <section className="relative pt-28 pb-16 overflow-hidden bg-[#0A0614]">
        <img
          src="/images/scene-dock-skyline.jpg"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#2B0938]/80 via-[#170A2E]/75 to-[#0A0614]" />
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <Badge color="cyan" size="md" className="mb-4">📍 {config.format} Event</Badge>
          <h1 className="font-vice text-4xl sm:text-5xl text-white mb-3 tracking-wider">The Safehouse &amp; Logistics</h1>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            Everything your crew needs for arriving, refueling, and shipping comfortably across {config.hackathonDuration}.
          </p>
        </div>
      </section>

      {/* Venue + Map */}
      <section ref={ref1} className={`py-20 ${isDark ? 'bg-vice-dark-bg' : 'bg-[#FFFBF7]'}`}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <SectionHeading title="Safehouse Coordinates" subtitle="Join on-site at our convention center or remote via Discord" />
          <div className={`grid lg:grid-cols-2 gap-8 items-stretch ${inView1 ? 'animate-slide-up' : 'opacity-0'}`}>
            <div className="space-y-6">
              <Card className="p-6" gradient="from-vice-pink to-vice-orange">
                <div className="flex items-start gap-3">
                  <HiLocationMarker className={`w-6 h-6 shrink-0 mt-1 ${isDark ? 'text-vice-pink' : 'text-vice-pink'}`} />
                  <div>
                    <Badge color="pink" size="sm" className="mb-2">In-Person Safehouse</Badge>
                    <h3 className={`font-bold text-lg mb-1 ${isDark ? 'text-white' : 'text-vice-black'}`}>
                      {config.venue.name}
                    </h3>
                    <p className={`text-sm ${isDark ? 'text-vice-gray' : 'text-gray-600'}`}>{config.venue.address}</p>
                    <p className={`text-xs mt-2 ${isDark ? 'text-vice-gray' : 'text-gray-500'}`}>
                      {config.venue.city}, {config.venue.state}, {config.venue.country}
                    </p>
                  </div>
                </div>
              </Card>

              <Card className="p-6" gradient="from-vice-cyan to-blue-500">
                <div className="flex items-start gap-3">
                  <HiGlobeAlt className="w-6 h-6 shrink-0 mt-1 text-vice-cyan" />
                  <div>
                    <Badge color="cyan" size="sm" className="mb-2">Remote Comms ({config.format})</Badge>
                    <h3 className={`font-bold text-lg mb-1 ${isDark ? 'text-white' : 'text-vice-black'}`}>
                      {config.venue.onlinePlatform}
                    </h3>
                    <p className={`text-sm ${isDark ? 'text-vice-gray' : 'text-gray-600'}`}>
                      Remote crews get full access to Discord Fixer voice rooms, keynote livestreams, and virtual Syndicate judging booths.
                    </p>
                  </div>
                </div>
              </Card>
            </div>

            <Card className="overflow-hidden min-h-[320px]">
              <iframe
                src={config.venue.mapEmbedUrl}
                title={`Map of ${config.venue.name}`}
                className="w-full h-full min-h-[320px] border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </Card>
          </div>
        </div>
      </section>

      {/* Travel */}
      <section className={`py-16 ${isDark ? 'bg-vice-dark-card' : 'bg-[#FFF5EE]'}`}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <SectionHeading title="Transit &amp; Stays" subtitle="Getting to the Safehouse smoothly" />
          <div className="grid md:grid-cols-3 gap-6">
            {travelCards.map((item) => (
              <Card key={item.title} className="p-6">
                <span className="text-3xl block mb-3">{item.icon}</span>
                <h3 className={`font-bold text-lg mb-2 ${isDark ? 'text-white' : 'text-vice-black'}`}>{item.title}</h3>
                <p className={`text-sm leading-relaxed ${isDark ? 'text-vice-gray' : 'text-gray-600'}`}>{item.detail}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Meals, Accessibility, Checklist */}
      <section ref={ref2} className={`py-20 ${isDark ? 'bg-vice-dark-bg' : 'bg-[#FFFBF7]'}`}>
        <div className={`max-w-6xl mx-auto px-4 sm:px-6 grid lg:grid-cols-2 gap-8 ${inView2 ? 'animate-slide-up' : 'opacity-0'}`}>
          <div className="space-y-6">
            <Card className="p-6">
              <div className="flex items-start gap-3">
                <HiSparkles className="w-6 h-6 shrink-0 mt-1 text-vice-gold" />
                <div>
                  <h3 className={`font-bold text-lg mb-2 ${isDark ? 'text-white' : 'text-vice-black'}`}>
                    Meals &amp; Night-Shift Fuel
                  </h3>
                  <p className={`text-sm leading-relaxed ${isDark ? 'text-vice-gray' : 'text-gray-600'}`}>
                    All meals (breakfast, lunch, dinner, midnight drops, and bottomless coffee) are free for on-site operatives.
                    Dietary preferences are collected at registration.
                  </p>
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <div className="flex items-start gap-3">
                <HiHeart className="w-6 h-6 shrink-0 mt-1 text-vice-green" />
                <div>
                  <h3 className={`font-bold text-lg mb-2 ${isDark ? 'text-white' : 'text-vice-black'}`}>
                    Accessibility &amp; Wellness
                  </h3>
                  <p className={`text-sm leading-relaxed ${isDark ? 'text-vice-gray' : 'text-gray-600'}`}>
                    Wheelchair-accessible halls, step-free elevators, quiet decompression rooms, sign-language support on request,
                    and 24/7 medical standby.
                  </p>
                </div>
              </div>
            </Card>
          </div>

          <Card className="p-6 sm:p-8" vice>
            <h3 className={`font-bold text-lg mb-4 ${isDark ? 'text-white' : 'text-vice-black'}`}>
              🎒 Safehouse Packing Checklist
            </h3>
            <ul className="space-y-3">
              {checklist.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm">
                  <HiCheckCircle className="w-5 h-5 shrink-0 text-vice-cyan mt-0.5" />
                  <span className={isDark ? 'text-vice-gray' : 'text-gray-600'}>{item}</span>
                </li>
              ))}
            </ul>
          </Card>
        </div>
      </section>
    </>
  );
}
