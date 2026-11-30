import React, { useState } from 'react';
import { TAILORING_REQUIREMENTS } from '../data/learningContent';
import {
  Sparkles,
  ClipboardCheck,
  Brain,
  Lightbulb,
  FileCheck,
  Check,
  Layers,
  Heart,
  Clock,
  Mic,
  Share2,
  Download,
} from 'lucide-react';

export const TailoringBrainstorm: React.FC = () => {
  // Interactive customizer state for tailoring the curriculum
  const [selectedBehaviors, setSelectedBehaviors] = useState<string[]>([
    'sundowning',
    'showering',
  ]);
  const [selectedSubtype, setSelectedSubtype] = useState<string>('alzheimers');
  const [selectedStage, setSelectedStage] = useState<string>('moderate');
  const [selectedCaregiverRole, setSelectedCaregiverRole] = useState<string>('adult-child');
  const [isCopied, setIsCopied] = useState<boolean>(false);

  const toggleBehavior = (id: string) => {
    setSelectedBehaviors((prev) =>
      prev.includes(id) ? prev.filter((b) => b !== id) : [...prev, id]
    );
  };

  const behaviorOptions = [
    { id: 'showering', label: 'Bathing & Showering Resistance', category: 'Hygiene & Dignity' },
    { id: 'sundowning', label: 'Sundowning, Pacing & Wandering', category: 'Circadian & Sleep' },
    { id: 'paranoia', label: 'Accusations of Theft & Paranoia', category: 'Memory & Trust' },
    { id: 'repetitive', label: 'Repetitive Questions & Shadowing', category: 'Anxiety & Safety' },
    { id: 'eating', label: 'Refusing Food & Mealtime Clamping', category: 'Sensory & Nutrition' },
    { id: 'catastrophic', label: 'Sudden Aggression & Catastrophic Reactions', category: 'Fight-or-Flight' },
  ];

  const dementiaSubtypes = [
    { id: 'alzheimers', name: "Alzheimer's Disease", clinicalFocus: 'Early short-term memory loss, temporal disorientation, language retrieval difficulty.' },
    { id: 'lewy-body', name: 'Lewy Body Dementia (LBD)', clinicalFocus: 'Vivid visual hallucinations, fluctuating cognition, severe sensitivity to antipsychotics, REM sleep behavior.' },
    { id: 'vascular', name: 'Vascular Dementia', clinicalFocus: 'Stepwise deterioration, executive planning deficits, emotional lability (sudden tears or laughter).' },
    { id: 'ftd', name: 'Frontotemporal Dementia (FTD)', clinicalFocus: 'Early loss of social inhibitions, apathy, obsessive rituals; memory often intact initially.' },
  ];

  const stages = [
    { id: 'mild', name: 'Mild / Early Stage', detail: 'Person is aware of lapses; high anxiety and grief over changes.' },
    { id: 'moderate', name: 'Moderate / Middle Stage', detail: 'Agnosia, language loss, sundowning, requires assistance with ADLs.' },
    { id: 'advanced', name: 'Advanced / Late Stage', detail: 'Non-verbal, sensory-based communication, motor limitations.' },
  ];

  const brainstormIdeas = [
    {
      title: '1. "In the Moment" SOS Panic Button',
      icon: Clock,
      tag: 'High Impact for Beginners',
      description:
        'When a loved one is screaming or packing a suitcase right now, the caregiver cannot read 5 pages of text. A big gentle blue button: "I need help right now" gives 3 immediate calm audio/text steps: (1) Step back 2 paces, (2) Drop your voice pitch, (3) Say this exact sentence.',
    },
    {
      title: '2. "Hand-under-Hand" Interactive Visual Guide',
      icon: Layers,
      tag: 'Interactive Skill Practice',
      description:
        'Teepa Snow’s famous technique: Instead of pulling or grabbing someone’s hand, place your palm under theirs so they hold the fork/towel and feel in control. An animated interactive slider showing hand placement builds muscle memory.',
    },
    {
      title: '3. 2-Minute Audio Scripts for Stressed Ears',
      icon: Mic,
      tag: 'Hands-Free Caregiving',
      description:
        'Caregivers rarely sit at laptops. They are washing dishes or folding laundry. Short 90-second compassionate voice notes modeled on empathetic hospice & dementia nurses reinforce de-escalation tone.',
    },
    {
      title: '4. The Behavior & Trigger Pattern Journal',
      icon: ClipboardCheck,
      tag: 'Personalized Clinical Data',
      description:
        'A super-fast 30-second log: "Agitation happened at [Time] during [Activity]". After 5 days, the app charts: "Notice your mom gets agitated mainly at 4:30 PM after sitting in the dim living room. Try closing blinds at 3:45 PM."',
    },
    {
      title: '5. Family Sync & Script Card Share',
      icon: Share2,
      tag: 'Family Cohesion',
      description:
        'Caregivers often say: "I try to be gentle, but my brother comes over and argues with Dad, undoing everything!" Let them export a 1-page "Dad’s Gentle Communication Rules" to text to family members.',
    },
    {
      title: '6. Caregiver Heart Anchor (Anti-Burnout Check-In)',
      icon: Heart,
      tag: 'Emotional Validation',
      description:
        'Recognizing ambiguous grief: "It is normal to miss who they were while loving who they are today." Prompts self-compassion to prevent caregiver burnout.',
    },
  ];

  const copyBlueprint = () => {
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2500);
  };

  return (
    <div className="space-y-8">
      {/* SECTION 1: Direct Answer to the User's Accuracy Question */}
      <div className="bg-gradient-to-b from-white/95 via-sky-50/30 to-blue-50/20 rounded-[2.5rem] border border-sky-100/80 p-6 sm:p-9 shadow-sm shadow-sky-100/50 space-y-6">
        <div>
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-100/70 border border-sky-200/60 text-xs font-semibold text-sky-800 mb-2.5 shadow-2xs">
            <ClipboardCheck className="w-4 h-4 text-sky-600" />
            <span>Clinical Requirements Specification</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-800 tracking-tight">
            What Information We Need for 100% Accurate Content
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 mt-1 max-w-3xl leading-relaxed">
            Dementia care cannot be one-size-fits-all. In geriatric neurology and dementia psychology, tailoring educational content to be 100% clinically accurate requires these 4 core clinical criteria:
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {TAILORING_REQUIREMENTS.map((req) => (
            <div
              key={req.id}
              className="bg-sky-50/40 rounded-xl p-4 sm:p-5 border border-sky-200/80 flex flex-col justify-between"
            >
              <div>
                <h3 className="font-bold text-sm text-slate-900 mb-1.5">{req.title}</h3>
                <p className="text-xs text-slate-600 leading-relaxed mb-3">{req.whyItMatters}</p>

                <div className="bg-white p-3 rounded-lg border border-sky-100 space-y-1.5 mb-3">
                  <span className="text-[11px] font-bold text-sky-900 uppercase tracking-wide">
                    Key Questions for Your Users:
                  </span>
                  <ul className="text-xs text-slate-700 space-y-1 list-disc pl-4">
                    {req.questionsToAnswer.map((q, idx) => (
                      <li key={idx} className="leading-snug">
                        {q}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="bg-sky-100/60 p-2.5 rounded-lg border border-sky-200 text-[11px] text-sky-950">
                <span className="font-semibold">Clinical Impact: </span>
                {req.clinicalExample}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* SECTION 2: Interactive Curriculum Tailoring Builder */}
      <div className="bg-white/90 rounded-[2.5rem] border border-sky-100/80 p-6 sm:p-9 shadow-sm shadow-sky-100/40 space-y-7">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-100/70 border border-sky-200/60 text-xs font-semibold text-sky-800 mb-2 shadow-2xs">
              <Sparkles className="w-3.5 h-3.5 text-sky-600" />
              <span>Interactive Tailoring Simulator</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-bold text-slate-800">
              Generate a Tailored Learning Curriculum
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Select your app’s target behavioral parameters below to see how the educational curriculum adapts in real time.
            </p>
          </div>

          <button
            onClick={copyBlueprint}
            className="self-start sm:self-auto flex items-center gap-2 px-4 py-2.5 rounded-full bg-sky-600 hover:bg-sky-700 text-white text-xs font-semibold shadow-xs transition-all hover:scale-102"
          >
            {isCopied ? <Check className="w-4 h-4 stroke-[3]" /> : <Download className="w-4 h-4" />}
            <span>{isCopied ? 'Blueprint Copied!' : 'Copy Tailored Curriculum'}</span>
          </button>
        </div>

        {/* Behavioral Target Checkboxes */}
        <div className="space-y-2">
          <label className="text-xs font-bold text-slate-700 block">
            1. Select Behavioral Goals to Target:
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
            {behaviorOptions.map((opt) => {
              const isSelected = selectedBehaviors.includes(opt.id);
              return (
                <button
                  key={opt.id}
                  onClick={() => toggleBehavior(opt.id)}
                  className={`text-left p-3 rounded-lg border text-xs flex items-center justify-between transition-all ${
                    isSelected
                      ? 'bg-sky-50 border-sky-400 font-semibold text-sky-950 ring-1 ring-sky-300'
                      : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <div>
                    <p className="font-semibold">{opt.label}</p>
                    <p className="text-[10px] text-slate-500 font-normal">{opt.category}</p>
                  </div>
                  <div
                    className={`w-4 h-4 rounded flex items-center justify-center shrink-0 text-[10px] ${
                      isSelected ? 'bg-sky-600 text-white' : 'border border-slate-300'
                    }`}
                  >
                    {isSelected && <Check className="w-3 h-3 stroke-[3]" />}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Subtype and Staging Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Dementia Subtype */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-700 block">
              2. Dementia Subtype Nuance:
            </label>
            <div className="space-y-1.5">
              {dementiaSubtypes.map((sub) => {
                const isSelected = selectedSubtype === sub.id;
                return (
                  <button
                    key={sub.id}
                    onClick={() => setSelectedSubtype(sub.id)}
                    className={`w-full text-left p-2.5 rounded-lg border text-xs transition-all ${
                      isSelected
                        ? 'bg-sky-50 border-sky-400 font-semibold text-sky-950 ring-1 ring-sky-300'
                        : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <div className="font-semibold text-slate-800">{sub.name}</div>
                    <div className="text-[11px] text-slate-500 font-normal mt-0.5">{sub.clinicalFocus}</div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Staging & Caregiver Context */}
          <div className="space-y-4">
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-700 block">
                3. Disease Progression Stage:
              </label>
              <div className="space-y-1.5">
                {stages.map((stg) => {
                  const isSelected = selectedStage === stg.id;
                  return (
                    <button
                      key={stg.id}
                      onClick={() => setSelectedStage(stg.id)}
                      className={`w-full text-left p-2 rounded-lg border text-xs transition-all ${
                        isSelected
                          ? 'bg-sky-50 border-sky-400 font-semibold text-sky-950 ring-1 ring-sky-300'
                          : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      <span className="font-semibold">{stg.name}</span>
                      <span className="text-[11px] text-slate-500 font-normal ml-2">({stg.detail})</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-700 block">
                4. Primary Caregiver Dynamic:
              </label>
              <div className="flex gap-2 text-xs">
                {[
                  { id: 'spouse', label: 'Spouse / Partner (Living together)' },
                  { id: 'adult-child', label: 'Adult Child (Balancing life/family)' },
                  { id: 'other', label: 'Extended Family / Long Distance' },
                ].map((role) => (
                  <button
                    key={role.id}
                    onClick={() => setSelectedCaregiverRole(role.id)}
                    className={`flex-1 p-2 rounded-lg border text-center transition-all ${
                      selectedCaregiverRole === role.id
                        ? 'bg-sky-600 text-white font-semibold'
                        : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    {role.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Generated Curriculum Preview Output */}
        <div className="bg-sky-50/70 rounded-xl p-4 sm:p-5 border border-sky-200 space-y-3">
          <div className="flex items-center justify-between text-xs font-bold text-sky-950">
            <div className="flex items-center gap-1.5">
              <FileCheck className="w-4 h-4 text-sky-600" />
              <span>Tailored Curriculum Blueprint Generated for Your App:</span>
            </div>
            <span className="text-[11px] font-normal text-sky-700">
              Targeting {selectedBehaviors.length} behaviors · {selectedStage.toUpperCase()} stage
            </span>
          </div>

          <div className="bg-white p-4 rounded-xl border border-sky-100 text-xs space-y-2.5">
            <div className="font-semibold text-slate-800 text-sm">
              Curriculum Core: "Understanding & Diffusing {selectedBehaviors.join(', ').replace(/-/g, ' ')}"
            </div>
            <div className="text-slate-600 text-xs leading-relaxed space-y-1.5">
              <p>
                • <strong className="text-slate-800">Neurological Deep-Dive:</strong> How{' '}
                {dementiaSubtypes.find((s) => s.id === selectedSubtype)?.name} affects the brain's ability to process
                sensory input in {selectedStage} stage.
              </p>
              <p>
                • <strong className="text-slate-800">Root-Cause Detective Module:</strong> Step-by-step investigation of
                immediate physical pain, room lighting, and communication pace tailored for{' '}
                {selectedCaregiverRole === 'spouse' ? 'spousal daily co-habitation' : 'adult child caregiver schedules'}.
              </p>
              <p>
                • <strong className="text-slate-800">Action Script Vault:</strong> Exact verbal validation phrases and
                visual de-escalation gestures (e.g. Hand-under-Hand and sensory warm towel protocol).
              </p>
              <p>
                • <strong className="text-slate-800">Clinical Emergency Boundary:</strong> Explicit guidance on distinguishing
                chronic dementia behaviors from sudden acute delirium (UTIs, stroke, medication adverse reactions).
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* SECTION 3: Brainstorming Ideas to Make the Learning Section Interactive & Engaging */}
      <div className="bg-gradient-to-b from-white/95 via-sky-50/30 to-blue-50/20 rounded-[2.5rem] border border-sky-100/80 p-6 sm:p-9 shadow-sm shadow-sky-100/50 space-y-6">
        <div>
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-100/70 border border-sky-200/60 text-xs font-semibold text-sky-800 mb-2 shadow-2xs">
            <Lightbulb className="w-4 h-4 text-amber-500" />
            <span>Interactive Learning Brainstorm</span>
          </div>
          <h3 className="text-xl sm:text-2xl font-bold text-slate-800">
            Brainstorm: Ways to Make this Learning Section Work for Users
          </h3>
          <p className="text-xs sm:text-sm text-slate-600 mt-1">
            Because family caregivers are emotionally overwhelmed and cognitively exhausted, traditional textbooks fail. Here are 6 interactive UX concepts designed specifically for their mental state:
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {brainstormIdeas.map((idea, idx) => {
            const Icon = idea.icon;
            return (
              <div
                key={idx}
                className="bg-sky-50/30 rounded-xl p-4 border border-sky-100/90 hover:border-sky-300 transition-colors flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <div className="w-8 h-8 rounded-lg bg-sky-100 text-sky-700 flex items-center justify-center">
                      <Icon className="w-4 h-4" />
                    </div>
                    <span className="text-[10px] font-semibold text-sky-700 bg-sky-50 px-2 py-0.5 rounded border border-sky-200/60">
                      {idea.tag}
                    </span>
                  </div>
                  <h4 className="font-bold text-xs text-slate-900 mb-1.5">{idea.title}</h4>
                  <p className="text-xs text-slate-600 leading-relaxed">{idea.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
