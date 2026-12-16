import { useState } from 'react';
import { useDarkModeContext } from '../context/DarkModeContext';
import config from '../config/eventConfig';
import SectionHeading from '../components/ui/SectionHeading';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';
import useInView from '../hooks/useInView';
import { HiSpeakerphone, HiCode, HiCloudDownload, HiExternalLink, HiAcademicCap } from 'react-icons/hi';

const announcements = [
  {
    date: 'Jan 15, 2027',
    tag: 'Live',
    color: 'green',
    title: 'Crew Registration Portal Officially Live!',
    body: 'Lock in your crew of 2–4 operatives and claim your Leonida District. Early squads get priority review for travel grants.',
  },
  {
    date: 'Jan 10, 2027',
    tag: 'Briefing',
    color: 'pink',
    title: 'Pre-Heist Fixer Workshops Announced',
    body: 'Join Fixers from IIT Delhi, Microsoft, Figma, and AWS for crash courses on Agentic AI, Neon UX, and Zero-Downtime Ship.',
  },
  {
    date: 'Jan 04, 2027',
    tag: 'Intel',
    color: 'cyan',
    title: 'Starter Kits & Cloud Credits Dropped',
    body: 'Clone our official boilerplate repos and claim partner API sandboxes below before the 36-hour clock starts.',
  },
  {
    date: 'Dec 20, 2026',
    tag: 'Partner',
    color: 'gold',
    title: 'ViceLabs Joins as 5-Star Title Sponsor',
    body: 'ViceLabs brings ₹5,00,000 in prize backing, internship fast-tracks, and free GPU compute credits for shortlisted crews.',
  },
];

const workshops = [
  { title: 'Agentic AI Ops & Multimodal Vision', host: 'Lucia Navarro (IIT Delhi)', status: 'Coming Soon', track: 'Downtown Leonida' },
  { title: 'ZK Proofs & Smart Contract Auditing', host: 'Marcus Vance (Polygon Labs)', status: 'Coming Soon', track: 'Vice Beach' },
  { title: 'High-Contrast Neon UI for 36h Sprints', host: 'Anika Gupta (Figma)', status: 'Coming Soon', track: 'All Districts' },
  { title: 'Zero-Downtime Cloud Shipping in 30 Min', host: 'Leo Nguyen (AWS)', status: 'Coming Soon', track: 'All Districts' },
];

const starterKits = [
  { name: 'React + Vite + Tailwind Vice Starter', stack: 'Frontend', url: config.socials.github },
  { name: 'FastAPI + PyTorch Agent Boilerplate', stack: 'AI / ML', url: config.socials.github },
  { name: 'Hardhat + Solidity + Viem Kit', stack: 'Web3', url: config.socials.github },
  { name: 'Node.js + Express + Prisma API', stack: 'Backend', url: config.socials.github },
];

const apiResources = [
  { name: 'Gemini API Quickstart', desc: 'Multimodal & agentic AI SDKs for rapid prototyping', url: 'https://ai.google.dev' },
  { name: 'Polygon Testnet Faucet', desc: 'Free test tokens & RPC endpoints for Vice Beach builds', url: 'https://polygon.technology' },
  { name: 'OpenFDA & FHIR Health APIs', desc: 'Public clinical & healthcare data for Port Gellhorn', url: 'https://open.fda.gov' },
];

