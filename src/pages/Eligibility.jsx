import { useDarkModeContext } from '../context/DarkModeContext';
import config from '../config/eventConfig';
import SectionHeading from '../components/ui/SectionHeading';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import useInView from '../hooks/useInView';
import { Link } from 'react-router-dom';
import { HiCheck, HiX } from 'react-icons/hi';

export default function Eligibility() {
  const { isDark } = useDarkModeContext();
  const [ref1, inView1] = useInView();
  const [ref2, inView2] = useInView();

  const eligible = [
    'Currently enrolled in a recognized college or university (UG, PG, or PhD)',
    'Must be 16 years or older at the time of the event',
    'Open to all disciplines — engineering, design, gaming, science, arts, business',
    'Indian and international students welcome (international crews are ineligible for domestic travel grants)',
    'Available for the full 36-hour sprint window',
  ];

  const notEligible = [
    'Full-time working professionals (unless enrolled in an accredited degree program)',
    'School students below Class 11',
    'Past AceHack Grand Kingpins (step up as a Fixer instead!)',
  ];

  const crewRules = [
    { rule: `Crew size: ${config.teamSize.min}–${config.teamSize.max} operatives`, highlight: true },
    { rule: 'Cross-college crews are allowed and encouraged', highlight: config.crossCollegeAllowed },
    { rule: `Cross-country crews: ${config.crossCountryAllowed ? 'Allowed' : 'Not eligible for national prize pool'}`, highlight: false },
    { rule: 'Every crew must designate one Crew Leader for official dispatches', highlight: true },
    { rule: 'One Leonida District per crew — choose strategically', highlight: true },
    { rule: 'No operative may appear on more than one crew roster', highlight: true },
    { rule: 'Roster edits are permitted until the registration lock deadline', highlight: false },
  ];

  return (
    <>
      {/* Hero */}
      <section className="relative pt-28 pb-16 bg-gradient-to-br from-[#2B0938] via-[#170A2E] to-vice-dark-bg">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <h1 className="font-vice text-4xl sm:text-5xl text-white mb-3 tracking-wider">Crew Eligibility</h1>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            Verify your clearance requirements before assembling your crew in Leonida.
          </p>
        </div>
      </section>

      {/* Eligibility */}
      <section ref={ref1} className={`py-20 ${isDark ? 'bg-vice-dark-bg' : 'bg-[#FFFBF7]'}`}>
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className={`grid md:grid-cols-2 gap-8 ${inView1 ? 'animate-slide-up' : 'opacity-0'}`}>
            <Card className="p-6" gradient="from-emerald-500 to-cyan-500">
              <h3 className={`font-bold text-lg mb-4 flex items-center gap-2 ${isDark ? 'text-vice-green' : 'text-emerald-700'}`}>
                <HiCheck className="w-6 h-6" /> Cleared to Enter
              </h3>
              <ul className="space-y-3">
                {eligible.map((item) => (
                  <li key={item} className={`flex items-start gap-2 text-sm ${isDark ? 'text-vice-gray' : 'text-gray-600'}`}>
                    <HiCheck className="w-4 h-4 shrink-0 mt-0.5 text-emerald-500" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </Card>

            <Card className="p-6" gradient="from-vice-pink to-vice-orange">
              <h3 className={`font-bold text-lg mb-4 flex items-center gap-2 ${isDark ? 'text-vice-pink' : 'text-pink-700'}`}>
                <HiX className="w-6 h-6" /> Not Cleared
              </h3>
              <ul className="space-y-3">
                {notEligible.map((item) => (
                  <li key={item} className={`flex items-start gap-2 text-sm ${isDark ? 'text-vice-gray' : 'text-gray-600'}`}>
                    <HiX className="w-4 h-4 shrink-0 mt-0.5 text-vice-pink" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </Card>
          </div>
        </div>
      </section>

      {/* Crew Rules */}
      <section className={`py-16 ${isDark ? 'bg-vice-dark-card' : 'bg-[#FFF5EE]'}`}>
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <SectionHeading title="Crew Rules" subtitle="Build a balanced squad before the heist begins" />
          <Card className="p-6 sm:p-8" vice>
            <ul className="space-y-3">
              {crewRules.map(({ rule, highlight }) => (
                <li key={rule} className="flex items-start gap-3">
                  <span className={`w-2 h-2 rounded-full shrink-0 mt-2 ${highlight ? 'bg-vice-cyan' : isDark ? 'bg-vice-gray' : 'bg-gray-400'}`} />
                  <span className={`text-sm ${isDark ? 'text-vice-gray' : 'text-gray-600'}`}>{rule}</span>
                </li>
              ))}
            </ul>
          </Card>
        </div>
      </section>

      {/* Required Documents */}
      <section ref={ref2} className={`py-16 ${isDark ? 'bg-vice-dark-bg' : 'bg-[#FFFBF7]'}`}>
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <SectionHeading title="Safehouse Check-In Docs" subtitle="Keep these IDs ready for verification" />
          <Card className={`p-6 sm:p-8 ${inView2 ? 'animate-slide-up' : 'opacity-0'}`}>
            <ul className="space-y-4">
              {config.requiredDocuments.map((doc) => (
                <li key={doc} className="flex items-center gap-3">
                  <div className={`w-6 h-6 rounded-md border-2 flex items-center justify-center shrink-0 ${
                    isDark ? 'border-vice-cyan text-vice-cyan' : 'border-vice-pink text-vice-pink'
                  }`}>
                    <span className="text-xs">✓</span>
                  </div>
                  <span className={`text-sm ${isDark ? 'text-vice-gray' : 'text-gray-600'}`}>{doc}</span>
                </li>
              ))}
            </ul>
          </Card>
          <div className="text-center mt-10">
            <Link to="/register"><Button variant="primary" size="lg">★ Join the Crew</Button></Link>
          </div>
        </div>
      </section>
    </>
  );
}
