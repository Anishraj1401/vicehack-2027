import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useDarkModeContext } from '../context/DarkModeContext';
import config from '../config/eventConfig';
import SectionHeading from '../components/ui/SectionHeading';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';
import {
  HiPlus,
  HiTrash,
  HiCheckCircle,
  HiUser,
  HiUserGroup,
  HiCode,
  HiSpeakerphone,
  HiClipboardCopy,
  HiLogin,
} from 'react-icons/hi';

const initialMember = { name: '', email: '', college: '' };

const statusSteps = ['Registered', 'Shortlisted', 'Confirmed', 'Submitted', 'Result'];

export default function Registration() {
  const { isDark } = useDarkModeContext();
  const [activeTab, setActiveTab] = useState('register'); // 'register' | 'login' | 'portal'
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    teamName: '',
    leaderName: '',
    leaderEmail: '',
    leaderPhone: '',
    college: '',
    city: '',
    track: '',
    agreeRules: false,
  });
  const [members, setMembers] = useState([{ ...initialMember }]);
  const [errors, setErrors] = useState({});

  const [loginForm, setLoginForm] = useState({ email: '', password: '' });
  const [loginError, setLoginError] = useState('');

  const [portalSection, setPortalSection] = useState('team');
  const [inviteEmail, setInviteEmail] = useState('');
  const [invitedList, setInvitedList] = useState(['lucia.dev@college.edu', 'jason.ai@college.edu']);
  const [inviteCode] = useState('ACE6-2027-VICE');
  const [copiedCode, setCopiedCode] = useState(false);

  const [profile, setProfile] = useState({
    name: 'Lucia Navarro',
    email: 'lucia@lit.edu',
    college: config.organizer,
    role: 'Full-Stack Operative',
    github: 'https://github.com/vice-lucia',
    tshirtSize: 'M',
  });
  const [profileSaved, setProfileSaved] = useState(false);

  const [project, setProject] = useState({
    title: '',
    description: '',
    repoUrl: '',
    demoUrl: '',
  });
  const [projectErrors, setProjectErrors] = useState({});
  const [projectSaved, setProjectSaved] = useState(false);
  const [currentStatusStep, setCurrentStatusStep] = useState(0);

  const validateRegistration = () => {
    const e = {};
    if (!formData.teamName.trim()) e.teamName = 'Crew name is required';
    if (!formData.leaderName.trim()) e.leaderName = 'Leader name is required';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.leaderEmail)) e.leaderEmail = 'Valid email required';
    if (!/^\+?\d{10,15}$/.test(formData.leaderPhone.replace(/\s/g, ''))) e.leaderPhone = 'Valid phone required';
    if (!formData.college.trim()) e.college = 'College is required';
    if (!formData.city.trim()) e.city = 'City is required';
    if (!formData.track) e.track = 'Select a Leonida District';
    if (!formData.agreeRules) e.agreeRules = 'You must agree to the Street Code';
    members.forEach((m, i) => {
      if (!m.name.trim()) e[`member_${i}_name`] = 'Required';
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(m.email)) e[`member_${i}_email`] = 'Valid email required';
    });
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleRegisterSubmit = (ev) => {
    ev.preventDefault();
    if (validateRegistration()) {
      setSubmitted(true);
      setIsLoggedIn(true);
      setProfile((p) => ({
        ...p,
        name: formData.leaderName,
        email: formData.leaderEmail,
        college: formData.college,
      }));
    }
  };

  const handleLogin = (ev) => {
    ev.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(loginForm.email) || loginForm.password.length < 6) {
      setLoginError('Enter a valid email and passphrase (min 6 characters).');
      return;
    }
    setLoginError('');
    setIsLoggedIn(true);
    setActiveTab('portal');
  };

  const handleSendInvite = (ev) => {
    ev.preventDefault();
    if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(inviteEmail) && !invitedList.includes(inviteEmail)) {
      setInvitedList([...invitedList, inviteEmail]);
      setInviteEmail('');
    }
  };

  const handleProjectSubmit = (ev) => {
    ev.preventDefault();
    const pe = {};
    if (!project.title.trim()) pe.title = 'Project title is required';
    if (project.description.trim().length < 20) pe.description = 'Description must be at least 20 characters';
    if (!/^https?:\/\/.+/.test(project.repoUrl)) pe.repoUrl = 'Enter a valid http(s) repository URL';
    if (project.demoUrl && !/^https?:\/\/.+/.test(project.demoUrl)) pe.demoUrl = 'Enter a valid http(s) demo URL';
    setProjectErrors(pe);
    if (Object.keys(pe).length === 0) {
      setProjectSaved(true);
      setCurrentStatusStep(3);
    }
  };

  const updateField = (key, val) => setFormData((p) => ({ ...p, [key]: val }));
  const updateMember = (i, key, val) => {
    const copy = [...members];
    copy[i] = { ...copy[i], [key]: val };
    setMembers(copy);
  };

  const inputClass = (hasError) =>
    `w-full px-4 py-2.5 rounded-xl border text-sm transition-colors focus:outline-none ${
      hasError
        ? 'border-vice-pink'
        : isDark
          ? 'bg-vice-dark-surface border-vice-dark-surface text-white placeholder-vice-gray focus:border-vice-cyan'
          : 'bg-white border-pink-200 text-vice-black placeholder-gray-400 focus:border-vice-pink'
    }`;

  return (
    <>
      {/* Hero */}
      <section className="relative pt-28 pb-16 overflow-hidden bg-[#0A0614]">
        <img
          src="/images/scene-heist-masks.jpg"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#2B0938]/80 via-[#170A2E]/75 to-[#0A0614]" />
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <h1 className="font-vice text-4xl sm:text-5xl text-white mb-3 tracking-wider">Join the Crew</h1>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            Register your crew, track your Safehouse clearance, and manage project submissions.
          </p>

          {/* Tabs */}
          <div className="flex flex-wrap justify-center gap-3 mt-8">
            {[
              { id: 'register', label: '★ Crew Sign-Up' },
              { id: 'login', label: '🔐 Operative Login' },
              { id: 'portal', label: '📡 Safehouse Portal' },
            ].map((t) => (
              <button
                key={t.id}
                onClick={() => setActiveTab(t.id)}
                className={`px-5 py-2 rounded-full text-sm font-semibold transition-all ${
                  activeTab === t.id
                    ? 'bg-gradient-to-r from-vice-pink to-vice-orange text-white shadow-lg'
                    : 'bg-white/10 text-gray-200 hover:bg-white/20'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className={`py-16 ${isDark ? 'bg-vice-dark-bg' : 'bg-[#FFFBF7]'}`}>
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          {/* Status Tracker */}
          <Card className="p-6 mb-10" vice>
            <h2 className={`font-tech text-xs uppercase tracking-widest font-bold mb-5 ${isDark ? 'text-vice-cyan' : 'text-vice-pink'}`}>
              Clearance Status Tracker
            </h2>
            <div className="grid grid-cols-5 gap-2 text-center">
              {statusSteps.map((step, idx) => {
                const active = idx <= currentStatusStep;
                return (
                  <div key={step} className="flex flex-col items-center">
                    <div
                      className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold border-2 mb-2 ${
                        active
                          ? 'bg-gradient-to-r from-vice-pink to-vice-orange border-vice-gold text-white'
                          : isDark
                            ? 'bg-vice-dark-surface border-vice-dark-surface text-vice-gray'
                            : 'bg-pink-50 border-pink-200 text-gray-400'
                      }`}
                    >
                      {active ? '★' : idx + 1}
                    </div>
                    <span className={`text-[11px] sm:text-xs font-medium ${active ? (isDark ? 'text-white' : 'text-vice-black') : isDark ? 'text-vice-gray' : 'text-gray-400'}`}>
                      {step}
                    </span>
                  </div>
                );
              })}
            </div>
          </Card>

          {/* TAB 1: REGISTER */}
          {activeTab === 'register' && (
            submitted ? (
              <Card className="p-8 text-center" vice>
                <HiCheckCircle className="w-14 h-14 text-vice-green mx-auto mb-3" />
                <h2 className={`font-vice text-3xl tracking-wider mb-2 ${isDark ? 'text-vice-cyan' : 'text-vice-pink'}`}>
                  Crew Registered!
                </h2>
                <p className={`text-sm mb-6 ${isDark ? 'text-vice-gray' : 'text-gray-600'}`}>
                  Welcome to Leonida, <strong>{formData.teamName}</strong>. Your Safehouse invite code is{' '}
                  <code className="px-2 py-1 rounded bg-vice-pink/20 text-vice-pink font-bold">{inviteCode}</code>.
                </p>
                <div className="flex flex-wrap justify-center gap-3">
                  <Button variant="primary" onClick={() => setActiveTab('portal')}>
                    Open Safehouse Portal
                  </Button>
                  <Button variant="outline" onClick={() => setSubmitted(false)}>
                    Register Another Crew
                  </Button>
                </div>
              </Card>
            ) : (
              <form onSubmit={handleRegisterSubmit} noValidate>
                <Card className="p-6 sm:p-8 space-y-6">
                  <SectionHeading title="Assemble Your Crew" subtitle="2–4 operatives per crew (UI preview — connect backend or Devfolio)" centered={false} className="mb-2" />

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className={`block text-sm font-medium mb-1 ${isDark ? 'text-white' : 'text-vice-black'}`}>Crew Name *</label>
                      <input type="text" placeholder="e.g., Neon Runners" className={inputClass(errors.teamName)} value={formData.teamName} onChange={(e) => updateField('teamName', e.target.value)} />
                      {errors.teamName && <p className="text-vice-pink text-xs mt-1">{errors.teamName}</p>}
                    </div>
                    <div>
                      <label className={`block text-sm font-medium mb-1 ${isDark ? 'text-white' : 'text-vice-black'}`}>Leonida District *</label>
                      <select className={inputClass(errors.track)} value={formData.track} onChange={(e) => updateField('track', e.target.value)}>
                        <option value="">Select a District...</option>
                        {config.tracks.map((t) => (
                          <option key={t.id} value={t.id}>{t.name} — {t.subtitle}</option>
                        ))}
                      </select>
                      {errors.track && <p className="text-vice-pink text-xs mt-1">{errors.track}</p>}
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className={`block text-sm font-medium mb-1 ${isDark ? 'text-white' : 'text-vice-black'}`}>Crew Leader Name *</label>
                      <input type="text" placeholder="Lucia Navarro" className={inputClass(errors.leaderName)} value={formData.leaderName} onChange={(e) => updateField('leaderName', e.target.value)} />
                      {errors.leaderName && <p className="text-vice-pink text-xs mt-1">{errors.leaderName}</p>}
                    </div>
                    <div>
                      <label className={`block text-sm font-medium mb-1 ${isDark ? 'text-white' : 'text-vice-black'}`}>Leader Email *</label>
                      <input type="email" placeholder="lucia@college.edu" className={inputClass(errors.leaderEmail)} value={formData.leaderEmail} onChange={(e) => updateField('leaderEmail', e.target.value)} />
                      {errors.leaderEmail && <p className="text-vice-pink text-xs mt-1">{errors.leaderEmail}</p>}
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-3 gap-4">
                    <div>
                      <label className={`block text-sm font-medium mb-1 ${isDark ? 'text-white' : 'text-vice-black'}`}>Phone *</label>
                      <input type="tel" placeholder="+91 9876543210" className={inputClass(errors.leaderPhone)} value={formData.leaderPhone} onChange={(e) => updateField('leaderPhone', e.target.value)} />
                      {errors.leaderPhone && <p className="text-vice-pink text-xs mt-1">{errors.leaderPhone}</p>}
                    </div>
                    <div>
                      <label className={`block text-sm font-medium mb-1 ${isDark ? 'text-white' : 'text-vice-black'}`}>College / University *</label>
                      <input type="text" placeholder="Leonida Institute of Tech" className={inputClass(errors.college)} value={formData.college} onChange={(e) => updateField('college', e.target.value)} />
                      {errors.college && <p className="text-vice-pink text-xs mt-1">{errors.college}</p>}
                    </div>
                    <div>
                      <label className={`block text-sm font-medium mb-1 ${isDark ? 'text-white' : 'text-vice-black'}`}>City *</label>
                      <input type="text" placeholder="Noida" className={inputClass(errors.city)} value={formData.city} onChange={(e) => updateField('city', e.target.value)} />
                      {errors.city && <p className="text-vice-pink text-xs mt-1">{errors.city}</p>}
                    </div>
                  </div>

                  {/* Crew Members */}
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <h3 className={`font-semibold text-sm ${isDark ? 'text-white' : 'text-vice-black'}`}>
                        Crew Members ({members.length + 1} / {config.teamSize.max})
                      </h3>
                      {members.length + 1 < config.teamSize.max && (
                        <button
                          type="button"
                          onClick={() => setMembers([...members, { ...initialMember }])}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-vice-cyan hover:underline"
                        >
                          <HiPlus className="w-4 h-4" /> Add Operative
                        </button>
                      )}
                    </div>

                    {members.map((m, i) => (
                      <div key={i} className={`p-4 rounded-xl border grid sm:grid-cols-3 gap-3 items-start ${isDark ? 'bg-vice-dark-bg border-vice-dark-surface' : 'bg-pink-50/40 border-pink-100'}`}>
                        <div>
                          <input type="text" placeholder={`Operative ${i + 2} Name *`} className={inputClass(errors[`member_${i}_name`])} value={m.name} onChange={(e) => updateMember(i, 'name', e.target.value)} />
                          {errors[`member_${i}_name`] && <p className="text-vice-pink text-xs mt-1">{errors[`member_${i}_name`]}</p>}
                        </div>
                        <div>
                          <input type="email" placeholder="Email *" className={inputClass(errors[`member_${i}_email`])} value={m.email} onChange={(e) => updateMember(i, 'email', e.target.value)} />
                          {errors[`member_${i}_email`] && <p className="text-vice-pink text-xs mt-1">{errors[`member_${i}_email`]}</p>}
                        </div>
                        <div className="flex gap-2">
                          <input type="text" placeholder="College (optional)" className={inputClass(false)} value={m.college} onChange={(e) => updateMember(i, 'college', e.target.value)} />
                          {members.length + 1 > config.teamSize.min && (
                            <button type="button" onClick={() => setMembers(members.filter((_, idx) => idx !== i))} aria-label="Remove operative" className="p-2 text-vice-pink hover:bg-vice-pink/10 rounded-lg">
                              <HiTrash className="w-5 h-5" />
                            </button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Agreement */}
                  <div>
                    <label className="flex items-start gap-2.5 cursor-pointer">
                      <input type="checkbox" checked={formData.agreeRules} onChange={(e) => updateField('agreeRules', e.target.checked)} className="mt-1 accent-vice-pink" />
                      <span className={`text-sm ${isDark ? 'text-vice-gray' : 'text-gray-600'}`}>
                        I confirm our crew meets all eligibility criteria and agrees to the{' '}
                        <Link to="/rules" className="underline text-vice-cyan">Street Code &amp; Rules</Link>.
                      </span>
                    </label>
                    {errors.agreeRules && <p className="text-vice-pink text-xs mt-1">{errors.agreeRules}</p>}
                  </div>

                  <Button type="submit" variant="primary" size="lg" className="w-full">
                    ★ Lock In Crew Registration
                  </Button>
                </Card>
              </form>
            )
          )}

          {/* TAB 2: LOGIN */}
          {activeTab === 'login' && (
            <Card className="p-6 sm:p-8 max-w-md mx-auto">
              <div className="flex items-center gap-2 mb-4">
                <HiLogin className="w-6 h-6 text-vice-cyan" />
                <h2 className={`font-bold text-xl ${isDark ? 'text-white' : 'text-vice-black'}`}>Operative Login</h2>
              </div>
              <form onSubmit={handleLogin} className="space-y-4">
                <div>
                  <label className={`block text-sm font-medium mb-1 ${isDark ? 'text-white' : 'text-vice-black'}`}>Email</label>
                  <input type="email" placeholder="operative@college.edu" className={inputClass(false)} value={loginForm.email} onChange={(e) => setLoginForm({ ...loginForm, email: e.target.value })} />
                </div>
                <div>
                  <label className={`block text-sm font-medium mb-1 ${isDark ? 'text-white' : 'text-vice-black'}`}>Passphrase</label>
                  <input type="password" placeholder="••••••" className={inputClass(false)} value={loginForm.password} onChange={(e) => setLoginForm({ ...loginForm, password: e.target.value })} />
                </div>
                {loginError && <p className="text-vice-pink text-xs">{loginError}</p>}
                <Button type="submit" variant="primary" className="w-full">Enter Safehouse Portal</Button>
              </form>
            </Card>
          )}

          {/* TAB 3: PORTAL */}
          {activeTab === 'portal' && (
            <div className="space-y-6">
              <div className="flex flex-wrap gap-2">
                {[
                  { id: 'team', label: 'Crew Roster', icon: HiUserGroup },
                  { id: 'profile', label: 'Operative Dossier', icon: HiUser },
                  { id: 'submission', label: 'Project Drop', icon: HiCode },
                ].map(({ id, label, icon: Icon }) => (
                  <button
                    key={id}
                    onClick={() => setPortalSection(id)}
                    className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold border transition-colors ${
                      portalSection === id
                        ? 'bg-vice-pink text-white border-vice-pink'
                        : isDark
                          ? 'bg-vice-dark-card border-vice-dark-surface text-vice-gray hover:text-white'
                          : 'bg-white border-pink-200 text-gray-700'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    {label}
                  </button>
                ))}
                {isLoggedIn && <Badge color="green" size="md" className="ml-auto">Cleared Operative</Badge>}
              </div>

              {portalSection === 'team' && (
                <Card className="p-6 space-y-5">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <h3 className={`font-bold text-lg ${isDark ? 'text-white' : 'text-vice-black'}`}>Crew Invite Code</h3>
                      <p className={`text-xs ${isDark ? 'text-vice-gray' : 'text-gray-500'}`}>Share with up to {config.teamSize.max - 1} teammates</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        navigator.clipboard?.writeText(inviteCode);
                        setCopiedCode(true);
                        setTimeout(() => setCopiedCode(false), 2000);
                      }}
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-vice-cyan/15 text-vice-cyan border border-vice-cyan/30 font-mono text-sm font-bold"
                    >
                      {inviteCode}
                      <HiClipboardCopy className="w-4 h-4" />
                      {copiedCode && <span className="text-xs">Copied!</span>}
                    </button>
                  </div>

                  <form onSubmit={handleSendInvite} className="flex gap-2">
                    <input type="email" placeholder="teammate@college.edu" className={inputClass(false)} value={inviteEmail} onChange={(e) => setInviteEmail(e.target.value)} />
                    <Button type="submit" variant="secondary">Send Invite</Button>
                  </form>

                  <div className="space-y-2">
                    <p className={`text-xs font-semibold uppercase tracking-wider ${isDark ? 'text-vice-gray' : 'text-gray-500'}`}>Invited Operatives</p>
                    {invitedList.map((email) => (
                      <div key={email} className={`flex items-center justify-between px-4 py-2.5 rounded-xl border text-sm ${isDark ? 'bg-vice-dark-bg border-vice-dark-surface text-white' : 'bg-pink-50/40 border-pink-100'}`}>
                        <span>{email}</span>
                        <Badge color="gold" size="sm">Pending</Badge>
                      </div>
                    ))}
                  </div>
                </Card>
              )}

              {portalSection === 'profile' && (
                <Card className="p-6 space-y-4">
                  <h3 className={`font-bold text-lg ${isDark ? 'text-white' : 'text-vice-black'}`}>Operative Dossier</h3>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className={`block text-xs font-medium mb-1 ${isDark ? 'text-vice-gray' : 'text-gray-600'}`}>Full Name</label>
                      <input type="text" className={inputClass(false)} value={profile.name} onChange={(e) => setProfile({ ...profile, name: e.target.value })} />
                    </div>
                    <div>
                      <label className={`block text-xs font-medium mb-1 ${isDark ? 'text-vice-gray' : 'text-gray-600'}`}>Role</label>
                      <input type="text" className={inputClass(false)} value={profile.role} onChange={(e) => setProfile({ ...profile, role: e.target.value })} />
                    </div>
                    <div>
                      <label className={`block text-xs font-medium mb-1 ${isDark ? 'text-vice-gray' : 'text-gray-600'}`}>GitHub URL</label>
                      <input type="url" className={inputClass(false)} value={profile.github} onChange={(e) => setProfile({ ...profile, github: e.target.value })} />
                    </div>
                    <div>
                      <label className={`block text-xs font-medium mb-1 ${isDark ? 'text-vice-gray' : 'text-gray-600'}`}>Swag Tee Size</label>
                      <select className={inputClass(false)} value={profile.tshirtSize} onChange={(e) => setProfile({ ...profile, tshirtSize: e.target.value })}>
                        {['S', 'M', 'L', 'XL', 'XXL'].map((s) => <option key={s} value={s}>{s}</option>)}
                      </select>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Button type="button" variant="primary" onClick={() => { setProfileSaved(true); setTimeout(() => setProfileSaved(false), 2000); }}>
                      Save Dossier
                    </Button>
                    {profileSaved && <span className="text-xs text-vice-green font-semibold">Saved!</span>}
                  </div>
                </Card>
              )}

              {portalSection === 'submission' && (
                <Card className="p-6">
                  <h3 className={`font-bold text-lg mb-4 ${isDark ? 'text-white' : 'text-vice-black'}`}>Final Project Drop</h3>
                  <form onSubmit={handleProjectSubmit} className="space-y-4">
                    <div>
                      <label className={`block text-xs font-medium mb-1 ${isDark ? 'text-vice-gray' : 'text-gray-600'}`}>Project Title *</label>
                      <input type="text" placeholder="e.g., ViceGrid Autonomous Dispatch" className={inputClass(projectErrors.title)} value={project.title} onChange={(e) => setProject({ ...project, title: e.target.value })} />
                      {projectErrors.title && <p className="text-vice-pink text-xs mt-1">{projectErrors.title}</p>}
                    </div>
                    <div>
                      <label className={`block text-xs font-medium mb-1 ${isDark ? 'text-vice-gray' : 'text-gray-600'}`}>Pitch Summary *</label>
                      <textarea rows={3} placeholder="What does your build do and why does it win?" className={inputClass(projectErrors.description)} value={project.description} onChange={(e) => setProject({ ...project, description: e.target.value })} />
                      {projectErrors.description && <p className="text-vice-pink text-xs mt-1">{projectErrors.description}</p>}
                    </div>
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className={`block text-xs font-medium mb-1 ${isDark ? 'text-vice-gray' : 'text-gray-600'}`}>GitHub / GitLab Repo *</label>
                        <input type="url" placeholder="https://github.com/crew/project" className={inputClass(projectErrors.repoUrl)} value={project.repoUrl} onChange={(e) => setProject({ ...project, repoUrl: e.target.value })} />
                        {projectErrors.repoUrl && <p className="text-vice-pink text-xs mt-1">{projectErrors.repoUrl}</p>}
                      </div>
                      <div>
                        <label className={`block text-xs font-medium mb-1 ${isDark ? 'text-vice-gray' : 'text-gray-600'}`}>Live Demo / Video URL</label>
                        <input type="url" placeholder="https://demo.acehack6.dev" className={inputClass(projectErrors.demoUrl)} value={project.demoUrl} onChange={(e) => setProject({ ...project, demoUrl: e.target.value })} />
                        {projectErrors.demoUrl && <p className="text-vice-pink text-xs mt-1">{projectErrors.demoUrl}</p>}
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Button type="submit" variant="primary">Submit Build</Button>
                      {projectSaved && <span className="text-xs text-vice-green font-semibold">Build locked &amp; status updated!</span>}
                    </div>
                  </form>
                </Card>
              )}

              {/* Live Dispatches */}
              <Card className="p-6">
                <h3 className={`font-bold text-base mb-3 flex items-center gap-2 ${isDark ? 'text-white' : 'text-vice-black'}`}>
                  <HiSpeakerphone className="w-5 h-5 text-vice-pink" />
                  Safehouse Dispatches
                </h3>
                <ul className="space-y-2 text-sm">
                  <li className={isDark ? 'text-vice-gray' : 'text-gray-600'}>• Travel grant applications close Feb 25 — submit early in Discord.</li>
                  <li className={isDark ? 'text-vice-gray' : 'text-gray-600'}>• Cloud &amp; GPU credit vouchers drop 24 hours before kickoff.</li>
                </ul>
              </Card>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
