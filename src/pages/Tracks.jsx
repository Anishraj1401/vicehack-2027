import { useState } from 'react';
import { useDarkModeContext } from '../context/DarkModeContext';
import config from '../config/eventConfig';
import SectionHeading from '../components/ui/SectionHeading';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';
import useInView from '../hooks/useInView';
import { Link } from 'react-router-dom';
import { HiChevronDown } from 'react-icons/hi';

function DistrictCard({ track, isExpanded, onToggle }) {
  const { isDark } = useDarkModeContext();

  return (
    <Card gradient={track.color} className="overflow-hidden">
      {track.image && (
        <div className="relative h-44 overflow-hidden">
          <img
            src={track.image}
            alt={`${track.name} — ${track.subtitle}`}
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0A0614]/85 via-transparent to-transparent" />
          <span className="absolute bottom-3 left-4 text-3xl">{track.icon}</span>
        </div>
      )}
      <button
        onClick={onToggle}
        className="w-full text-left p-6 focus:outline-none focus-visible:ring-2 focus-visible:ring-vice-cyan"
        aria-expanded={isExpanded}
      >
        <div className="flex items-start justify-between gap-3">
          <div>
            {!track.image && <span className="text-3xl block mb-2">{track.icon}</span>}
            <h3 className={`font-tech text-xs uppercase tracking-widest font-bold mb-1 ${isDark ? 'text-vice-cyan' : 'text-vice-pink'}`}>
              {track.name}
            </h3>
            <p className={`font-bold text-lg ${isDark ? 'text-white' : 'text-vice-black'}`}>
              {track.subtitle}
            </p>
          </div>
          <HiChevronDown
            className={`w-5 h-5 shrink-0 mt-1 transition-transform duration-300 ${
              isExpanded ? 'rotate-180' : ''
            } ${isDark ? 'text-vice-gray' : 'text-gray-400'}`}
          />
        </div>
        <p className={`text-sm mt-3 leading-relaxed ${isDark ? 'text-vice-gray' : 'text-gray-600'}`}>
          {track.description}
        </p>
      </button>

      {/* Expandable section */}
      <div className={`overflow-hidden transition-all duration-300 ${isExpanded ? 'max-h-[520px] opacity-100' : 'max-h-0 opacity-0'}`}>
        <div className={`px-6 pb-6 border-t ${isDark ? 'border-vice-dark-surface' : 'border-pink-100'}`}>
          <div className="mt-4">
            <h4 className={`font-semibold text-sm mb-3 ${isDark ? 'text-white' : 'text-vice-black'}`}>
              🎯 Sample Bounties &amp; Problem Statements
            </h4>
            <ul className="space-y-2">
              {track.problemStatements.map((ps, i) => (
                <li key={i} className={`text-sm pl-4 border-l-2 ${isDark ? 'border-vice-cyan text-vice-gray' : 'border-vice-pink text-gray-600'}`}>
                  {ps}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-4">
            <h4 className={`font-semibold text-sm mb-2 ${isDark ? 'text-white' : 'text-vice-black'}`}>
              🛠️ Suggested Loadout
            </h4>
            <div className="flex flex-wrap gap-2">
              {track.suggestedTech.map((tech) => (
                <Badge key={tech} color="cyan" size="sm">{tech}</Badge>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
}

export default function Tracks() {
  const { isDark } = useDarkModeContext();
  const [expandedId, setExpandedId] = useState(null);
  const [ref, inView] = useInView();

  return (
    <>
      {/* Hero */}
      <section className="relative pt-28 pb-16 bg-gradient-to-br from-[#2B0938] via-[#170A2E] to-vice-dark-bg">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <h1 className="font-vice text-4xl sm:text-5xl text-white mb-3 tracking-wider">Explore the Districts</h1>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            Six distinct territories across Leonida. Pick your turf, inspect the bounties, and build something unforgettable.
          </p>
        </div>
      </section>

      {/* District Cards */}
      <section ref={ref} className={`py-20 ${isDark ? 'bg-vice-dark-bg' : 'bg-[#FFFBF7]'}`}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <SectionHeading title="Stake Your Territory" subtitle="Click any district card to view sample problem statements and tech stacks" />
          <div className={`grid sm:grid-cols-2 lg:grid-cols-3 gap-6 ${inView ? 'animate-slide-up' : 'opacity-0'}`}>
            {config.tracks.map((track) => (
              <DistrictCard
                key={track.id}
                track={track}
                isExpanded={expandedId === track.id}
                onToggle={() => setExpandedId(expandedId === track.id ? null : track.id)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* District Rules */}
      <section className={`py-16 ${isDark ? 'bg-vice-dark-card' : 'bg-[#FFF5EE]'}`}>
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <SectionHeading title="District Rules" />
          <Card className="p-6 sm:p-8" vice>
            <ul className="space-y-4">
              {[
                { icon: '1️⃣', text: 'Each crew must lock in exactly ONE District (track) during registration.' },
                { icon: '🔒', text: 'District swaps are locked once the registration deadline passes.' },
                { icon: '🌴', text: 'Leonida Keys (Wildcard) accepts any custom problem statement — surprise the Syndicate!' },
                { icon: '🤝', text: 'Cross-crew collaboration is prohibited, though you can pull from open-source tools.' },
                { icon: '📝', text: 'Your submission must align with your chosen District to qualify for District prizes.' },
              ].map(({ icon, text }) => (
                <li key={text} className={`flex items-start gap-3 text-sm ${isDark ? 'text-vice-gray' : 'text-gray-600'}`}>
                  <span className="text-lg shrink-0">{icon}</span>
                  <span>{text}</span>
                </li>
              ))}
            </ul>
          </Card>
          <div className="text-center mt-8">
            <Link to="/register"><Button variant="primary">★ Pick Your District &amp; Join</Button></Link>
          </div>
        </div>
      </section>
    </>
  );
}
