import { useDarkModeContext } from '../context/DarkModeContext';
import config from '../config/eventConfig';
import SectionHeading from '../components/ui/SectionHeading';
import Card from '../components/ui/Card';
import ProgressBar from '../components/ui/ProgressBar';
import Accordion from '../components/ui/Accordion';
import Badge from '../components/ui/Badge';
import useInView from '../hooks/useInView';

function RadarChart({ criteria, isDark }) {
  const cx = 160;
  const cy = 155;
  const maxR = 100;
  const maxWeight = 30;
  const n = criteria.length;

  const getPoint = (index, ratio) => {
    const angle = (Math.PI * 2 * index) / n - Math.PI / 2;
    return [cx + maxR * ratio * Math.cos(angle), cy + maxR * ratio * Math.sin(angle)];
  };

  const rings = [0.33, 0.66, 1];
  const dataPoints = criteria
    .map((c, i) => getPoint(i, c.weight / maxWeight).join(','))
    .join(' ');

  return (
    <svg
      viewBox="0 0 320 310"
      className="w-full max-w-xs mx-auto"
      role="img"
      aria-label="Pentagon radar chart showing judging criteria weightages"
    >
      {rings.map((r) => (
        <polygon
          key={r}
          points={criteria.map((_, i) => getPoint(i, r).join(',')).join(' ')}
          fill="none"
          stroke={isDark ? '#3B2D5E' : '#FBCFE8'}
          strokeWidth="1.5"
        />
      ))}

      {criteria.map((_, i) => {
        const [x, y] = getPoint(i, 1);
        return (
          <line
            key={i}
            x1={cx}
            y1={cy}
            x2={x}
            y2={y}
            stroke={isDark ? '#3B2D5E' : '#FBCFE8'}
            strokeWidth="1"
          />
        );
      })}

      <polygon
        points={dataPoints}
        fill="rgba(255, 46, 147, 0.28)"
        stroke="#00E5FF"
        strokeWidth="2.5"
      />

      {criteria.map((c, i) => {
        const [px, py] = getPoint(i, c.weight / maxWeight);
        const [lx, ly] = getPoint(i, 1.24);
        return (
          <g key={c.name}>
            <circle cx={px} cy={py} r="4.5" fill="#FFD166" stroke="#FF2E93" strokeWidth="2" />
            <text
              x={lx}
              y={ly}
              textAnchor="middle"
              dominantBaseline="middle"
              fill={isDark ? '#E2E8F0' : '#110B20'}
              fontSize="10"
              fontWeight="600"
            >
              {c.name.split(' ')[0]} ({c.weight}%)
            </text>
          </g>
        );
      })}
    </svg>
  );
}

export default function Judging() {
  const { isDark } = useDarkModeContext();
  const [ref, inView] = useInView();

  const rounds = [
    {
      title: 'Round 1 — Radar Screening',
      icon: '📡',
      desc: 'All submitted projects are screened for completeness, District alignment, and core innovation. Top 30% advance.',
    },
    {
      title: 'Round 2 — Syndicate Pitch',
      icon: '🎙️',
      desc: 'Shortlisted crews deliver a crisp 5-minute live demo followed by 3 minutes of Q&A with District Syndicate Bosses.',
    },
    {
      title: 'Final Round — Kingpin Showdown',
      icon: '👑',
      desc: 'Top 10 crews hit the main stage for an 8-minute live showcase + 5-minute deep-dive Q&A to crown the Grand Kingpin.',
    },
  ];

  const tips = [
    {
      question: 'How to score max points on Originality?',
      answer: 'Solve a real problem with a distinct angle. Show why existing solutions fall short and what makes your approach unmistakably sharper.',
    },
    {
      question: 'How to ace Technical Execution?',
      answer: 'Ship a working, deployed build over fragile slideware. Clean architecture, solid error handling, and real live functionality win bosses over.',
    },
    {
      question: 'How to prove Real-World Impact?',
      answer: 'Quantify who benefits and how your product scales beyond the 36-hour sprint. Concrete metrics beat hand-waving.',
    },
    {
      question: 'How to nail Craft & UX?',
      answer: 'Make every screen feel intentional — clear hierarchy, responsive mobile support, accessible contrast, and smooth states.',
    },
    {
      question: 'How to deliver a killer Pitch & Demo?',
      answer: 'Lead with a 20-second hook, jump straight into the live product demo, and rehearse transitions so zero seconds are wasted.',
    },
  ];

  const colors = ['bg-vice-pink', 'bg-vice-cyan', 'bg-vice-orange', 'bg-vice-gold', 'bg-vice-purple'];

  return (
    <>
      {/* Hero */}
      <section className="relative pt-28 pb-16 overflow-hidden bg-[#0A0614]">
        <img
          src="/images/scene-chase.jpg"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#2B0938]/80 via-[#170A2E]/75 to-[#0A0614]" />
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <h1 className="font-vice text-4xl sm:text-5xl text-white mb-3 tracking-wider">Syndicate Evaluation</h1>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            How our Syndicate Bosses score your build — and how your crew can hit 5-star perfection.
          </p>
        </div>
      </section>

      {/* Weightages + Radar Chart */}
      <section ref={ref} className={`py-20 ${isDark ? 'bg-vice-dark-bg' : 'bg-[#FFFBF7]'}`}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <SectionHeading title="Scoring Rubric" subtitle="100-point scale across five core pillars" />
          <div className={`grid lg:grid-cols-2 gap-10 items-center ${inView ? 'animate-slide-up' : 'opacity-0'}`}>
            <Card className="p-6 sm:p-8 space-y-5">
              {config.judgingCriteria.map((c, idx) => (
                <div key={c.name}>
                  <ProgressBar value={c.weight} label={c.name} color={colors[idx % colors.length]} />
                  <p className={`text-xs mt-1 ${isDark ? 'text-vice-gray' : 'text-gray-500'}`}>{c.description}</p>
                </div>
              ))}
            </Card>
            <Card className="p-6 flex flex-col items-center" vice>
              <Badge color="cyan" size="sm" className="mb-3">WEIGHT RADAR</Badge>
              <RadarChart criteria={config.judgingCriteria} isDark={isDark} />
            </Card>
          </div>
        </div>
      </section>

      {/* Rounds */}
      <section className={`py-16 ${isDark ? 'bg-vice-dark-card' : 'bg-[#FFF5EE]'}`}>
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <SectionHeading title="Elimination Rounds" subtitle="Three stages from submission to the crown" />
          <div className="grid md:grid-cols-3 gap-6">
            {rounds.map((r) => (
              <Card key={r.title} className="p-6">
                <span className="text-3xl block mb-3">{r.icon}</span>
                <h3 className={`font-bold text-base mb-2 ${isDark ? 'text-white' : 'text-vice-black'}`}>{r.title}</h3>
                <p className={`text-sm leading-relaxed ${isDark ? 'text-vice-gray' : 'text-gray-600'}`}>{r.desc}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Tips */}
      <section className={`py-20 ${isDark ? 'bg-vice-dark-bg' : 'bg-[#FFFBF7]'}`}>
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <SectionHeading title="Bosses' Playbook" subtitle="Insider tips to maximize your score" />
          <Accordion items={tips} />
        </div>
      </section>
    </>
  );
}
