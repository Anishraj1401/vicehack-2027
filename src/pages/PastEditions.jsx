import { useDarkModeContext } from '../context/DarkModeContext';
import config from '../config/eventConfig';
import SectionHeading from '../components/ui/SectionHeading';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import AnimatedCounter from '../components/ui/AnimatedCounter';
import useInView from '../hooks/useInView';

const galleryItems = [
  { label: 'Vice Sunset Kickoff', image: '/images/scene-sunset-car.jpg' },
  { label: 'Leonida Bay & Safehouse', image: '/images/scene-dock-skyline.jpg' },
  { label: 'Crews Rolling Out', image: '/images/scene-red-car.jpg' },
  { label: 'Midnight Sprint Rush', image: '/images/scene-chase.jpg' },
  { label: 'Squad Lock-In', image: '/images/scene-heist-masks.jpg' },
  { label: 'Vice Street Showdown', image: '/images/panel-wheelie.jpg' },
];

export default function PastEditions() {
  const { isDark } = useDarkModeContext();
  const [ref1, inView1] = useInView();
  const [ref2, inView2] = useInView();

  const totalParticipants = config.pastEditions.reduce((sum, e) => sum + e.participants, 0);
  const totalProjects = config.pastEditions.reduce((sum, e) => sum + e.projects, 0);

  return (
    <>
      {/* Hero */}
      <section className="relative pt-28 pb-16 bg-gradient-to-br from-[#2B0938] via-[#170A2E] to-vice-dark-bg">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <Badge color="gold" size="md" className="mb-4">👑 Six Chapters of AceHack</Badge>
          <h1 className="font-vice text-4xl sm:text-5xl text-white mb-3 tracking-wider">Heist Archives</h1>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            From AceHack 1.0 to our 6th chapter (GTA 6 Edition) — celebrating every crew and breakthrough along the road.
          </p>
        </div>
      </section>

      {/* Road from AceHack 1.0 to 6.0 */}
      <section className={`py-16 ${isDark ? 'bg-vice-dark-card' : 'bg-[#FFF5EE]'}`}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <SectionHeading
            title="The Road to Edition 6.0"
            subtitle="Six consecutive chapters leading to our GTA 6 / Vice City edition"
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {config.editionHistory.map((ed, idx) => (
              <Card key={ed.edition} className="p-5" vice={idx === config.editionHistory.length - 1}>
                <div className="flex items-center justify-between mb-2">
                  <Badge color={idx === config.editionHistory.length - 1 ? 'pink' : 'cyan'} size="sm">
                    {ed.year}
                  </Badge>
                  <span className={`font-vice text-xl ${isDark ? 'text-vice-gold' : 'text-vice-pink'}`}>
                    0{idx + 1}
                  </span>
                </div>
                <h3 className={`font-bold text-base mb-1 ${isDark ? 'text-white' : 'text-vice-black'}`}>{ed.edition}</h3>
                <p className={`text-xs font-semibold mb-1 ${isDark ? 'text-vice-cyan' : 'text-vice-pink'}`}>{ed.theme}</p>
                <p className={`text-xs ${isDark ? 'text-vice-gray' : 'text-gray-600'}`}>{ed.highlight}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Cumulative Growth Stats */}
      <section ref={ref1} className={`py-16 ${isDark ? 'bg-vice-dark-bg' : 'bg-[#FFFBF7]'}`}>
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <SectionHeading title="Legacy in Numbers" subtitle="Growing bigger with every edition" />
          <div className={`grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 ${inView1 ? 'animate-slide-up' : 'opacity-0'}`}>
            <Card className="p-6 text-center">
              <AnimatedCounter end={totalParticipants} suffix="+" />
              <p className={`text-xs sm:text-sm mt-2 ${isDark ? 'text-vice-gray' : 'text-gray-600'}`}>Recent Builders</p>
            </Card>
            <Card className="p-6 text-center">
              <AnimatedCounter end={totalProjects} suffix="+" />
              <p className={`text-xs sm:text-sm mt-2 ${isDark ? 'text-vice-gray' : 'text-gray-600'}`}>Builds Shipped</p>
            </Card>
            <Card className="p-6 text-center">
              <AnimatedCounter end={320} suffix="+" />
              <p className={`text-xs sm:text-sm mt-2 ${isDark ? 'text-vice-gray' : 'text-gray-600'}`}>Peak Colleges</p>
            </Card>
            <Card className="p-6 text-center">
              <AnimatedCounter end={24} suffix="+" />
              <p className={`text-xs sm:text-sm mt-2 ${isDark ? 'text-vice-gray' : 'text-gray-600'}`}>States Reached</p>
            </Card>
          </div>
        </div>
      </section>

      {/* Editions Archive */}
      <section className={`py-16 ${isDark ? 'bg-vice-dark-card' : 'bg-[#FFF5EE]'}`}>
        <div className="max-w-5xl mx-auto px-4 sm:px-6 space-y-10">
          <SectionHeading title="Past Editions &amp; Kingpins" />
          {config.pastEditions.map((edition) => (
            <Card key={edition.year} className="p-6 sm:p-8" vice>
              <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
                <div>
                  <Badge color="pink" size="md" className="mb-2">Edition {edition.year}</Badge>
                  <h3 className={`font-vice text-2xl sm:text-3xl tracking-wider ${isDark ? 'text-vice-cyan' : 'text-vice-pink'}`}>
                    {edition.name}
                  </h3>
                </div>
                <div className="flex flex-wrap gap-2 text-xs">
                  <Badge color="cyan" size="sm">{edition.participants} Builders</Badge>
                  <Badge color="green" size="sm">{edition.colleges} Colleges</Badge>
                  <Badge color="purple" size="sm">{edition.states} States</Badge>
                  <Badge color="gold" size="sm">{edition.projects} Builds</Badge>
                </div>
              </div>

              <div className="grid md:grid-cols-3 gap-4">
                {edition.winners.map((w, idx) => (
                  <div
                    key={w.team}
                    className={`p-4 rounded-xl border ${
                      isDark ? 'bg-vice-dark-surface border-white/10' : 'bg-white border-pink-100'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="text-lg">{idx === 0 ? '👑' : idx === 1 ? '🥈' : '🥉'}</span>
                      <Badge color="gold" size="sm">{w.track}</Badge>
                    </div>
                    <h4 className={`font-bold text-sm mb-1 ${isDark ? 'text-white' : 'text-vice-black'}`}>{w.team}</h4>
                    <p className={`text-xs ${isDark ? 'text-vice-gray' : 'text-gray-600'}`}>{w.project}</p>
                  </div>
                ))}
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* Photo Gallery */}
      <section ref={ref2} className={`py-20 ${isDark ? 'bg-vice-dark-bg' : 'bg-[#FFFBF7]'}`}>
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <SectionHeading title="Vice City &amp; Arena Gallery" subtitle="Scenes fueling AceHack 6.0" />
          <div className={`grid sm:grid-cols-2 lg:grid-cols-3 gap-6 ${inView2 ? 'animate-slide-up' : 'opacity-0'}`}>
            {galleryItems.map((item) => (
              <Card key={item.label} className="overflow-hidden group">
                <div className="relative h-52 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.label}
                    className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0A0614]/90 via-transparent to-transparent" />
                  <span className="absolute bottom-3 left-4 font-semibold text-sm text-white drop-shadow">
                    {item.label}
                  </span>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
