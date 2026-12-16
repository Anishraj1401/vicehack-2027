import { useState } from 'react';
import { useDarkModeContext } from '../context/DarkModeContext';
import config from '../config/eventConfig';
import SectionHeading from '../components/ui/SectionHeading';
import Accordion from '../components/ui/Accordion';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import { FaDiscord, FaWhatsapp, FaTelegram } from 'react-icons/fa';
import { HiMail, HiCheckCircle } from 'react-icons/hi';

export default function FAQ() {
  const { isDark } = useDarkModeContext();
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  const faqItems = config.faqs.map((item) => ({
    question: item.q,
    answer: item.a,
  }));

  const supportChannels = [
    { name: 'Discord Dispatch', desc: 'Fastest help & crew recruitment', icon: FaDiscord, href: config.socials.discord, color: 'text-[#5865F2]' },
    { name: 'WhatsApp Channel', desc: 'Instant broadcast alerts', icon: FaWhatsapp, href: config.socials.whatsapp, color: 'text-[#25D366]' },
    { name: 'Telegram Group', desc: 'Live Q&A with organizers', icon: FaTelegram, href: config.socials.telegram, color: 'text-[#26A5E4]' },
    { name: 'Direct Email', desc: config.email, icon: HiMail, href: `mailto:${config.email}`, color: 'text-vice-pink' },
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = {};
    if (!form.name.trim()) errs.name = 'Name is required';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email = 'Valid email is required';
    if (!form.subject.trim()) errs.subject = 'Subject is required';
    if (!form.message.trim()) errs.message = 'Please enter a message';
    setErrors(errs);
    if (Object.keys(errs).length === 0) {
      setSent(true);
      setForm({ name: '', email: '', subject: '', message: '' });
    }
  };

  const inputClass = (field) =>
    `w-full px-4 py-2.5 rounded-xl border text-sm transition-colors focus:outline-none ${
      errors[field]
        ? 'border-vice-pink'
        : isDark
          ? 'bg-vice-dark-surface border-vice-dark-surface text-white placeholder-vice-gray focus:border-vice-cyan'
          : 'bg-white border-pink-200 text-vice-black placeholder-gray-400 focus:border-vice-pink'
    }`;

  return (
    <>
      {/* Hero */}
      <section className="relative pt-28 pb-16 bg-gradient-to-br from-[#2B0938] via-[#170A2E] to-vice-dark-bg">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <h1 className="font-vice text-4xl sm:text-5xl text-white mb-3 tracking-wider">Support &amp; Comms</h1>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            Need intel before entering Leonida? Search our FAQs or ping the dispatch desk directly.
          </p>
        </div>
      </section>

      {/* Searchable FAQ */}
      <section className={`py-20 ${isDark ? 'bg-vice-dark-bg' : 'bg-[#FFFBF7]'}`}>
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <SectionHeading title="Frequently Asked Questions" subtitle="Filter answers instantly by keyword" />
          <Accordion items={faqItems} searchable />
        </div>
      </section>

      {/* Community Links */}
      <section className={`py-16 ${isDark ? 'bg-vice-dark-card' : 'bg-[#FFF5EE]'}`}>
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <SectionHeading title="Comms Channels" subtitle="Connect with organizers and fellow operatives" />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {supportChannels.map(({ name, desc, icon: Icon, href, color }) => (
              <a
                key={name}
                href={href}
                target={href.startsWith('mailto:') ? undefined : '_blank'}
                rel={href.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
                className="block"
              >
                <Card className="p-5 text-center h-full">
                  <Icon className={`w-8 h-8 mx-auto mb-3 ${color}`} />
                  <h3 className={`font-bold text-sm mb-1 ${isDark ? 'text-white' : 'text-vice-black'}`}>{name}</h3>
                  <p className={`text-xs break-all ${isDark ? 'text-vice-gray' : 'text-gray-600'}`}>{desc}</p>
                </Card>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section className={`py-20 ${isDark ? 'bg-vice-dark-bg' : 'bg-[#FFFBF7]'}`}>
        <div className="max-w-2xl mx-auto px-4 sm:px-6">
          <SectionHeading title="Ping Dispatch" subtitle="We typically respond within 24 hours" />

          {sent ? (
            <Card className="p-8 text-center" vice>
              <HiCheckCircle className="w-12 h-12 text-vice-green mx-auto mb-3" />
              <h3 className={`font-bold text-lg mb-2 ${isDark ? 'text-white' : 'text-vice-black'}`}>
                Dispatch Received!
              </h3>
              <p className={`text-sm mb-6 ${isDark ? 'text-vice-gray' : 'text-gray-600'}`}>
                Our crew will reply within 24 hours.
              </p>
              <Button variant="outline" onClick={() => setSent(false)}>
                Send Another Message
              </Button>
            </Card>
          ) : (
            <form onSubmit={handleSubmit} noValidate>
              <Card className="p-6 sm:p-8 space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="faq-name" className={`block text-sm font-medium mb-1 ${isDark ? 'text-white' : 'text-vice-black'}`}>
                      Your Name *
                    </label>
                    <input id="faq-name" type="text" placeholder="Lucia Navarro" className={inputClass('name')} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
                    {errors.name && <p className="text-vice-pink text-xs mt-1">{errors.name}</p>}
                  </div>
                  <div>
                    <label htmlFor="faq-email" className={`block text-sm font-medium mb-1 ${isDark ? 'text-white' : 'text-vice-black'}`}>
                      Email *
                    </label>
                    <input id="faq-email" type="email" placeholder="operative@college.edu" className={inputClass('email')} value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
                    {errors.email && <p className="text-vice-pink text-xs mt-1">{errors.email}</p>}
                  </div>
                </div>

                <div>
                  <label htmlFor="faq-subject" className={`block text-sm font-medium mb-1 ${isDark ? 'text-white' : 'text-vice-black'}`}>
                    Subject *
                  </label>
                  <input id="faq-subject" type="text" placeholder="Travel grant / Crew question" className={inputClass('subject')} value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} />
                  {errors.subject && <p className="text-vice-pink text-xs mt-1">{errors.subject}</p>}
                </div>

                <div>
                  <label htmlFor="faq-message" className={`block text-sm font-medium mb-1 ${isDark ? 'text-white' : 'text-vice-black'}`}>
                    Message *
                  </label>
                  <textarea id="faq-message" rows={4} placeholder="Write your inquiry..." className={inputClass('message')} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} />
                  {errors.message && <p className="text-vice-pink text-xs mt-1">{errors.message}</p>}
                </div>

                <Button type="submit" variant="primary" className="w-full">
                  Send Dispatch
                </Button>
              </Card>
            </form>
          )}
        </div>
      </section>
    </>
  );
}
