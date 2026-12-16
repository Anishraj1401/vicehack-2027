import { useDarkModeContext } from '../context/DarkModeContext';
import config from '../config/eventConfig';
import SectionHeading from '../components/ui/SectionHeading';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import useInView from '../hooks/useInView';
import { HiCheck } from 'react-icons/hi';

export default function Prizes() {
  const { isDark } = useDarkModeContext();
  const [ref1, inView1] = useInView();
  const [ref2, inView2] = useInView();

  const positionStyles = [
    'border-2 border-vice-gold shadow-[0_0_30px_rgba(255,209,102,0.22)]',
    'border-2 border-vice-cyan/70',
    'border-2 border-vice-pink/70',
  ];

  return (
    <>
      {/* Hero */}
      <section className="relative pt-28 pb-16 overflow-hidden bg-[#0A0614]">
        <img
          src="/images/panel-supercar.jpg"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#FF2E93]/70 via-[#7C3AED]/75 to-[#0A0614]" />
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <h1 className="font-vice text-4xl sm:text-5xl text-white mb-3 tracking-wider">The Take</h1>
          <p className="text-lg text-pink-100 max-w-2xl mx-auto">
            Over {config.stats.prizePool} in cash prizes, fast-track internships, neon gear, and Leonida glory.
          </p>
        </div>
      </section>

      {/* Overall Prizes */}
      <section ref={ref1} className={`py-20 ${isDark ? 'bg-vice-dark-bg' : 'bg-[#FFFBF7]'}`}>
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <SectionHeading title="Grand Kingpins" subtitle="The top three crews split the main vault" />
          <div className={`grid md:grid-cols-3 gap-6 ${inView1 ? 'animate-slide-up' : 'opacity-0'}`}>
            {config.prizes.overall.map((p, i) => (
              <Card key={p.position} className={`p-6 text-center ${positionStyles[i]} ${i === 0 ? 'md:-mt-4 md:scale-105' : ''}`}>
                <span className="text-4xl block mb-3">{p.position.split(' ')[0]}</span>
                <h3 className={`font-bold text-lg mb-1 ${isDark ? 'text-white' : 'text-vice-black'}`}>
                  {p.position.split(' ').slice(1).join(' ')}
                </h3>
                <p className={`font-vice text-3xl tracking-wider mb-2 ${isDark ? 'text-vice-gold' : 'text-vice-pink'}`}>{p.prize}</p>
                <p className={`text-sm ${isDark ? 'text-vice-gray' : 'text-gray-600'}`}>{p.extras}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* District & Special Prizes */}
      <section className={`py-16 ${isDark ? 'bg-vice-dark-card' : 'bg-[#FFF5EE]'}`}>
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <SectionHeading title="District Boss Bounties" centered={false} />
              <Card className="p-6" vice>
                <span className="text-3xl block mb-3">🗺️</span>
                <h3 className={`font-bold text-lg mb-2 ${isDark ? 'text-white' : 'text-vice-black'}`}>District Winners</h3>
                <p className={`font-vice text-2xl tracking-wider mb-2 ${isDark ? 'text-vice-cyan' : 'text-vice-pink'}`}>
                  {config.prizes.trackWise}
                </p>
                <p className={`text-sm ${isDark ? 'text-vice-gray' : 'text-gray-600'}`}>
                  Top-ranked project in each of the {config.stats.tracks} Leonida Districts takes home the District bounty.
                </p>
              </Card>
            </div>

            <div>
              <SectionHeading title="Special Bounties" centered={false} />
              <div className="space-y-3">
                {config.prizes.special.map((s) => (
                  <Card key={s.title} className="p-4 flex items-center gap-4">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <h4 className={`font-bold text-sm ${isDark ? 'text-white' : 'text-vice-black'}`}>{s.title}</h4>
                        <Badge color="gold" size="sm">{s.prize}</Badge>
                      </div>
                      <p className={`text-xs ${isDark ? 'text-vice-gray' : 'text-gray-600'}`}>{s.description}</p>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section ref={ref2} className={`py-16 ${isDark ? 'bg-vice-dark-bg' : 'bg-[#FFFBF7]'}`}>
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <SectionHeading title="Every Operative Gets" subtitle="Win or ship — nobody leaves empty-handed" />
          <Card className={`p-6 sm:p-8 ${inView2 ? 'animate-slide-up' : 'opacity-0'}`}>
            <div className="grid sm:grid-cols-2 gap-3">
              {config.prizes.benefits.map((b) => (
                <div key={b} className="flex items-center gap-2">
                  <HiCheck className="w-5 h-5 shrink-0 text-vice-green" />
                  <span className={`text-sm ${isDark ? 'text-vice-gray' : 'text-gray-600'}`}>{b}</span>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </section>

      {/* Terms */}
      <section className={`py-12 ${isDark ? 'bg-vice-dark-card' : 'bg-[#FFF5EE]'}`}>
        <div className="max-w-2xl mx-auto px-4 sm:px-6 text-center">
          <p className={`text-xs ${isDark ? 'text-vice-gray' : 'text-gray-500'}`}>
            * Prize amounts are in INR and subject to applicable tax regulations. Cash prizes are transferred within 30 days
            of verified ID confirmation and awards ceremony attendance.
          </p>
        </div>
      </section>
    </>
  );
}