export default function Updates() {
  const { isDark } = useDarkModeContext();
  const [downloaded, setDownloaded] = useState(null);
  const [ref, inView] = useInView();

  const handleTemplateDownload = (name, filename, content) => {
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
    setDownloaded(name);
    setTimeout(() => setDownloaded(null), 2500);
  };

  return (
    <>
      {/* Hero */}
      <section className="relative pt-28 pb-16 bg-gradient-to-br from-[#2B0938] via-[#170A2E] to-vice-dark-bg">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <h1 className="font-vice text-4xl sm:text-5xl text-white mb-3 tracking-wider">Dispatch &amp; Resources</h1>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            Live syndicate announcements, Fixer workshops, starter repositories, APIs, and submission templates.
          </p>
        </div>
      </section>

      {/* Announcements */}
      <section ref={ref} className={`py-20 ${isDark ? 'bg-vice-dark-bg' : 'bg-[#FFFBF7]'}`}>
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <SectionHeading title="Latest Dispatches" subtitle="Stay synced with every Leonida broadcast" />
          <div className={`space-y-4 ${inView ? 'animate-slide-up' : 'opacity-0'}`}>
            {announcements.map((a) => (
              <Card key={a.title} className="p-6">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <div className="flex items-center gap-2">
                    <HiSpeakerphone className={`w-5 h-5 ${isDark ? 'text-vice-cyan' : 'text-vice-pink'}`} />
                    <Badge color={a.color} size="sm">{a.tag}</Badge>
                  </div>
                  <span className={`text-xs ${isDark ? 'text-vice-gray' : 'text-gray-500'}`}>{a.date}</span>
                </div>
                <h3 className={`font-bold text-lg mb-1 ${isDark ? 'text-white' : 'text-vice-black'}`}>{a.title}</h3>
                <p className={`text-sm leading-relaxed ${isDark ? 'text-vice-gray' : 'text-gray-600'}`}>{a.body}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Workshop Materials */}
      <section className={`py-16 ${isDark ? 'bg-vice-dark-card' : 'bg-[#FFF5EE]'}`}>
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <SectionHeading title="Fixer Workshops" subtitle="Decks and recordings unlock right after each briefing" />
          <div className="grid sm:grid-cols-2 gap-6">
            {workshops.map((w) => (
              <Card key={w.title} className="p-6">
                <div className="flex items-center justify-between gap-2 mb-3">
                  <Badge color="cyan" size="sm">{w.track}</Badge>
                  <Badge color="gold" size="sm">{w.status}</Badge>
                </div>
                <h3 className={`font-bold text-base mb-1 flex items-center gap-2 ${isDark ? 'text-white' : 'text-vice-black'}`}>
                  <HiAcademicCap className="w-5 h-5 shrink-0 text-vice-pink" />
                  {w.title}
                </h3>
                <p className={`text-xs ${isDark ? 'text-vice-gray' : 'text-gray-500'}`}>Led by {w.host}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Starter Kits & API Links */}
      <section className={`py-20 ${isDark ? 'bg-vice-dark-bg' : 'bg-[#FFFBF7]'}`}>
        <div className="max-w-5xl mx-auto px-4 sm:px-6 grid lg:grid-cols-2 gap-8">
          <div>
            <SectionHeading title="Starter Kits" centered={false} />
            <div className="space-y-3">
              {starterKits.map((kit) => (
                <a key={kit.name} href={kit.url} target="_blank" rel="noopener noreferrer" className="block">
                  <Card className="p-4 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <HiCode className={`w-5 h-5 shrink-0 ${isDark ? 'text-vice-cyan' : 'text-vice-pink'}`} />
                      <div>
                        <p className={`font-semibold text-sm ${isDark ? 'text-white' : 'text-vice-black'}`}>{kit.name}</p>
                        <p className={`text-xs ${isDark ? 'text-vice-gray' : 'text-gray-500'}`}>{kit.stack}</p>
                      </div>
                    </div>
                    <HiExternalLink className={`w-4 h-4 ${isDark ? 'text-vice-gray' : 'text-gray-400'}`} />
                  </Card>
                </a>
              ))}
            </div>
          </div>

          <div>
            <SectionHeading title="Partner APIs" centered={false} />
            <div className="space-y-3">
              {apiResources.map((api) => (
                <a key={api.name} href={api.url} target="_blank" rel="noopener noreferrer" className="block">
                  <Card className="p-4 flex items-center justify-between gap-3">
                    <div>
                      <p className={`font-semibold text-sm ${isDark ? 'text-white' : 'text-vice-black'}`}>{api.name}</p>
                      <p className={`text-xs ${isDark ? 'text-vice-gray' : 'text-gray-500'}`}>{api.desc}</p>
                    </div>
                    <HiExternalLink className={`w-4 h-4 shrink-0 ${isDark ? 'text-vice-gray' : 'text-gray-400'}`} />
                  </Card>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Downloadable Templates */}
      <section className={`py-16 ${isDark ? 'bg-vice-dark-card' : 'bg-[#FFF5EE]'}`}>
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <SectionHeading title="Submission Templates" subtitle="Download official README and Pitch Deck outlines" />
          <div className="flex flex-wrap justify-center gap-4">
            <Button
              variant="primary"
              onClick={() =>
                handleTemplateDownload(
                  'README',
                  'ACEHACK6-README-TEMPLATE.md',
                  `# Project Title\n\n## Crew Name\n- Operative 1\n- Operative 2\n\n## Leonida District\n[Downtown Leonida / Vice Beach / Port Gellhorn / Kelly County / Grassrivers / Leonida Keys]\n\n## Problem & Solution\n\n## Architecture & Stack\n\n## Live Demo & Setup\n`
                )
              }
            >
              <HiCloudDownload className="w-5 h-5 mr-2" />
              Download README Template
            </Button>
            <Button
              variant="outline"
              onClick={() =>
                handleTemplateDownload(
                  'Pitch',
                  'ACEHACK6-PITCH-OUTLINE.txt',
                  `ACEHACK 6.0 PITCH DECK OUTLINE\n1. Hook & Problem (30s)\n2. Your Solution (30s)\n3. Live Product Demo (3m)\n4. Architecture & Scale (45s)\n5. Impact & Future Roadmap (30s)\n`
                )
              }
            >
              <HiCloudDownload className="w-5 h-5 mr-2" />
              Download Pitch Outline
            </Button>
          </div>
          {downloaded && (
            <p className="text-xs text-vice-green font-semibold mt-4">Downloaded {downloaded} template!</p>
          )}
        </div>
      </section>
    </>
  );
}
