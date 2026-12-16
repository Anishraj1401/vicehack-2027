import { useDarkModeContext } from '../context/DarkModeContext';
import config from '../config/eventConfig';
import SectionHeading from '../components/ui/SectionHeading';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';
import useInView from '../hooks/useInView';
import { Link } from 'react-router-dom';
import { HiCode, HiPencil, HiAcademicCap, HiStar } from 'react-icons/hi';

export default function About() {
  const { isDark } = useDarkModeContext();
  const [ref1, inView1] = useInView();
  const [ref2, inView2] = useInView();
  const [ref3, inView3] = useInView();

  const audiences = [
    { icon: HiAcademicCap, title: 'Students', desc: 'Undergrad, postgrad, and PhD builders from any discipline. Your major doesn\'t limit your hustle.' },
    { icon: HiStar, title: 'Rookie Crews', desc: 'First hackathon? You\'re in the right place. Our Fixers, workshops, and starter kits get you shipping fast.' },
    { icon: HiCode, title: 'Veteran Engineers', desc: 'Battle-tested devs and hackers — push your limits, test bold stacks, and claim the Kingpin crown.' },
    { icon: HiPencil, title: 'Designers & Storytellers', desc: 'UI/UX craft, motion design, and product strategy — every winning crew needs sharp visual direction.' },
  ];

  const differentiators = [
    { icon: '🌴', title: 'Edition 6.0 × GTA 6 Theme', desc: 'Our 6th hackathon brings the neon sunsets and open-world ambition of GTA 6 / Vice City to every District and mission.' },
    { icon: '🌍', title: 'National Scale', desc: `${config.stats.colleges} colleges across ${config.stats.states} states converging in one high-energy arena.` },
    { icon: '🛠️', title: 'World-Class Fixers', desc: `${config.stats.mentors} senior engineers, founders, and designers running live office hours day and night.` },
    { icon: '🤝', title: 'Crew-First Culture', desc: 'Cross-college collaboration, midnight mini-missions, and connections that outlast the weekend.' },
  ];

  return (
    <>
      {/* Hero */}
      <section className="relative pt-28 pb-16 overflow-hidden bg-[#0A0614]">
        <img
          src="/images/scene-sunset-car.jpg"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#2B0938]/80 via-[#170A2E]/75 to-[#0A0614]" />
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <Badge color="gold" size="md" className="mb-4">★ Chapter 06 • Why GTA 6?</Badge>
          <h1 className="font-vice text-4xl sm:text-5xl text-white mb-3 tracking-wider">About {config.name}</h1>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            Six editions of student innovation. {config.name} brings our 6th national hackathon to life with a bold GTA 6 / Vice City theme.
          </p>
        </div>
      </section>

      {/* Why GTA 6 for our 6th Hackathon + Purpose */}
      <section ref={ref1} className={`py-20 ${isDark ? 'bg-vice-dark-bg' : 'bg-[#FFFBF7]'}`}>
        <div className={`max-w-4xl mx-auto px-4 sm:px-6 ${inView1 ? 'animate-slide-up' : 'opacity-0'}`}>
          <SectionHeading title="Why GTA 6? Because This Is Edition 6.0" />
          <Card className="overflow-hidden mb-10" vice>
            <div className="grid md:grid-cols-5 items-center">
              <div className="md:col-span-2 h-56 md:h-full overflow-hidden">
                <img
                  src="/images/scene-leonida-4k.jpg"
                  alt="AceHack 6.0 GTA 6 inspired box-art collage"
                  className="w-full h-full object-cover object-center"
                />
              </div>
              <div className="md:col-span-3 p-6 sm:p-8">
                <div className="inline-block rounded-lg px-3 py-1.5 bg-[#0A0614] border border-white/10 mb-3">
                  <img src={config.logo} alt={config.name} className="h-9 w-auto object-contain" />
                </div>
                <div>
                  <Badge color="pink" size="sm" className="mb-2">6th Edition Milestone</Badge>
                  <h3 className={`font-bold text-lg mb-2 ${isDark ? 'text-white' : 'text-vice-black'}`}>
                    Six Chapters Strong — Entering Vice City
                  </h3>
                  <p className={`text-sm leading-relaxed ${isDark ? 'text-vice-gray' : 'text-gray-600'}`}>
                    {config.themeStory} Every track becomes a Leonida District, teams become Crews, mentors become Fixers,
                    and the 36-hour sprint feels like a high-stakes mission across a neon metropolis.
                  </p>
                </div>
              </div>
            </div>
          </Card>

          <SectionHeading title="Organized By" subtitle="Powered by institutional leadership and student builders" />
          <div className="grid sm:grid-cols-2 gap-6 mb-12">
            <Card className="p-6 flex flex-col items-center text-center">
              <div className="rounded-xl px-5 py-3 bg-[#0A0614] border border-white/10 mb-4">
                <img src={config.organizerLogo} alt={config.organizer} className="h-14 w-auto object-contain" />
              </div>
              <h3 className={`font-bold text-base mb-1 ${isDark ? 'text-white' : 'text-vice-black'}`}>
                {config.organizer}
              </h3>
              <p className={`text-xs font-semibold mb-2 ${isDark ? 'text-vice-cyan' : 'text-vice-pink'}`}>
                {config.organizerTagline}
              </p>
              <p className={`text-xs leading-relaxed ${isDark ? 'text-vice-gray' : 'text-gray-600'}`}>
                Host university driving hands-on engineering, entrepreneurship, and national-scale student innovation since AceHack 1.0.
              </p>
            </Card>

            <Card className="p-6 flex flex-col items-center text-center">
              <div className="rounded-xl px-5 py-3 bg-[#0A0614] border border-white/10 mb-4">
                <img src={config.councilLogo} alt={config.councilName} className="h-14 w-auto object-contain" />
              </div>
              <h3 className={`font-bold text-base mb-1 ${isDark ? 'text-white' : 'text-vice-black'}`}>
                {config.councilName}
              </h3>
              <p className={`text-xs font-semibold mb-2 ${isDark ? 'text-vice-gold' : 'text-vice-pink'}`}>
                {config.councilSubtitle}
              </p>
              <p className={`text-xs leading-relaxed ${isDark ? 'text-vice-gray' : 'text-gray-600'}`}>
                Supporting campus startup culture, mentorship ecosystems, and real-world prototype incubation across India.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Who It's For */}
      <section ref={ref2} className={`py-20 ${isDark ? 'bg-vice-dark-card' : 'bg-[#FFF5EE]'}`}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <SectionHeading title="Who Can Join?" subtitle="Every builder with drive has a seat at the Safehouse" />
          <div className={`grid sm:grid-cols-2 gap-6 ${inView2 ? 'animate-slide-up' : 'opacity-0'}`}>
            {audiences.map(({ icon: Icon, title, desc }) => (
              <Card key={title} className="p-6">
                <Icon className={`w-8 h-8 mb-3 ${isDark ? 'text-vice-cyan' : 'text-vice-pink'}`} />
                <h3 className={`font-bold text-lg mb-2 ${isDark ? 'text-white' : 'text-vice-black'}`}>{title}</h3>
                <p className={`text-sm leading-relaxed ${isDark ? 'text-vice-gray' : 'text-gray-600'}`}>{desc}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* What Makes Us Different */}
      <section ref={ref3} className={`py-20 ${isDark ? 'bg-vice-dark-bg' : 'bg-[#FFFBF7]'}`}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <SectionHeading title="Why AceHack 6.0?" subtitle="Not your ordinary weekend coding marathon" />
          <div className={`grid sm:grid-cols-2 gap-6 ${inView3 ? 'animate-slide-up' : 'opacity-0'}`}>
            {differentiators.map((d) => (
              <Card key={d.title} className="p-6" gradient="from-vice-pink to-vice-cyan">
                <span className="text-3xl mb-3 block">{d.icon}</span>
                <h3 className={`font-bold text-lg mb-2 ${isDark ? 'text-white' : 'text-vice-black'}`}>{d.title}</h3>
                <p className={`text-sm leading-relaxed ${isDark ? 'text-vice-gray' : 'text-gray-600'}`}>{d.desc}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Expected Outcomes */}
      <section className={`py-20 ${isDark ? 'bg-vice-dark-card' : 'bg-[#FFF5EE]'}`}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <SectionHeading title="What You Walk Away With" subtitle="Win or ship — your crew levels up in 36 hours" />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { emoji: '🚀', title: 'Deployed Prototype', desc: 'Go from napkin sketch to live URL, demo video, and clean GitHub repo in 36 hours.' },
              { emoji: '🧠', title: 'Battle-Tested Stack', desc: 'Ship with modern AI, Web3, spatial UI, and cloud infra with Fixer feedback.' },
              { emoji: '🌐', title: 'National Network', desc: 'Connect with top builders, recruiters, and founders from 500+ campuses.' },
              { emoji: '💼', title: 'Jobs & Incubation', desc: 'Top crews fast-track to sponsor engineering interviews, bounties, and IIC incubation.' },
            ].map((o) => (
              <Card key={o.title} className="p-6">
                <span className="text-3xl mb-3 block">{o.emoji}</span>
                <h3 className={`font-bold text-base mb-2 ${isDark ? 'text-white' : 'text-vice-black'}`}>{o.title}</h3>
                <p className={`text-sm leading-relaxed ${isDark ? 'text-vice-gray' : 'text-gray-600'}`}>{o.desc}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className={`py-16 text-center ${isDark ? 'bg-vice-dark-bg' : 'bg-[#FFFBF7]'}`}>
        <div className="max-w-2xl mx-auto px-4">
          <h2 className={`font-vice text-3xl sm:text-4xl mb-3 tracking-wider ${isDark ? 'text-vice-cyan' : 'text-vice-pink'}`}>
            Ready to Run the City?
          </h2>
          <p className={`mb-6 ${isDark ? 'text-vice-gray' : 'text-gray-600'}`}>
            Registration is open until{' '}
            {new Date(config.registrationDeadline).toLocaleDateString('en-IN', {
              month: 'long',
              day: 'numeric',
              year: 'numeric',
            })}
            .
          </p>
          <Link to="/register">
            <Button variant="primary" size="lg">★ Join the Crew</Button>
          </Link>
        </div>
      </section>
    </>
  );
}
