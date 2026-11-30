import React, { useState } from 'react';
import { TRIGGER_CATEGORIES } from '../data/learningContent';
import { EvidenceCitations } from './EvidenceCitations';
import {
  Eye,
  ShieldAlert,
  Thermometer,
  Volume2,
  UserX,
  Brain,
  Sparkles,
  Info,
  Heart,
  Lightbulb,
} from 'lucide-react';

export type IcebergTierId = 'visible' | 'physical' | 'environmental' | 'emotional' | 'neurological';

interface IcebergTier {
  id: IcebergTierId;
  title: string;
  depthLabel: string;
  depthPercent: string;
  isAboveWater: boolean;
  colorName: string;
  icon: React.ComponentType<{ className?: string }>;
  keySigns: string[];
  clinicalInsight: string;
  whatCaregiverCanDo: string;
  caregiverMotto: string;
  evidenceResourceIds: string[];
}

interface IcebergInfographicProps {
  onOpenResources?: () => void;
}

export const IcebergInfographic: React.FC<IcebergInfographicProps> = ({
  onOpenResources,
}) => {
  const [activeTierId, setActiveTierId] = useState<IcebergTierId>('physical');
  const [hoveredTierId, setHoveredTierId] = useState<IcebergTierId | null>(null);

  const tiers: IcebergTier[] = [
    {
      id: 'visible',
      title: 'The Tip of the Iceberg: What You See & Hear',
      depthLabel: 'Above the Surface · Only ~10% of the Reality',
      depthPercent: 'The Tip (10%)',
      isAboveWater: true,
      colorName: 'sky',
      icon: Eye,
      keySigns: [
        'Resisting showers, bathing, or clothing changes',
        'Restless pacing near doors or shaking door locks',
        'Repetitive questioning ("Where are we going? Where is my mom?")',
        'Accusing family of stealing wallet, purse, or jewelry',
        'Sudden defensive reactions: batting hands away, yelling, or crying',
      ],
      clinicalInsight:
        'What caregivers observe is merely the smoke alarm sounding — not the fire itself. Scolding, debating facts, or trying to logically correct visible behavior almost always escalates panic because the brain lacks the executive ability to process argument.',
      whatCaregiverCanDo:
        'Pause for 5 seconds. Step back two paces. Unclench your shoulders. Tell yourself: "My loved one is not giving me a hard time; they are having a hard time. Let\'s look underneath the surface."',
      caregiverMotto: 'Look past the outward symptom to discover the unmet need.',
      evidenceResourceIds: ['kitwood-pcc', 'alz-assoc'],
    },
    {
      id: 'physical',
      title: 'Submerged Level 1: Physical & Biological Needs',
      depthLabel: 'Submerged · 10%–30% Depth (Most Common Trigger)',
      depthPercent: '10–30% Depth',
      isAboveWater: false,
      colorName: 'blue',
      icon: Thermometer,
      keySigns: [
        'Silent Urinary Tract Infection (the #1 sneaky cause of sudden acute confusion)',
        'Unexpressed physical pain (arthritis, toothache, back pain, headache)',
        'Constipation, abdominal cramping, or painfully full bladder',
        'Dehydration, dry mouth, or sudden drop in blood sugar (hunger)',
        'Sensory barriers: dirty glasses, wax-blocked ears, dead hearing aid battery',
      ],
      clinicalInsight:
        'Damage to the brain\'s parietal lobe impairs interoception — the ability to locate and verbally report pain. A person with dementia cannot say "My molar throbs." Instead, the discomfort spills out as irritability, combativeness, or refusal to eat.',
      whatCaregiverCanDo:
        'Check their temperature for infections, offer warm sips of water, gently check when they last had a bowel movement, and observe non-verbal pain cues like wincing, holding a joint, or guarding a limb.',
      caregiverMotto: 'Always investigate the body before assuming cognitive decline.',
      evidenceResourceIds: ['dice-approach', 'nia-nih'],
    },
    {
      id: 'environmental',
      title: 'Submerged Level 2: Environmental & Sensory Distortion',
      depthLabel: 'Submerged · 30%–60% Depth (Physical Space Triggers)',
      depthPercent: '30–60% Depth',
      isAboveWater: false,
      colorName: 'cyan',
      icon: Volume2,
      keySigns: [
        'Acoustic noise chaos (TV blaring + dishwasher humming + multiple conversations)',
        'Visual depth distortion (dark rugs or shadows looking like open holes in the floor)',
        'Cold bathroom tiles or chilly air causing shivering during dressing',
        'Mirrors showing an elderly face they perceive as an unfamiliar intruder',
        'Harsh fluorescent glare on polished linoleum floors causing disorientation',
      ],
      clinicalInsight:
        'Dementia causes "tunnel vision" (shrinking peripheral view from 180° to 30°) and flattens depth perception. The sensory filter in the brain is broken, meaning background noises and shadows feel like imminent physical threats.',
      whatCaregiverCanDo:
        'Turn off unnecessary background TVs or radios. Remove dark high-contrast floor rugs. Pre-warm bathrooms with a space heater before hygiene routines. Cover dark evening windows and mirrors if they cause distress.',
      caregiverMotto: 'Modify the physical environment so the brain feels safe.',
      evidenceResourceIds: ['teepa-snow', 'nia-nih'],
    },
    {
      id: 'emotional',
      title: 'Submerged Level 3: Emotional & Relational Needs',
      depthLabel: 'Submerged · 60%–80% Depth (Dignity & Security)',
      depthPercent: '60–80% Depth',
      isAboveWater: false,
      colorName: 'indigo',
      icon: UserX,
      keySigns: [
        'Terror of abandonment or panic when the caregiver leaves the room',
        'Feeling rushed, patronized, ordered around, or treated like a toddler',
        'Emotional contagion: instantly mirroring the caregiver\'s stress, sighing, or tension',
        'Loss of life role: frantic urge to "go to work" or "pick up the kids from school"',
      ],
      clinicalInsight:
        'Even in late-stage dementia when language and logic are gone, the emotional amygdala remains sharp. A person may not remember your name, but their nervous system instantly registers whether you are stressed or calm.',
      whatCaregiverCanDo:
        'Approach slowly from the front at eye level. Use a warm, relaxed vocal tone. Validate the underlying emotion first: "You are safe with me. I will never leave you." Offer simple shared tasks like folding warm towels.',
      caregiverMotto: 'They may forget what you said, but they will never forget how you made them feel.',
      evidenceResourceIds: ['kitwood-pcc', 'naomi-feil'],
    },
    {
      id: 'neurological',
      title: 'Submerged Level 4: Neurological & Brain Changes',
      depthLabel: 'Submerged · 80%–100% Depth (The Disease Architecture)',
      depthPercent: '80–100% Depth',
      isAboveWater: false,
      colorName: 'violet',
      icon: Brain,
      keySigns: [
        'Frontal lobe damage: loss of impulse inhibition and judgment (loss of "social filter")',
        'Hippocampal cell death: short-term memory buffer lasts only 30 to 60 seconds',
        'Circadian clock decay: late-afternoon disorientation and panic (Sundowning)',
        'Agnosia: seeing a fork, spoon, or toothbrush but no longer recognizing what it is for',
      ],
      clinicalInsight:
        'These behaviors are physical symptoms of a fatal neurodegenerative condition — exactly like a tremor in Parkinson\'s. The person cannot "try harder" or "choose to remember." Brain tissue has literally been lost in these pathways.',
      whatCaregiverCanDo:
        'Let go of correcting facts or asking "Don\'t you remember?". Enter their reality with grace. If their brain places them in 1968, ask them loving questions about that time instead of reminding them their parents died.',
      caregiverMotto: 'Enter their reality rather than forcing them into yours.',
      evidenceResourceIds: ['nia-nih', 'alz-assoc', 'naomi-feil'],
    },
  ];

  const currentTier = tiers.find((t) => t.id === activeTierId) || tiers[1];
  const CurrentIcon = currentTier.icon;
  const isHovered = (id: IcebergTierId) => hoveredTierId === id || activeTierId === id;

  // Retrieve matching detailed trigger examples from learning data
  const matchingCategory = TRIGGER_CATEGORIES.find((c) => c.id === activeTierId);

  return (
    <div className="bg-gradient-to-b from-white/95 via-sky-50/30 to-blue-50/20 rounded-[1.75rem] sm:rounded-[2.5rem] border border-sky-100/80 p-4 sm:p-9 shadow-sm shadow-sky-100/50 space-y-5 sm:space-y-8">
      {/* Soft Header with flowing curved badge */}
      <div className="max-w-3xl">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-100/70 border border-sky-200/60 text-xs font-semibold text-sky-800 mb-2.5 shadow-2xs">
          <Sparkles className="w-3.5 h-3.5 text-sky-600" />
          <span>Core Educational Model</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-slate-800 tracking-tight">
          The Dementia Behavior Iceberg
        </h2>
        <p className="text-sm text-slate-600 mt-2 leading-relaxed">
          Just like an ocean iceberg, <span className="font-semibold text-slate-800">only 10% of what is happening is visible above the surface</span>.
          When a loved one resists care, shouts, or paces, those actions are merely the visible tip.
          Explore each level of the iceberg below to understand what their brain and body are experiencing beneath the waterline.
        </p>
      </div>

      {/* Main Interactive Stage with soft rounded silhouettes */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-7 items-start">
        {/* Left Column: Authentic Organic SVG Iceberg Canvas */}
        <div className="lg:col-span-6 bg-gradient-to-b from-sky-50 via-sky-100/50 to-blue-200/40 rounded-[1.5rem] sm:rounded-[2rem] p-3.5 sm:p-6 border border-sky-200/60 shadow-xs flex flex-col items-center">
          {/* Top Graphic Caption */}
          <div className="w-full flex items-center justify-between text-xs text-slate-600 mb-2 px-1">
            <span className="font-semibold text-sky-900 flex items-center gap-1.5">
              <Eye className="w-4 h-4 text-sky-600" />
              <span>Interactive Iceberg Diagram</span>
            </span>
            <span className="text-[11px] text-sky-700/80">Click any level to learn</span>
          </div>

          {/* SVG Canvas for the Realistic Iceberg */}
          <div className="w-full relative select-none">
            <svg
              viewBox="0 0 540 640"
              className="w-full h-auto drop-shadow-sm transition-all"
              style={{ maxHeight: '540px' }}
            >
              <defs>
                {/* Sky Gradient */}
                <linearGradient id="skyGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#f0f9ff" />
                  <stop offset="70%" stopColor="#e0f2fe" />
                  <stop offset="100%" stopColor="#bae6fd" />
                </linearGradient>

                {/* Ocean Depth Gradient */}
                <linearGradient id="oceanGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.45" />
                  <stop offset="18%" stopColor="#0284c7" stopOpacity="0.75" />
                  <stop offset="45%" stopColor="#0369a1" stopOpacity="0.9" />
                  <stop offset="75%" stopColor="#075985" stopOpacity="0.96" />
                  <stop offset="100%" stopColor="#0c4a6e" stopOpacity="1" />
                </linearGradient>

                {/* Ice Tip Above Water - Snowy Highlights */}
                <linearGradient id="iceTipLeft" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#ffffff" />
                  <stop offset="50%" stopColor="#f0f9ff" />
                  <stop offset="100%" stopColor="#e0f2fe" />
                </linearGradient>

                <linearGradient id="iceTipRight" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#e0f2fe" />
                  <stop offset="60%" stopColor="#bae6fd" />
                  <stop offset="100%" stopColor="#7dd3fc" />
                </linearGradient>

                {/* Submerged Iceberg Gradients per Tier */}
                <linearGradient id="iceSub1" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#e0f2fe" stopOpacity="0.95" />
                  <stop offset="100%" stopColor="#7dd3fc" stopOpacity="0.9" />
                </linearGradient>

                <linearGradient id="iceSub2" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#7dd3fc" stopOpacity="0.92" />
                  <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.88" />
                </linearGradient>

                <linearGradient id="iceSub3" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.88" />
                  <stop offset="100%" stopColor="#0284c7" stopOpacity="0.85" />
                </linearGradient>

                <linearGradient id="iceSub4" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#0284c7" stopOpacity="0.88" />
                  <stop offset="100%" stopColor="#0369a1" stopOpacity="0.92" />
                </linearGradient>

                {/* Glow Filter for Active Level */}
                <filter id="activeGlow" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="3.5" result="blur" />
                  <feComposite in="SourceGraphic" in2="blur" operator="over" />
                </filter>
              </defs>

              {/* Sky Background */}
              <rect x="0" y="0" width="540" height="175" fill="url(#skyGrad)" rx="24" />

              {/* Soft Clouds in Sky */}
              <path
                d="M 60 70 Q 75 50 95 65 Q 115 50 135 65 Q 155 75 140 90 L 55 90 Z"
                fill="#ffffff"
                opacity="0.6"
              />
              <path
                d="M 400 55 Q 415 35 435 50 Q 455 35 475 50 Q 495 60 480 75 L 395 75 Z"
                fill="#ffffff"
                opacity="0.55"
              />

              {/* Ocean Depths Background */}
              <rect x="0" y="175" width="540" height="465" fill="url(#oceanGrad)" rx="24" />

              {/* Underwater Sunbeam Light Rays */}
              <polygon points="120,175 160,175 220,600 150,600" fill="#ffffff" opacity="0.05" />
              <polygon points="260,175 310,175 420,600 350,600" fill="#ffffff" opacity="0.06" />
              <polygon points="400,175 440,175 510,500 460,500" fill="#ffffff" opacity="0.04" />

              {/* Floating Underwater Bubbles */}
              <circle cx="85" cy="240" r="4" fill="#ffffff" opacity="0.3" />
              <circle cx="95" cy="225" r="2.5" fill="#ffffff" opacity="0.35" />
              <circle cx="450" cy="310" r="4.5" fill="#ffffff" opacity="0.25" />
              <circle cx="465" cy="460" r="3.5" fill="#ffffff" opacity="0.2" />
              <circle cx="70" cy="510" r="5" fill="#ffffff" opacity="0.15" />

              {/* ======================================================== */}
              {/* TIER: TIP OF THE ICEBERG (Above Sea Level) */}
              {/* ======================================================== */}
              <g
                id="tier-visible"
                className="cursor-pointer transition-all duration-200"
                onClick={() => setActiveTierId('visible')}
                onMouseEnter={() => setHoveredTierId('visible')}
                onMouseLeave={() => setHoveredTierId(null)}
              >
                {/* Left Facet */}
                <polygon
                  points="270,35 195,175 270,175"
                  fill="url(#iceTipLeft)"
                  stroke={isHovered('visible') ? '#0284c7' : '#93c5fd'}
                  strokeWidth={isHovered('visible') ? '3.5' : '1.5'}
                  filter={isHovered('visible') ? 'url(#activeGlow)' : undefined}
                />
                {/* Right Facet */}
                <polygon
                  points="270,35 270,175 345,175 315,110"
                  fill="url(#iceTipRight)"
                  stroke={isHovered('visible') ? '#0284c7' : '#93c5fd'}
                  strokeWidth={isHovered('visible') ? '3.5' : '1.5'}
                  filter={isHovered('visible') ? 'url(#activeGlow)' : undefined}
                />
                {/* Secondary Ridge Facets */}
                <polygon points="270,35 240,95 270,135 285,85" fill="#ffffff" opacity="0.8" />
                <polygon points="240,95 195,175 235,175 270,135" fill="#bae6fd" opacity="0.5" />
                {/* Snow Cap Accent at Apex */}
                <polygon points="270,35 255,60 270,68 285,58" fill="#ffffff" />

                {/* Soft Rounded Tip Badge */}
                <rect
                  x="195"
                  y="78"
                  width="150"
                  height="28"
                  rx="14"
                  fill="#ffffff"
                  stroke={activeTierId === 'visible' ? '#0284c7' : '#bae6fd'}
                  strokeWidth="1.5"
                  opacity="0.95"
                />
                <text
                  x="270"
                  y="96"
                  textAnchor="middle"
                  fontSize="11"
                  fontWeight="bold"
                  fill="#0369a1"
                >
                  THE TIP · 10% VISIBLE
                </text>
              </g>

              {/* Waterline is rendered after the iceberg tiers so it sits cleanly at the surface */}

              {/* ======================================================== */}
              {/* SUBMERGED LEVEL 1: Physical & Biological Needs (10–30%) */}
              {/* ======================================================== */}
              <g
                id="tier-physical"
                className="cursor-pointer transition-all duration-200"
                onClick={() => setActiveTierId('physical')}
                onMouseEnter={() => setHoveredTierId('physical')}
                onMouseLeave={() => setHoveredTierId(null)}
              >
                <polygon
                  points="195,175 345,175 385,280 155,280"
                  fill="url(#iceSub1)"
                  stroke={isHovered('physical') ? '#ffffff' : '#38bdf8'}
                  strokeWidth={isHovered('physical') ? '3.5' : '1.5'}
                  filter={isHovered('physical') ? 'url(#activeGlow)' : undefined}
                />
                <polygon points="270,175 240,240 270,280 305,225" fill="#ffffff" opacity="0.3" />
                <polygon points="195,175 240,240 155,280" fill="#bae6fd" opacity="0.25" />

                {/* Soft Pill Badge */}
                <rect
                  x="160"
                  y="216"
                  width="220"
                  height="28"
                  rx="14"
                  fill={activeTierId === 'physical' ? '#0284c7' : '#ffffff'}
                  stroke="#38bdf8"
                  strokeWidth="1.5"
                  opacity="0.95"
                />
                <text
                  x="270"
                  y="234"
                  textAnchor="middle"
                  fontSize="11"
                  fontWeight="bold"
                  fill={activeTierId === 'physical' ? '#ffffff' : '#0369a1'}
                >
                  LEVEL 1: PHYSICAL NEEDS (10–30%)
                </text>
              </g>

              <line x1="40" y1="280" x2="500" y2="280" stroke="#7dd3fc" strokeWidth="1" strokeDasharray="4 4" opacity="0.5" />
              <text x="45" y="275" fontSize="10" fill="#e0f2fe" fontWeight="600">Depth: -30%</text>

              {/* ======================================================== */}
              {/* SUBMERGED LEVEL 2: Environmental & Sensory (30–60%) */}
              {/* ======================================================== */}
              <g
                id="tier-environmental"
                className="cursor-pointer transition-all duration-200"
                onClick={() => setActiveTierId('environmental')}
                onMouseEnter={() => setHoveredTierId('environmental')}
                onMouseLeave={() => setHoveredTierId(null)}
              >
                <polygon
                  points="155,280 385,280 435,395 105,395"
                  fill="url(#iceSub2)"
                  stroke={isHovered('environmental') ? '#ffffff' : '#0ea5e9'}
                  strokeWidth={isHovered('environmental') ? '3.5' : '1.5'}
                  filter={isHovered('environmental') ? 'url(#activeGlow)' : undefined}
                />
                <polygon points="270,280 230,340 270,395 320,335" fill="#ffffff" opacity="0.25" />
                <polygon points="385,280 320,335 435,395" fill="#0369a1" opacity="0.2" />

                <rect
                  x="145"
                  y="326"
                  width="250"
                  height="28"
                  rx="14"
                  fill={activeTierId === 'environmental' ? '#0369a1' : '#ffffff'}
                  stroke="#38bdf8"
                  strokeWidth="1.5"
                  opacity="0.95"
                />
                <text
                  x="270"
                  y="344"
                  textAnchor="middle"
                  fontSize="11"
                  fontWeight="bold"
                  fill={activeTierId === 'environmental' ? '#ffffff' : '#0369a1'}
                >
                  LEVEL 2: ENVIRONMENT & SENSES (30–60%)
                </text>
              </g>

              <line x1="40" y1="395" x2="500" y2="395" stroke="#38bdf8" strokeWidth="1" strokeDasharray="4 4" opacity="0.5" />
              <text x="45" y="390" fontSize="10" fill="#e0f2fe" fontWeight="600">Depth: -60%</text>

              {/* ======================================================== */}
              {/* SUBMERGED LEVEL 3: Emotional & Relational Needs (60–80%) */}
              {/* ======================================================== */}
              <g
                id="tier-emotional"
                className="cursor-pointer transition-all duration-200"
                onClick={() => setActiveTierId('emotional')}
                onMouseEnter={() => setHoveredTierId('emotional')}
                onMouseLeave={() => setHoveredTierId(null)}
              >
                <polygon
                  points="105,395 435,395 410,505 130,505"
                  fill="url(#iceSub3)"
                  stroke={isHovered('emotional') ? '#ffffff' : '#0284c7'}
                  strokeWidth={isHovered('emotional') ? '3.5' : '1.5'}
                  filter={isHovered('emotional') ? 'url(#activeGlow)' : undefined}
                />
                <polygon points="270,395 220,450 270,505 320,445" fill="#ffffff" opacity="0.2" />
                <polygon points="105,395 220,450 130,505" fill="#075985" opacity="0.3" />

                <rect
                  x="140"
                  y="438"
                  width="260"
                  height="28"
                  rx="14"
                  fill={activeTierId === 'emotional' ? '#075985' : '#ffffff'}
                  stroke="#38bdf8"
                  strokeWidth="1.5"
                  opacity="0.95"
                />
                <text
                  x="270"
                  y="456"
                  textAnchor="middle"
                  fontSize="11"
                  fontWeight="bold"
                  fill={activeTierId === 'emotional' ? '#ffffff' : '#0369a1'}
                >
                  LEVEL 3: EMOTIONS & DIGNITY (60–80%)
                </text>
              </g>

              <line x1="40" y1="505" x2="500" y2="505" stroke="#0284c7" strokeWidth="1" strokeDasharray="4 4" opacity="0.5" />
              <text x="45" y="500" fontSize="10" fill="#bae6fd" fontWeight="600">Depth: -80%</text>

              {/* ======================================================== */}
              {/* SUBMERGED LEVEL 4: Neurological & Brain Changes (80–100%) */}
              {/* ======================================================== */}
              <g
                id="tier-neurological"
                className="cursor-pointer transition-all duration-200"
                onClick={() => setActiveTierId('neurological')}
                onMouseEnter={() => setHoveredTierId('neurological')}
                onMouseLeave={() => setHoveredTierId(null)}
              >
                <polygon
                  points="130,505 410,505 320,605 220,605"
                  fill="url(#iceSub4)"
                  stroke={isHovered('neurological') ? '#ffffff' : '#0369a1'}
                  strokeWidth={isHovered('neurological') ? '3.5' : '1.5'}
                  filter={isHovered('neurological') ? 'url(#activeGlow)' : undefined}
                />
                <polygon points="270,505 250,560 270,605 290,555" fill="#ffffff" opacity="0.15" />

                <rect
                  x="135"
                  y="543"
                  width="270"
                  height="28"
                  rx="14"
                  fill={activeTierId === 'neurological' ? '#0c4a6e' : '#ffffff'}
                  stroke="#38bdf8"
                  strokeWidth="1.5"
                  opacity="0.95"
                />
                <text
                  x="270"
                  y="561"
                  textAnchor="middle"
                  fontSize="11"
                  fontWeight="bold"
                  fill={activeTierId === 'neurological' ? '#ffffff' : '#0369a1'}
                >
                  LEVEL 4: BRAIN CHANGES (80–100%)
                </text>
              </g>

              <text x="45" y="605" fontSize="10" fill="#7dd3fc" fontWeight="600">Depth: -100% (The Foundation)</text>

              {/* ======================================================== */}
              {/* WATERLINE / SEA LEVEL MARKER (rendered on top so tiers never block it) */}
              {/* ======================================================== */}
              <g id="waterline-group" className="pointer-events-none">
                <rect x="0" y="170" width="540" height="12" fill="#38bdf8" opacity="0.35" />
                <path
                  d="M 0 175 Q 30 171 60 175 T 120 175 T 180 175 T 240 175 T 300 175 T 360 175 T 420 175 T 480 175 T 540 175"
                  fill="none"
                  stroke="#ffffff"
                  strokeWidth="3"
                  strokeLinecap="round"
                  opacity="0.95"
                />
                <path
                  d="M 0 178 Q 25 174 50 178 T 100 178 T 150 178 T 200 178 T 250 178 T 300 178 T 350 178 T 400 178 T 450 178 T 500 178 T 540 178"
                  fill="none"
                  stroke="#bae6fd"
                  strokeWidth="1.5"
                  opacity="0.7"
                />
                <rect
                  x="135"
                  y="162"
                  width="270"
                  height="26"
                  rx="13"
                  fill="#0369a1"
                  stroke="#e0f2fe"
                  strokeWidth="1.25"
                />
                <text
                  x="270"
                  y="179"
                  textAnchor="middle"
                  fontSize="10"
                  fontWeight="bold"
                  letterSpacing="0.7"
                  fill="#ffffff"
                >
                  WATERLINE · THE SURFACE OF AWARENESS
                </text>
              </g>
            </svg>
          </div>

          {/* Flowing pill buttons beneath graphic */}
          <div className="w-full mt-4 flex flex-nowrap overflow-x-auto no-scrollbar sm:flex-wrap sm:justify-center gap-1.5 pt-3 border-t border-sky-200/50">
            {tiers.map((tier) => {
              const isSelected = activeTierId === tier.id;
              return (
                <button
                  key={tier.id}
                  onClick={() => setActiveTierId(tier.id)}
                  className={`py-2 px-3.5 rounded-full text-xs font-semibold whitespace-nowrap shrink-0 transition-all duration-150 ${
                    isSelected
                      ? 'bg-sky-600 text-white shadow-xs scale-102 ring-2 ring-sky-300/40'
                      : 'bg-white/90 text-sky-900 hover:bg-white hover:text-sky-950 border border-sky-200/60'
                  }`}
                >
                  {tier.depthPercent}
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Column: Soft Cloud-Like Learning Guide */}
        <div className="lg:col-span-6 bg-white/90 rounded-[1.5rem] sm:rounded-[2rem] p-4 sm:p-7 border border-sky-100/90 shadow-sm shadow-sky-100/40 space-y-5">
          {/* Header with Circular Icon Vessel */}
          <div className="flex items-center gap-3.5 pb-4 border-b border-sky-100/80">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-sky-400 to-blue-500 text-white flex items-center justify-center shrink-0 shadow-sm shadow-sky-200">
              <CurrentIcon className="w-6 h-6" />
            </div>
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-sky-600">
                {currentTier.depthLabel}
              </span>
              <h3 className="text-xl font-bold text-slate-800 tracking-tight mt-0.5">
                {currentTier.title}
              </h3>
            </div>
          </div>

          {/* Observable vs Hidden Factors */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-600 mb-2.5 flex items-center gap-1.5">
              <Info className="w-3.5 h-3.5 text-sky-600" />
              <span>
                {currentTier.isAboveWater
                  ? 'Common Observable Behaviors (What You Witness):'
                  : 'Hidden Submerged Triggers in This Depth:'}
              </span>
            </h4>
            <div className="space-y-2">
              {currentTier.keySigns.map((sign, idx) => (
                <div
                  key={idx}
                  className="bg-sky-50/60 p-3 rounded-2xl border border-sky-100/80 text-sm text-slate-700 flex items-start gap-2.5 transition-colors hover:bg-sky-50"
                >
                  <span className="w-2 h-2 rounded-full bg-sky-500 mt-2 shrink-0" />
                  <span className="leading-relaxed">{sign}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Neurological / Psychological Rationale */}
          <div className="bg-gradient-to-r from-sky-50/80 via-blue-50/50 to-sky-50/60 p-4 rounded-2xl border border-sky-200/70 space-y-1.5">
            <div className="flex items-center gap-1.5 text-xs font-bold text-sky-950">
              <Brain className="w-4 h-4 text-sky-600" />
              <span>What Is Happening Inside Their Brain:</span>
            </div>
            <p className="text-sm text-slate-600 leading-relaxed font-normal">
              {currentTier.clinicalInsight}
            </p>
          </div>

          {/* Deep Learning Case Examples (Integrated from trigger database, no practical application checklist) */}
          {matchingCategory && matchingCategory.commonExamples.length > 0 && (
            <div className="space-y-2.5 pt-1">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-600 flex items-center gap-1.5">
                <Lightbulb className="w-3.5 h-3.5 text-amber-500" />
                <span>Real-Life Triggers & Clues for Family Members:</span>
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {matchingCategory.commonExamples.slice(0, 2).map((ex, idx) => (
                  <div
                    key={idx}
                    className="bg-white p-3.5 rounded-2xl border border-sky-100 shadow-2xs space-y-1.5"
                  >
                    <div className="text-sm font-bold text-slate-800">{ex.title}</div>
                    <p className="text-xs sm:text-sm text-slate-500 leading-relaxed line-clamp-3">{ex.description}</p>
                    <div className="text-xs text-sky-800 font-medium pt-0.5">
                      <span className="font-semibold text-sky-950">Clue: </span>
                      {ex.clueForCaregiver}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Evidence-Based Caregiver Mindset Guidance */}
          <div className="bg-sky-100/70 p-4 rounded-2xl border border-sky-200/80 space-y-1 shadow-2xs">
            <div className="flex items-center gap-1.5 text-xs font-bold text-sky-950">
              <ShieldAlert className="w-4 h-4 text-sky-700" />
              <span>How Caregivers Can Reframe This:</span>
            </div>
            <p className="text-sm text-sky-950 leading-relaxed font-medium">
              {currentTier.whatCaregiverCanDo}
            </p>
          </div>

          {/* Caregiver Anchor Motto in a Pill Container */}
          <div className="rounded-2xl sm:rounded-full bg-gradient-to-r from-sky-50 to-blue-100/70 px-4 py-2.5 border border-sky-200/80 text-sm italic text-sky-900 flex items-center gap-2">
            <Heart className="w-4 h-4 text-sky-600 shrink-0 fill-sky-200" />
            <span>
              <span className="font-medium not-italic text-sky-950">Takeaway: </span>
              <span className="leading-snug">"{currentTier.caregiverMotto}"</span>
            </span>
          </div>

          {/* Evidence Citations linking to Additional Resources */}
          <EvidenceCitations
            resourceIds={currentTier.evidenceResourceIds}
            onOpenResources={onOpenResources}
          />
        </div>
      </div>
    </div>
  );
};
