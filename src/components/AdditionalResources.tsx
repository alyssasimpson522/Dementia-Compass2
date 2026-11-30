import React, { useState } from 'react';
import { APPROVED_RESOURCES } from '../data/learningContent';
import { Library, ExternalLink, Phone, BookOpen, ShieldCheck } from 'lucide-react';

export const AdditionalResources: React.FC = () => {
  const [filter, setFilter] = useState<'all' | 'organization' | 'research' | 'guide'>('all');

  const filters: { id: 'all' | 'organization' | 'research' | 'guide'; label: string }[] = [
    { id: 'all', label: 'All Approved Sources' },
    { id: 'organization', label: 'Trusted Organizations' },
    { id: 'research', label: 'Clinical Research Frameworks' },
    { id: 'guide', label: 'Caregiver Guides' },
  ];

  const visibleResources =
    filter === 'all'
      ? APPROVED_RESOURCES
      : APPROVED_RESOURCES.filter((r) => r.category === filter);

  const categoryLabels: Record<string, string> = {
    organization: 'Trusted Organization',
    research: 'Peer-Reviewed Research',
    guide: 'Practical Caregiver Framework',
  };

  return (
    <div className="bg-gradient-to-b from-white/95 via-sky-50/30 to-blue-50/20 rounded-[1.75rem] sm:rounded-[2.5rem] border border-sky-100/80 p-4 sm:p-9 shadow-sm shadow-sky-100/50 space-y-5 sm:space-y-7">
      {/* Header */}
      <div className="max-w-3xl">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-100/70 border border-sky-200/60 text-xs font-semibold text-sky-800 mb-2.5 shadow-2xs">
          <Library className="w-3.5 h-3.5 text-sky-600" />
          <span>Additional Resources & References</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-slate-800 tracking-tight">
          Trusted Articles, Guides & Research Used in This App
        </h2>
        <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">
          Every explanation, behavioral scenario, and communication tip in Dementia Compass is grounded in established geriatric medicine and person-centered dementia care research. Explore the original resources below.
        </p>
      </div>

      {/* Category Filter Tabs */}
      <div className="flex flex-nowrap overflow-x-auto no-scrollbar sm:flex-wrap gap-1.5 sm:gap-2 p-1.5 bg-sky-100/50 rounded-full border border-sky-200/50">
        {filters.map((f) => {
          const isSelected = filter === f.id;
          return (
            <button
              key={f.id}
              onClick={() => setFilter(f.id)}
              className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap shrink-0 transition-all duration-200 ${
                isSelected
                  ? 'bg-sky-600 text-white shadow-xs'
                  : 'text-slate-600 hover:text-sky-900 hover:bg-sky-50/70'
              }`}
            >
              {f.label}
            </button>
          );
        })}
      </div>

      {/* Resource Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
        {visibleResources.map((item) => (
          <article
            key={item.id}
            className="bg-white/90 rounded-[1.5rem] sm:rounded-[2rem] border border-sky-100/90 p-4 sm:p-6 shadow-sm shadow-sky-100/40 flex flex-col justify-between space-y-4"
          >
            <div className="space-y-3">
              {/* Unboxed quiet metadata line */}
              <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                <span className="font-semibold text-sky-700">{item.organizationOrAuthor}</span>
                <span aria-hidden="true">·</span>
                <span>{categoryLabels[item.category]}</span>
              </div>

              <h3 className="text-base sm:text-lg font-bold text-slate-900 leading-snug">
                {item.title}
              </h3>

              <p className="text-sm text-slate-600 leading-relaxed">{item.summary}</p>

              <div className="bg-sky-50/70 p-3.5 rounded-2xl border border-sky-100 text-sm text-sky-950 leading-relaxed">
                <span className="font-bold text-sky-900">How This Informed Our App: </span>
                {item.howUsedInApp}
              </div>

              {item.helpline && (
                <div className="flex items-center gap-2 text-xs font-semibold text-emerald-800 bg-emerald-50/80 border border-emerald-200/70 px-3.5 py-2 rounded-2xl">
                  <Phone className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                  <span>{item.helpline}</span>
                </div>
              )}
            </div>

            <div className="pt-3 border-t border-sky-100/80 flex items-center justify-between">
              <a
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-700 hover:text-sky-900 underline-offset-4 hover:underline"
              >
                <BookOpen className="w-3.5 h-3.5" />
                <span>Visit Official Resource</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </article>
        ))}
      </div>

      {/* Verification Note */}
      <div className="bg-sky-50/70 rounded-2xl p-4 border border-sky-200/70 flex items-start gap-3 text-sm text-sky-900">
        <ShieldCheck className="w-5 h-5 text-sky-600 shrink-0 mt-0.5" />
        <p className="leading-relaxed">
          <span className="font-bold text-sky-950">Educational Disclaimer: </span>
          These resources are provided for family education and emotional support. They do not replace personalized medical advice from your loved one’s physician or neurologist.
        </p>
      </div>
    </div>
  );
};
