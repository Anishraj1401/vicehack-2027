import { useState } from 'react';
import { HiChevronDown } from 'react-icons/hi';
import { useDarkModeContext } from '../../context/DarkModeContext';

export default function Accordion({ items = [], searchable = false }) {
  const [openIndex, setOpenIndex] = useState(null);
  const [query, setQuery] = useState('');
  const { isDark } = useDarkModeContext();

  const filtered = searchable && query.trim()
    ? items.filter(
        (item) =>
          item.question.toLowerCase().includes(query.toLowerCase()) ||
          item.answer.toLowerCase().includes(query.toLowerCase())
      )
    : items;

  const toggle = (i) => setOpenIndex(openIndex === i ? null : i);

  return (
    <div className="w-full max-w-3xl mx-auto">
      {searchable && (
        <div className="mb-6">
          <input
            type="text"
            value={query}
            onChange={(e) => { setQuery(e.target.value); setOpenIndex(null); }}
            placeholder="Search street intel..."
            aria-label="Search frequently asked questions"
            className={`w-full px-4 py-3 rounded-xl border transition-colors ${
              isDark
                ? 'bg-vice-dark-surface border-vice-dark-surface text-white placeholder-vice-gray focus:border-vice-cyan'
                : 'bg-white border-pink-200 text-vice-black placeholder-gray-400 focus:border-vice-pink'
            } focus:outline-none`}
          />
        </div>
      )}

      <div className="space-y-3">
        {filtered.length === 0 && (
          <p className={`text-center py-4 ${isDark ? 'text-vice-gray' : 'text-gray-500'}`}>
            No matching questions found.
          </p>
        )}
        {filtered.map((item, i) => {
          const isOpen = openIndex === i;
          return (
            <div
              key={i}
              className={`rounded-xl border overflow-hidden transition-colors ${
                isDark
                  ? 'border-vice-dark-surface bg-vice-dark-card'
                  : 'border-pink-100 bg-white'
              }`}
            >
              <button
                onClick={() => toggle(i)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    toggle(i);
                  }
                }}
                aria-expanded={isOpen}
                className={`w-full flex items-center justify-between gap-3 px-5 py-4 text-left font-medium transition-colors ${
                  isDark ? 'text-white hover:bg-vice-dark-surface' : 'text-vice-black hover:bg-pink-50/60'
                }`}
              >
                <span className="text-sm sm:text-base">{item.question}</span>
                <HiChevronDown
                  className={`w-5 h-5 shrink-0 transition-transform duration-300 ${
                    isOpen ? 'rotate-180' : ''
                  } ${isDark ? 'text-vice-cyan' : 'text-vice-pink'}`}
                />
              </button>
              <div
                className={`overflow-hidden transition-all duration-300 ${
                  isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                }`}
              >
                <div className={`px-5 pb-4 text-sm leading-relaxed ${isDark ? 'text-vice-gray' : 'text-gray-600'}`}>
                  {item.answer}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
