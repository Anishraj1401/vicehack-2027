import { useDarkModeContext } from '../context/DarkModeContext';
import config from '../config/eventConfig';
import SectionHeading from '../components/ui/SectionHeading';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import useInView from '../hooks/useInView';
import { HiShieldCheck, HiCode, HiExclamationCircle, HiDocumentText, HiHeart, HiScale } from 'react-icons/hi';

const ruleSections = [
  {
    icon: HiScale,
    badge: 'Required',
    badgeColor: 'cyan',
    title: 'Intellectual Property (IP)',
    points: [
      'Your crew retains 100% ownership of all code, models, and designs built during AceHack 6.0.',
      'Open-source licensing (MIT, Apache 2.0, GPL) is encouraged so the community can inspect and build on your work.',
      'Comply with third-party API and dataset licenses when integrating external tools.',
    ],
  },
  {
    icon: HiDocumentText,
    badge: 'Required',
    badgeColor: 'gold',
    title: 'Submission Requirements',
    points: [
      'Projects must be submitted prior to the 36-hour freeze via the Safehouse portal or Devfolio.',
      'Include a public GitHub/GitLab repo showing fresh commits made during the sprint window.',
      'Attach a working demo URL or 2–3 minute walkthrough video alongside your pitch deck.',
    ],
  },
  {
    icon: HiCode,
    badge: 'Important',
    badgeColor: 'green',
    title: 'Fair Play & Fresh Builds',
    points: [
      'All core code, UI, and models must be authored during the official 36-hour window.',
      'Open-source libraries, public APIs, and standard CLI starters are permitted.',
      'Pre-event brainstorming and wireframing are fine, but recycling pre-built projects is prohibited.',
    ],
  },
  {
    icon: HiExclamationCircle,
    badge: 'Warning',
    badgeColor: 'pink',
    title: 'Disqualification Triggers',
    points: [
      'Submitting pre-written codebases, plagiarized repositories, or falsified demos.',
      'Joining multiple crews simultaneously or misrepresenting student enrollment.',
      'Sabotaging another crew\'s network, hardware, repository, or live pitch.',
    ],
  },
  {
    icon: HiShieldCheck,
    badge: 'Zero Tolerance',
    badgeColor: 'pink',
    title: 'Anti-Harassment Policy',
    points: [
      'AceHack 6.0 is committed to a safe, inclusive arena regardless of gender, age, background, disability, or skill.',
      'Harassment, intimidation, slurs, or unwelcome behavior leads to immediate expulsion.',
      'Report concerns confidentially to any organizer at the Safehouse desk or via email.',
    ],
  },
  {
    icon: HiHeart,
    badge: 'Safety',
    badgeColor: 'purple',
    title: 'On-Site Safety Protocol',
    points: [
      'Keep your Operative Badge visible at all times inside the Safehouse.',
      'Medical staff, first-aid, and campus security operate 24/7 on-site.',
      'Respect electrical load limits and venue property.',
    ],
  },
];

export default function Rules() {
  const { isDark } = useDarkModeContext();
  const [ref, inView] = useInView();

  return (
    <>
      {/* Hero */}
      <section className="relative pt-28 pb-16 bg-gradient-to-br from-[#2B0938] via-[#170A2E] to-vice-dark-bg">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <h1 className="font-vice text-4xl sm:text-5xl text-white mb-3 tracking-wider">Street Code &amp; Rules</h1>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            Respect, fair play, and safety keep Leonida competitive and welcoming for every crew.
          </p>
        </div>
      </section>

      {/* Rule Cards */}
      <section ref={ref} className={`py-20 ${isDark ? 'bg-vice-dark-bg' : 'bg-[#FFFBF7]'}`}>
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <SectionHeading
            title="Official Syndicate Code"
            subtitle="Every operative agrees to uphold these rules upon registration"
          />

          <div className={`grid md:grid-cols-2 gap-6 ${inView ? 'animate-slide-up' : 'opacity-0'}`}>
            {ruleSections.map(({ icon: Icon, badge, badgeColor, title, points }) => (
              <Card key={title} className="p-6">
                <div className="flex items-center justify-between gap-2 mb-4">
                  <div className="flex items-center gap-2.5">
                    <Icon className={`w-6 h-6 ${isDark ? 'text-vice-cyan' : 'text-vice-pink'}`} />
                    <h3 className={`font-bold text-lg ${isDark ? 'text-white' : 'text-vice-black'}`}>{title}</h3>
                  </div>
                  <Badge color={badgeColor} size="sm">{badge}</Badge>
                </div>
                <ul className="space-y-2.5">
                  {points.map((pt) => (
                    <li
                      key={pt}
                      className={`text-sm leading-relaxed pl-3 border-l-2 ${
                        isDark ? 'border-vice-dark-surface text-vice-gray' : 'border-pink-200 text-gray-600'
                      }`}
                    >
                      {pt}
                    </li>
                  ))}
                </ul>
              </Card>
            ))}
          </div>

          <Card className="mt-10 p-6 text-center" vice>
            <p className={`text-sm ${isDark ? 'text-vice-gray' : 'text-gray-600'}`}>
              Need to report an incident or clarify a rule? Contact the Ethics &amp; Safety Desk at{' '}
              <a href={`mailto:${config.email}`} className={`font-semibold underline ${isDark ? 'text-vice-cyan' : 'text-vice-pink'}`}>
                {config.email}
              </a>{' '}
              or call our 24/7 Helpline ({config.phone}).
            </p>
          </Card>
        </div>
      </section>
    </>
  );
}
