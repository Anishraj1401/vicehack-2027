// ============================================================================
// ACEHACK 6.0 — EVENT CONFIGURATION FILE
// ============================================================================
// Update values below to customize the hackathon website.
// Placeholder values are marked with [REPLACE] comments.
// ============================================================================

const eventConfig = {
  // ── Event Identity ──────────────────────────────────────────────────────
  name: "AceHack 6.0",
  editionNumber: 6,
  subtitle: "Code the City — GTA 6 Edition",
  fullName: "AceHack 6.0: Code the City",
  tagline: "Six editions in the making. High stakes, neon nights, 36 hours to build something legendary.", // [REPLACE]
  themeStory:
    "Why GTA 6? Because AceHack 6.0 marks our 6th chapter — and just like the most anticipated Chapter 6 in gaming, we're leveling up into a massive Vice City open-world hackathon.",
  organizer: "University of Engineering & Management (UEM)",
  organizerShort: "UEM",
  organizerTagline: "Good Education, Good Jobs",
  councilName: "Institution's Innovation Council (IIC)",
  councilSubtitle: "Ministry of HRD Initiative",
  organizerClub: "Institution's Innovation Council (IIC) & AceHack Crew",
  logo: "/images/acehack-logo.png",
  organizerLogo: "/images/uem-logo.png",
  councilLogo: "/images/iic-logo.png",
  heroBgImage: "/images/hero-vice-bg.jpg",
  description:
    "The 6th edition of AceHack — hosted by UEM & IIC with a GTA 6 / Vice City theme: 36 hours of high-stakes building, neon nights, and next-gen innovation.", // [REPLACE]

  // ── Dates & Times (ISO 8601) ────────────────────────────────────────────
  registrationOpen: "2027-01-15T00:00:00+05:30", // [REPLACE]
  registrationDeadline: "2027-03-01T23:59:59+05:30", // [REPLACE]
  shortlistAnnouncement: "2027-03-10T12:00:00+05:30", // [REPLACE]
  eventStart: "2027-03-28T09:00:00+05:30", // [REPLACE]
  eventEnd: "2027-03-29T21:00:00+05:30", // [REPLACE]
  hackathonDuration: "36 hours", // [REPLACE]

  // ── Format & Venue ──────────────────────────────────────────────────────
  format: "Hybrid", // "In-person" | "Online" | "Hybrid" [REPLACE]
  venue: {
    name: "UEM Campus Safehouse & Convention Arena", // [REPLACE]
    address: "University of Engineering & Management, Gurukul Campus, Jaipur / Kolkata", // [REPLACE]
    city: "Jaipur", // [REPLACE]
    state: "Rajasthan", // [REPLACE]
    country: "India", // [REPLACE]
    mapEmbedUrl:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3550.0!2d75.70!3d27.21!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1", // [REPLACE]
    onlinePlatform: "Discord + Devfolio", // [REPLACE]
  },

  // ── Team Rules ("Crew" Rules) ───────────────────────────────────────────
  teamSize: { min: 2, max: 4 }, // [REPLACE]
  crossCollegeAllowed: true,
  crossCountryAllowed: false,

  // ── Contact ─────────────────────────────────────────────────────────────
  email: "dispatch@acehack6.dev", // [REPLACE]
  phone: "+91 98765 43210", // [REPLACE]

  // ── Social Links ────────────────────────────────────────────────────────
  socials: {
    instagram: "https://instagram.com/acehack_uem", // [REPLACE]
    linkedin: "https://linkedin.com/company/acehack", // [REPLACE]
    x: "https://x.com/acehack_uem", // [REPLACE]
    discord: "https://discord.gg/acehack6", // [REPLACE]
    youtube: "https://youtube.com/@acehack", // [REPLACE]
    telegram: "https://t.me/acehack6", // [REPLACE]
    whatsapp: "https://chat.whatsapp.com/acehack6", // [REPLACE]
    devfolio: "https://acehack6.devfolio.co", // [REPLACE]
    github: "https://github.com/acehack6", // [REPLACE]
  },

  // ── Quick Stats ─────────────────────────────────────────────────────────
  stats: {
    expectedParticipants: "5000+",
    prizePool: "₹10,00,000",
    tracks: 6,
    mentors: "50+",
    colleges: "500+",
    states: "28+",
  },

  // ── Registration ────────────────────────────────────────────────────────
  registrationUrl: "https://acehack6.devfolio.co", // [REPLACE]

  // ── Tracks ("Districts") ────────────────────────────────────────────────
  tracks: [
    {
      id: "ai-ml",
      name: "Downtown Leonida",
      subtitle: "AI & Autonomous Agents",
      icon: "🧠",
      image: "/images/panel-supercar.jpg",
      color: "from-[#FF2E93] to-[#FF7A38]",
      description:
        "Engineer street-smart intelligence. Build autonomous agents, real-time vision pipelines, and multimodal AI systems built for high-stakes cities.",
      problemStatements: [
        "Build a real-time urban dispatch & emergency response copilot using multimodal AI.",
        "Create an autonomous code-auditing agent that spots security exploits before deployment.",
        "Design a predictive model for metro & highway gridlock optimization across mega-cities.",
      ],
      suggestedTech: ["Python", "PyTorch", "Gemini API", "Hugging Face", "OpenCV"],
    },
    {
      id: "web3",
      name: "Vice Beach",
      subtitle: "FinTech, Web3 & Digital Economy",
      icon: "💎",
      image: "/images/panel-vice-girl.jpg",
      color: "from-[#00E5FF] to-[#3B82F6]",
      description:
        "Own the neon economy. Build transparent payment rails, fraud-proof smart contracts, and decentralized creator economies.",
      problemStatements: [
        "Build a zero-knowledge credential & age-verification wallet for instant onboarding.",
        "Create a real-time anomaly detector for suspicious on-chain & UPI transactions.",
        "Design a programmable royalty-split engine for indie game & music studios.",
      ],
      suggestedTech: ["Solidity", "Polygon", "TypeScript", "Viem", "ZK Proofs"],
    },
    {
      id: "healthtech",
      name: "Port Gellhorn",
      subtitle: "HealthTech & Bio-Safety",
      icon: "🚑",
      image: "/images/panel-boat.jpg",
      color: "from-[#10B981] to-[#00E5FF]",
      description:
        "Keep the city alive. Build rapid triage tools, wearable telemetry, mental wellness platforms, and accessible diagnostics.",
      problemStatements: [
        "Build an offline-first emergency triage assistant for ambulance paramedics.",
        "Create a wearable fatigue & stress monitor for night-shift workers and drivers.",
        "Design a real-time blood bank & ICU bed availability network across clinics.",
      ],
      suggestedTech: ["React", "Node.js", "TensorFlow Lite", "FHIR API", "Flutter"],
    },
    {
      id: "edtech",
      name: "Kelly County",
      subtitle: "Gaming, AR/VR & EdTech",
      icon: "🕹️",
      image: "/images/panel-wheelie.jpg",
      color: "from-[#FFD166] to-[#FF7A38]",
      description:
        "Reimagine interactive worlds and hands-on learning. Procedural 3D environments, gamified skill labs, and next-gen spatial UI.",
      problemStatements: [
        "Build an interactive 3D simulation lab for teaching cybersecurity & network defense.",
        "Create an AI-powered NPC dialogue & quest engine for educational RPGs.",
        "Design a WebXR accessibility trainer for spatial navigation and STEM concepts.",
      ],
      suggestedTech: ["Three.js", "WebGL", "Unity", "Next.js", "WebRTC"],
    },
    {
      id: "sustainability",
      name: "Grassrivers",
      subtitle: "ClimateTech & Smart Cities",
      icon: "🌴",
      image: "/images/panel-gator.jpg",
      color: "from-[#22C55E] to-[#14B8A6]",
      description:
        "Protect the coast and wetlands. Coastal flood sensors, clean-grid routing, urban heat mapping, and smart waste logistics.",
      problemStatements: [
        "Build a coastal flood early-warning dashboard combining satellite & IoT sensor feeds.",
        "Create an EV charging & micro-grid load balancer for dense apartment blocks.",
        "Design an AI waste-sorting & recycling incentive network for municipalities.",
      ],
      suggestedTech: ["IoT", "React Native", "Google Maps API", "Python", "Arduino"],
    },
    {
      id: "open-innovation",
      name: "Leonida Keys",
      subtitle: "Open Innovation (Wildcard)",
      icon: "🚁",
      image: "/images/panel-heli.jpg",
      color: "from-[#FF2E93] to-[#8B5CF6]",
      description:
        "No rules, no borders. Pull off an audacious cross-domain build that doesn't fit inside a single district.",
      problemStatements: [
        "Solve any high-impact problem you're obsessed with — zero domain constraints.",
        "Fuse two or more districts into a single killer product or developer tool.",
        "Reinvent an everyday workflow using cutting-edge hardware, AI, or spatial computing.",
      ],
      suggestedTech: ["Any stack", "Your ambition", "Fast shipping", "Pure hustle"],
    },
  ],

  // ── Prizes ("The Take") ─────────────────────────────────────────────────
  prizes: {
    overall: [
      { position: "👑 Grand Kingpin", prize: "₹3,00,000", extras: "Trophy + Fast-track internships" },
      { position: "🥈 Syndicate — 2nd", prize: "₹1,50,000", extras: "Trophy + Neon Swag Crate" },
      { position: "🥉 Syndicate — 3rd", prize: "₹75,000", extras: "Trophy + Neon Swag Crate" },
    ],
    trackWise: "₹25,000 per District Winner",
    special: [
      { title: "Best Rookie Crew", prize: "₹25,000", description: "For first-time hackathon crews" },
      { title: "Best Neon UI/UX", prize: "₹25,000", description: "Sharpest visual craft & interaction" },
      { title: "Best Use of AI", prize: "₹25,000", description: "Sponsored by ViceLabs" },
      { title: "People's Choice", prize: "₹15,000", description: "Highest-voted demo on the floor" },
    ],
    benefits: [
      "Verified digital badges & UEM/IIC certificates for all",
      "Direct interview pipelines with sponsor engineering teams",
      "1-on-1 architecture reviews with Fixers (mentors)",
      "Free domain names, GPU & cloud credits",
      "Limited-edition AceHack 6.0 neon swag drops",
      "24/7 Hardware & IoT Lab access",
    ],
  },

  // ── Judging Criteria ────────────────────────────────────────────────────
  judgingCriteria: [
    { name: "Originality", weight: 25, description: "Boldness of concept and fresh angle on the problem" },
    { name: "Technical Execution", weight: 25, description: "Clean architecture, working code, and reliability" },
    { name: "Real-World Impact", weight: 20, description: "Practical value, scalability, and market fit" },
    { name: "Craft & UX", weight: 15, description: "Visual polish, responsiveness, and user flow" },
    { name: "Pitch & Demo", weight: 15, description: "Live demo clarity, storytelling, and Q&A sharpness" },
  ],

  // ── Schedule ("Heist Blueprint") ────────────────────────────────────────
  schedule: [
    {
      phase: "Crew Registration Opens",
      badgeIcon: "🕶️",
      date: "Jan 15, 2027",
      time: "",
      description: "Lock in your alias, assemble a crew of 2–4, and pick your Leonida District.",
      badge: "1-Star Wanted",
    },
    {
      phase: "Registration Locks",
      badgeIcon: "🔐",
      date: "Mar 1, 2027",
      time: "11:59 PM IST",
      description: "Final cutoff for crew rosters and district selection.",
      badge: "2-Star Wanted",
    },
    {
      phase: "Crew Shortlist Dropped",
      badgeIcon: "📡",
      date: "Mar 10, 2027",
      time: "12:00 PM IST",
      description: "Selected crews receive UEM Safehouse clearance and travel grant confirmations.",
      badge: "Clearance Pass",
    },
    {
      phase: "Opening Briefing",
      badgeIcon: "🎙️",
      date: "Mar 28, 2027",
      time: "9:00 AM IST",
      description: "Keynote kickoff with UEM & IIC leadership, district briefings, and Street Code rules.",
      badge: "3-Star Wanted",
    },
    {
      phase: "The 36-Hour Sprint Begins",
      badgeIcon: "⚡",
      date: "Mar 28, 2027",
      time: "10:00 AM IST",
      description: "Clocks start ticking. 36 hours to ship a working product from scratch.",
      badge: "4-Star Wanted",
    },
    {
      phase: "Fixer Office Hours",
      badgeIcon: "🛠️",
      date: "Mar 28, 2027",
      time: "2:00 PM – 6:00 PM",
      description: "1-on-1 sessions with industry Fixers for debugging, cloud setup, and pitch prep.",
      badge: "Fixer Assist",
    },
    {
      phase: "Midnight Neon Drop",
      badgeIcon: "🌴",
      date: "Mar 29, 2027",
      time: "12:00 AM IST",
      description: "Surprise midnight side-mission with instant hardware & cash bounties!",
      badge: "Night Ops",
    },
    {
      phase: "Final Code Freeze",
      badgeIcon: "📦",
      date: "Mar 29, 2027",
      time: "10:00 AM IST",
      description: "Push final commits, upload your pitch deck, and lock your demo link.",
      badge: "Code Lock",
    },
    {
      phase: "Syndicate Showdown",
      badgeIcon: "⚖️",
      date: "Mar 29, 2027",
      time: "4:00 PM – 7:00 PM",
      description: "Live demos and rapid-fire Q&A in front of the Syndicate Bosses.",
      badge: "5-Star Wanted",
    },
    {
      phase: "Kingpin Coronation",
      badgeIcon: "👑",
      date: "Mar 29, 2027",
      time: "8:00 PM IST",
      description: "Winners take the pool! Closing ceremony and AceHack 6.0 celebration.",
      badge: "6-Star Legend",
    },
  ],

  // ── Team / People ───────────────────────────────────────────────────────
  judges: [
    {
      name: "Dr. Aria Patel",
      role: "Syndicate Boss — Downtown Leonida",
      affiliation: "Google DeepMind",
      linkedin: "https://linkedin.com/in/placeholder",
      image: "/images/avatar-aria.jpg",
      session: "Judging Panel A",
    },
    {
      name: "Marcus Vance",
      role: "Syndicate Boss — Vice Beach",
      affiliation: "Polygon Labs",
      linkedin: "https://linkedin.com/in/placeholder",
      image: "/images/avatar-marcus.jpg",
      session: "Judging Panel B",
    },
    {
      name: "Priya Sharma",
      role: "Syndicate Boss — Port Gellhorn",
      affiliation: "Practo",
      linkedin: "https://linkedin.com/in/placeholder",
      image: "/images/avatar-priya.jpg",
      session: "Judging Panel C",
    },
    {
      name: "James Okafor",
      role: "Syndicate Boss — Leonida Keys",
      affiliation: "Y Combinator",
      linkedin: "https://linkedin.com/in/placeholder",
      image: "/images/avatar-james.jpg",
      session: "Final Showdown",
    },
  ],
  mentors: [
    {
      name: "Lucia Navarro",
      role: "Chief Fixer — AI & Vision",
      affiliation: "IIT Delhi",
      linkedin: "https://linkedin.com/in/placeholder",
      image: "/images/avatar-lucia.jpg",
      session: "Workshop: Agentic AI Ops",
    },
    {
      name: "Jason Cole",
      role: "Systems Fixer — Full-Stack",
      affiliation: "Microsoft",
      linkedin: "https://linkedin.com/in/placeholder",
      image: "/images/avatar-jason.jpg",
      session: "Office Hours: Mar 28, 2–4 PM",
    },
    {
      name: "Anika Gupta",
      role: "Design Fixer — Neon UI/UX",
      affiliation: "Figma",
      linkedin: "https://linkedin.com/in/placeholder",
      image: "/images/avatar-anika.jpg",
      session: "Workshop: High-Contrast UX",
    },
    {
      name: "Leo Nguyen",
      role: "Cloud Fixer — Infra & Scale",
      affiliation: "AWS",
      linkedin: "https://linkedin.com/in/placeholder",
      image: "/images/avatar-leo.jpg",
      session: "Workshop: Zero-Downtime Ship",
    },
  ],
  speakers: [
    {
      name: "Kavya Iyer",
      role: "Opening Keynote",
      affiliation: "CEO, NovaTech",
      linkedin: "https://linkedin.com/in/placeholder",
      image: "/images/avatar-kavya.jpg",
      session: "Opening: Building Bold Systems",
    },
    {
      name: "Samuel Brooks",
      role: "Closing Keynote",
      affiliation: "Partner, Sequoia Capital",
      linkedin: "https://linkedin.com/in/placeholder",
      image: "/images/avatar-samuel.jpg",
      session: "Closing: From 36 Hours to Series A",
    },
  ],

  // ── Sponsors ────────────────────────────────────────────────────────────
  sponsors: {
    title: [
      { name: "ViceLabs", logo: null, url: "https://example.com", contribution: "5-Star Title Partner — ₹5,00,000" },
    ],
    gold: [
      { name: "NeonCloud", logo: null, url: "https://example.com", contribution: "4-Star Gold — ₹2,50,000" },
      { name: "DataVault", logo: null, url: "https://example.com", contribution: "4-Star Gold — ₹2,50,000" },
    ],
    silver: [
      { name: "SynthStack", logo: null, url: "https://example.com", contribution: "3-Star Silver — ₹1,00,000" },
      { name: "ByteDrift", logo: null, url: "https://example.com", contribution: "3-Star Silver — ₹1,00,000" },
      { name: "PalmGrid", logo: null, url: "https://example.com", contribution: "3-Star Silver — ₹1,00,000" },
    ],
    community: [
      { name: "MLH", logo: null, url: "https://mlh.io", contribution: "Community Partner" },
      { name: "Devfolio", logo: null, url: "https://devfolio.co", contribution: "Platform Partner" },
      { name: "GitHub Education", logo: null, url: "https://education.github.com", contribution: "Community Partner" },
    ],
  },

  // ── Past Editions (AceHack 1.0 → 5.0 leading up to 6.0) ─────────────────
  editionHistory: [
    { edition: "AceHack 1.0", year: "2022", theme: "Genesis Chapter", highlight: "Where the UEM hackathon legacy began" },
    { edition: "AceHack 2.0", year: "2023", theme: "National Expansion", highlight: "Crossed 1,000+ builders across states" },
    { edition: "AceHack 3.0", year: "2024", theme: "AI & Cloud Wave", highlight: "Backed by IIC & industry partners" },
    { edition: "AceHack 4.0", year: "2025", theme: "Next-Gen Builders", highlight: "1,800+ participants & 270 shipped builds" },
    { edition: "AceHack 5.0", year: "2026", theme: "Scale Beyond Borders", highlight: "3,200+ builders & 480 live prototypes" },
    { edition: "AceHack 6.0", year: "2027", theme: "GTA 6 / Vice City Edition", highlight: "Our 6th edition — 5,000+ builders!" },
  ],
  pastEditions: [
    {
      year: 2026,
      name: "AceHack 5.0: Scale Beyond Borders",
      participants: 3200,
      colleges: 320,
      states: 24,
      projects: 480,
      winners: [
        { team: "Crew OceanView", project: "FloodPulse — Coastal Radar AI", track: "Grassrivers" },
        { team: "Crew Starfish", project: "MedDispatch — Ambulance Copilot", track: "Port Gellhorn" },
        { team: "Crew Neon86", project: "ZeroPay — ZK Fraud Shield", track: "Vice Beach" },
      ],
    },
    {
      year: 2025,
      name: "AceHack 4.0: Next-Gen Builders",
      participants: 1800,
      colleges: 180,
      states: 18,
      projects: 270,
      winners: [
        { team: "Crew Malibu", project: "CyberSim 3D — Threat Trainer", track: "Kelly County" },
        { team: "Crew Prawn", project: "GridLock — Traffic Predictor", track: "Downtown Leonida" },
        { team: "Crew Keys", project: "VoiceNav — Accessible Transit", track: "Leonida Keys" },
      ],
    },
  ],

  // ── FAQs ────────────────────────────────────────────────────────────────
  faqs: [
    {
      q: "Why is AceHack 6.0 themed around GTA 6?",
      a: "Because this is our 6th annual hackathon! Pairing AceHack 6.0 with the GTA 6 / Vice City aesthetic celebrates six editions of bold student innovation — bigger map, higher stakes, and neon nights.",
    },
    {
      q: "Who organizes AceHack 6.0?",
      a: "AceHack 6.0 is organized by the University of Engineering & Management (UEM) in collaboration with the Institution's Innovation Council (IIC — Ministry of HRD Initiative).",
    },
    {
      q: "Who can join AceHack 6.0?",
      a: "Any student currently enrolled in a recognized educational institution (undergraduate, postgraduate, or PhD) can join. No upper age limit!",
    },
    {
      q: "Do I need prior hackathon experience?",
      a: "Not at all! First-time builders (Rookie Crews) are welcome. Our Fixers host hands-on workshops and 1-on-1 office hours to help you ship.",
    },
    {
      q: "Is there any entry fee?",
      a: "Zero! AceHack 6.0 is completely free. Meals, energy drinks, swag, and 24/7 workspace at the UEM Safehouse are covered.",
    },
    {
      q: "Can I compete solo?",
      a: "Crews must have 2–4 members. Looking for teammates? Hop into our Discord server and post in #recruit-a-crew!",
    },
    {
      q: "Can my crew have members from different colleges?",
      a: "Yes! Cross-college crews are encouraged. Diverse skill sets win championships.",
    },
    {
      q: "What should I pack for the Safehouse?",
      a: "Laptop, charger, student ID, government photo ID, any hardware components, toiletries, and your sharpest focus!",
    },
    {
      q: "Can we write code before the hackathon starts?",
      a: "No. All project code and assets must be created during the 36-hour sprint. Brainstorming and wireframes beforehand are totally fine.",
    },
    {
      q: "Are travel reimbursements available?",
      a: "Limited travel grants are available for outstation crews who apply during registration. Priority goes to distant states and underrepresented colleges.",
    },
    {
      q: "How does judging work?",
      a: "Projects pass through preliminary screening, live District demos, and the top-10 Syndicate Showdown. Check the Judging Criteria page for the exact rubric.",
    },
    {
      q: "Are meals and rest zones provided?",
      a: "Yes! Breakfast, lunch, dinner, midnight snacks, and unlimited coffee are included, along with quiet resting zones inside the venue.",
    },
  ],

  // ── Eligibility Docs ───────────────────────────────────────────────────
  requiredDocuments: [
    "Valid college/university ID card",
    "Government-issued photo ID (Aadhaar/Passport/Voter ID)",
    "Enrollment proof (bonafide certificate or fee receipt)",
    "Passport-size photograph",
  ],

  // ── SEO & Meta ──────────────────────────────────────────────────────────
  seo: {
    title: "AceHack 6.0: Code the City | GTA 6 Edition Hackathon — UEM & IIC",
    description:
      "The 6th edition of AceHack goes GTA 6 / Vice City! Hosted by UEM & IIC. 36 hours, ₹10L+ prizes, 5000+ builders. Join the crew now!",
    keywords:
      "acehack, acehack 6.0, uem, iic, gta 6 hackathon, vice city hackathon, coding competition, national hackathon 2027",
    ogImage: "/images/hero-vice-bg.jpg",
    url: "https://acehack6.dev", // [REPLACE]
  },
};

export default eventConfig;
