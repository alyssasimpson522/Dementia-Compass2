import React, { useState } from 'react';
import { TRIGGER_CATEGORIES } from '../data/learningContent';
import { Activity, Compass, MessageSquareQuote, Brain, CheckSquare, Sparkles, Check, AlertCircle, Layers } from 'lucide-react';

export const TriggerPillars: React.FC = () => {
  const [activeLevelId, setActiveLevelId] = useState<string>('physical');
  const [checkedPinchItems, setCheckedPinchItems] = useState<Record<string, boolean>>({});

  const icons: Record<string, React.ComponentType<{ className?: string }>> = {
    Activity,
    Compass,
    MessageSquareQuote,
    Brain,
  };

  const activeLevel = TRIGGER_CATEGORIES.find((p) => p.id === activeLevelId) || TRIGGER_CATEGORIES[0];
  const IconComponent = icons[activeLevel.iconName] || Activity;

  const pinchItems = [
    { id: 'P', label: 'Pain & Physical Discomfort', hint: 'Arthritis, dental pain, headache, tight shoes, stomach cramps' },
    { id: 'I', label: 'Infection (Especially Silent UTI)', hint: 'Sudden acute delirium, cloudy urine, increased incontinence, chills' },
    { id: 'N', label: 'Nutrition & Hydration', hint: 'Dry mouth, skipped meal, low blood sugar, sore throat' },
    { id: 'C', label: 'Constipation & Bladder Retention', hint: 'Distended abdomen, fidgeting, pulling at pants waistband' },
    { id: 'H', label: 'Hydration / Hypoxia / Heat', hint: 'Shivering, room too hot/cold, stuffy air, dehydration' },
    { id: 'M', label: 'Medication Adverse Reactions', hint: 'Missed dose, recent change in prescription, drowsiness, dizziness' },
    { id: 'E', label: 'Environment & Overstimulation', hint: 'Loud TV, clattering dishes, crowded room, confusing shadows' },
  ];

  const togglePinchItem = (id: string) => {
    setCheckedPinchItems((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const checkedCount = Object.values(checkedPinchItems).filter(Boolean).length;

  return (
    <div className="space-y-6">
      {/* 4 Submerged Levels Deep Dive (Unified with Iceberg Model) */}
      <div className="bg-white rounded-2xl border border-sky-100 p-5 sm:p-7 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-5">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold tracking-wider uppercase text-sky-600 mb-0.5">
              <Layers className="w-3.5 h-3.5" />
              <span>Beneath the Surface</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-800 tracking-tight">
              The 4 Submerged Levels: Deep Dive
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Detailed trigger breakdowns for each submerged depth of the dementia iceberg
            </p>
          </div>
          <div className="text-xs text-slate-500 bg-sky-50 px-3 py-1.5 rounded-lg border border-sky-200/60 self-start sm:self-auto">
            Based on the Clinical DICE™ & Person-Centered Frameworks
          </div>
        </div>

        {/* 4 Submerged Level Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {TRIGGER_CATEGORIES.map((category, idx) => {
            const Icon = icons[category.iconName] || Activity;
            const isSelected = activeLevelId === category.id;
            const depthTags = ['10–30% Depth', '30–60% Depth', '60–80% Depth', '80–100% Depth'];

            return (
              <button
                key={category.id}
                onClick={() => setActiveLevelId(category.id)}
                className={`text-left p-4 rounded-xl border transition-all relative flex flex-col justify-between ${
                  isSelected
                    ? 'bg-sky-50 border-sky-400 ring-2 ring-sky-300/40 shadow-xs'
                    : 'bg-white border-slate-200/80 hover:bg-sky-50/40 hover:border-sky-200'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <div
                      className={`w-9 h-9 rounded-lg flex items-center justify-center ${
                        isSelected ? 'bg-sky-600 text-white shadow-xs' : 'bg-sky-100 text-sky-700'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-[10px] font-bold text-sky-700 bg-sky-100/70 px-2 py-0.5 rounded border border-sky-200/60">
                      {depthTags[idx]}
                    </span>
                  </div>
                  <h3 className="font-bold text-sm text-slate-900 leading-snug">
                    {category.name.replace('Submerged ', '')}
                  </h3>
                  <p className="text-xs text-slate-500 mt-1 line-clamp-2">{category.tagline}</p>
                </div>
                <div className="mt-3 pt-2 border-t border-sky-100/60 flex items-center justify-between text-[11px] font-medium text-sky-700">
                  <span>Explore triggers</span>
                  <span className="text-sky-400">→</span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Level Detail Card */}
        <div className="mt-6 bg-sky-50/60 rounded-xl p-5 border border-sky-200/70">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-9 h-9 rounded-lg bg-sky-600 text-white flex items-center justify-center shadow-xs">
              <IconComponent className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-base text-slate-900">{activeLevel.name}</h3>
              <p className="text-xs text-sky-800 font-medium">{activeLevel.tagline}</p>
            </div>
          </div>
          <p className="text-xs text-slate-600 leading-relaxed max-w-4xl">{activeLevel.description}</p>

          {/* Trigger Examples Grid */}
          <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-3">
            {activeLevel.commonExamples.map((example, idx) => (
              <div
                key={idx}
                className="bg-white p-3.5 rounded-xl border border-sky-100/90 shadow-2xs hover:border-sky-300 transition-colors"
              >
                <div className="flex items-center justify-between gap-2 mb-1">
                  <h4 className="font-semibold text-xs text-slate-900">{example.title}</h4>
                  <span className="text-[10px] text-sky-700 font-semibold bg-sky-50 px-1.5 py-0.5 rounded border border-sky-200/60">
                    Trigger #{idx + 1}
                  </span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed mb-2.5">{example.description}</p>
                <div className="bg-sky-50/80 p-2.5 rounded-lg border border-sky-100 text-[11px] text-sky-900">
                  <span className="font-semibold text-sky-950">Caregiver Clue to Watch For: </span>
                  {example.clueForCaregiver}
                </div>
              </div>
            ))}
          </div>

          {/* Rapid Checklist for this level */}
          <div className="mt-4 bg-white p-4 rounded-xl border border-sky-200/70 shadow-2xs">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 mb-2 flex items-center gap-1.5">
              <CheckSquare className="w-4 h-4 text-sky-600" />
              <span>Caregiver Reflection Checklist for {activeLevel.name.split(':')[1]}</span>
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {activeLevel.quickChecklist.map((checkText, idx) => (
                <div key={idx} className="flex items-start gap-2 text-xs text-slate-700">
                  <span className="w-4 h-4 rounded-full bg-sky-100 text-sky-700 flex items-center justify-center shrink-0 mt-0.5 text-[10px] font-bold">
                    ✓
                  </span>
                  <span className="leading-relaxed">{checkText}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Practical Tool for Level 1: Interactive PINCH ME Tool */}
      <div className="bg-white rounded-2xl border border-sky-100 p-5 sm:p-7 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
          <div>
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-sky-100 text-sky-700 flex items-center justify-center">
                <Sparkles className="w-4 h-4" />
              </div>
              <h3 className="text-lg font-bold text-slate-800">
                Practical Tool for Level 1: The "PINCH ME" 60-Second Physical Sweep
              </h3>
            </div>
            <p className="text-xs text-slate-500 mt-1">
              Geriatricians teach family caregivers this acronym first: before assuming someone is just "being difficult", rule out physical discomfort in Submerged Level 1.
            </p>
          </div>

          <div className="text-xs text-sky-800 bg-sky-50 border border-sky-200/80 px-3 py-1.5 rounded-lg flex items-center gap-2 self-start sm:self-auto">
            <span>Checked:</span>
            <span className="font-bold text-sky-900">{checkedCount} of 7</span>
            {checkedCount === 7 && <span className="text-emerald-600 font-semibold">(Physical sweep complete!)</span>}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
          {pinchItems.map((item) => {
            const isChecked = !!checkedPinchItems[item.id];
            return (
              <button
                key={item.id}
                onClick={() => togglePinchItem(item.id)}
                className={`text-left p-3 rounded-xl border transition-all flex items-start gap-3 ${
                  isChecked
                    ? 'bg-sky-50 border-sky-400 ring-1 ring-sky-300'
                    : 'bg-white border-slate-200/80 hover:bg-sky-50/30'
                }`}
              >
                <div
                  className={`w-6 h-6 rounded-md flex items-center justify-center shrink-0 mt-0.5 text-xs font-bold transition-colors ${
                    isChecked
                      ? 'bg-sky-600 text-white'
                      : 'border border-slate-300 text-slate-500 bg-slate-50'
                  }`}
                >
                  {isChecked ? <Check className="w-3.5 h-3.5 stroke-[3]" /> : item.id}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs font-bold text-slate-800">{item.label}</span>
                  </div>
                  <p className="text-[11px] text-slate-500 mt-0.5">{item.hint}</p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Clinical Red Flag Warning */}
        <div className="mt-4 bg-sky-50 border border-sky-200 p-3.5 rounded-xl flex items-start gap-2.5 text-xs text-sky-900">
          <AlertCircle className="w-4 h-4 text-sky-600 shrink-0 mt-0.5" />
          <div>
            <span className="font-semibold text-sky-950">Clinical Red Flag: </span>
            If behavioral agitation appeared abruptly within 24 to 48 hours (instead of a gradual change over months),
            always consult a doctor or urgent care for an infection (such as a UTI or pneumonia) before changing psychiatric medications.
          </div>
        </div>
      </div>
    </div>
  );
};
