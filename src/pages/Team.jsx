import { useDarkModeContext } from '../context/DarkModeContext';
import config from '../config/eventConfig';
import SectionHeading from '../components/ui/SectionHeading';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';
import useInView from '../hooks/useInView';
import { FaLinkedin } from 'react-icons/fa';

const avatarColors = [
  'from-vice-pink to-vice-orange',
  'from-vice-cyan to-blue-600',
  'from-emerald-500 to-teal-600',
  'from-purple-600 to-vice-pink',
  'from-amber-400 to-orange-500',
];

function getInitials(name) {
  return name
    .replace(/^(Dr\.|Prof\.)\s+/i, '')
    .split(' ')
    .map((part) => part[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();
}

function PersonCard({ person, index, badgeColor }) {
  const { isDark } = useDarkModeContext();
  const gradient = avatarColors[index % avatarColors.length];

  return (
    <Card className="p-6 flex flex-col justify-between text-center" vice={index === 0}>
      <div>
        <div className="relative w-24 h-24 mx-auto mb-4">
          {person.image ? (
            <img
              src={person.image}
              alt={`${person.name}, ${person.role}`}
              className="w-24 h-24 rounded-full object-cover object-top border-2 border-vice-cyan ring-2 ring-vice-pink/40 shadow-lg"
            />
          ) : (
            <div
              className={`w-24 h-24 rounded-full bg-gradient-to-br ${gradient} flex items-center justify-center text-white font-vice text-2xl tracking-wider shadow-lg`}
              role="img"
              aria-label={`Avatar for ${person.name}`}
            >
              {getInitials(person.name)}
            </div>
          )}
        </div>

        <h3 className={`font-bold text-lg mb-1 ${isDark ? 'text-white' : 'text-vice-black'}`}>
          {person.name}
        </h3>
        <p className={`text-sm font-medium mb-1 ${isDark ? 'text-vice-cyan' : 'text-vice-pink'}`}>
          {person.role}
        </p>
        <p className={`text-xs mb-3 ${isDark ? 'text-vice-gray' : 'text-gray-500'}`}>
          {person.affiliation}
        </p>
        {person.session && (
          <Badge color={badgeColor} size="sm" className="mb-4">
            {person.session}
          </Badge>
        )}
      </div>

      <div className={`pt-3 border-t ${isDark ? 'border-vice-dark-surface' : 'border-pink-100'}`}>
        <a
          href={person.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${person.name} on LinkedIn`}
          className={`inline-flex items-center gap-1.5 text-xs font-semibold transition-colors ${
            isDark ? 'text-vice-gray hover:text-vice-cyan' : 'text-gray-600 hover:text-vice-pink'
          }`}
        >
          <FaLinkedin className="w-4 h-4 text-[#0A66C2]" />
          Connect on LinkedIn
        </a>
      </div>
    </Card>
  );
}

export default function Team() {
  const { isDark } = useDarkModeContext();
  const [ref1, inView1] = useInView();
  const [ref2, inView2] = useInView();
  const [ref3, inView3] = useInView();

  return (
    <>
      {/* Hero */}
      <section className="relative pt-28 pb-16 bg-gradient-to-br from-[#2B0938] via-[#170A2E] to-vice-dark-bg">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <Badge color="gold" size="md" className="mb-4">★ Leonida Syndicate</Badge>
          <h1 className="font-vice text-4xl sm:text-5xl text-white mb-3 tracking-wider">
            Bosses, Fixers &amp; Speakers
          </h1>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            Meet the industry heavyweights, founders, and architects judging and mentoring your {config.hackathonDuration} run.
          </p>
        </div>
      </section>

      {/* Syndicate Bosses (Judges) */}
      <section ref={ref1} className={`py-20 ${isDark ? 'bg-vice-dark-bg' : 'bg-[#FFFBF7]'}`}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <SectionHeading
            title="Syndicate Bosses (Judges)"
            subtitle="Prove your execution in front of these domain leaders"
          />
          <div className={`grid sm:grid-cols-2 lg:grid-cols-4 gap-6 ${inView1 ? 'animate-slide-up' : 'opacity-0'}`}>
            {config.judges.map((judge, idx) => (
              <PersonCard key={judge.name} person={judge} index={idx} badgeColor="pink" />
            ))}
          </div>
        </div>
      </section>

      {/* Fixers (Mentors) */}
      <section ref={ref2} className={`py-20 ${isDark ? 'bg-vice-dark-card' : 'bg-[#FFF5EE]'}`}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <SectionHeading
            title="Fixers (Mentors)"
            subtitle="1-on-1 architecture reviews, debugging triage, and pitch coaching"
          />
          <div className={`grid sm:grid-cols-2 lg:grid-cols-4 gap-6 ${inView2 ? 'animate-slide-up' : 'opacity-0'}`}>
            {config.mentors.map((mentor, idx) => (
              <PersonCard key={mentor.name} person={mentor} index={idx + 1} badgeColor="cyan" />
            ))}
          </div>
        </div>
      </section>

      {/* Speakers */}
      <section ref={ref3} className={`py-20 ${isDark ? 'bg-vice-dark-bg' : 'bg-[#FFFBF7]'}`}>
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <SectionHeading
            title="Keynote Speakers"
            subtitle="High-voltage talks opening and closing AceHack 6.0"
          />
          <div className={`grid sm:grid-cols-2 gap-6 ${inView3 ? 'animate-slide-up' : 'opacity-0'}`}>
            {config.speakers.map((speaker, idx) => (
              <PersonCard key={speaker.name} person={speaker} index={idx + 2} badgeColor="gold" />
            ))}
          </div>

          <div className="text-center mt-12">
            <Button href={`mailto:${config.email}?subject=Mentor%20Inquiry%20-%20${encodeURIComponent(config.name)}`} variant="outline">
              Apply to Be a Fixer or Boss
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
