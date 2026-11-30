import {
  TriggerCategory,
  ScenarioStep,
  TranslationCard,
  QuizQuestion,
  BehavioralGoalRequirement,
  CommunicationTipSection,
  ResourceItem,
} from '../types/learning';

export const TRIGGER_CATEGORIES: TriggerCategory[] = [
  {
    id: 'physical',
    name: 'Submerged Level 1: Physical & Biological Needs',
    tagline: 'When the body hurts but words are lost (10–30% Depth)',
    color: 'sky',
    iconName: 'Activity',
    description:
      'People living with dementia often lose the brain circuitry needed to identify, locate, and verbally describe physical distress. Discomfort transforms directly into agitation, restlessness, or resistance.',
    commonExamples: [
      {
        title: 'Hidden Pain or Joint Discomfort',
        description:
          'Arthritis, dental infections, back pain, or tight shoes. Because they cannot say "My hip aches," they may resist standing up or push a caregiver away.',
        clueForCaregiver: 'Watch for furrowed brows, guarding a limb, grimacing during movement, or sudden refusal to walk.',
      },
      {
        title: 'Infections (Especially UTIs)',
        description:
          'A Urinary Tract Infection is the single most common cause of sudden, drastic behavioral escalation (delirium) in dementia without a fever.',
        clueForCaregiver: 'Sudden onset within 24-48 hours of intense confusion, agitation, or sudden nighttime wandering.',
      },
      {
        title: 'Constipation & Full Bladder',
        description:
          'Abdominal pressure and the urge to urinate without knowing where the bathroom is creates overwhelming panic.',
        clueForCaregiver: 'Restless pacing, picking at clothing, pulling at waistbands, or sudden irritability.',
      },
      {
        title: 'Sensory Loss & Fatigue',
        description:
          'Dirty glasses, dead hearing aid batteries, or severe cognitive fatigue from trying to process an overwhelming world.',
        clueForCaregiver: 'Startling easily when approached from the side; escalating irritability in the late afternoon.',
      },
    ],
    quickChecklist: [
      'Are they hungry, thirsty, or mouth dry?',
      'When was their last bowel movement?',
      'Could they be in physical pain (teeth, back, joints)?',
      'Are clothes too tight, itchy, or shoes pinching?',
      'Check temperature: could they have a UTI or fever?',
    ],
  },
  {
    id: 'environmental',
    name: 'Submerged Level 2: Environmental & Sensory Distortion',
    tagline: 'When the room sends distorted signals to the brain (30–60% Depth)',
    color: 'blue',
    iconName: 'Compass',
    description:
      'Dementia damages sensory processing. Peripheral vision narrows to "tunnel vision," depth perception flattens, and the brain cannot filter out background noise.',
    commonExamples: [
      {
        title: 'Sensory Overload & Noise Chaos',
        description:
          'A TV blaring in the background while two family members talk and a dishwasher hums sounds like a chaotic airport tarmac.',
        clueForCaregiver: 'Covering ears, pacing to leave the room, shouting, or defensive posturing.',
      },
      {
        title: 'Shadows & Visual Misinterpretation',
        description:
          'Harsh evening lighting casts long shadows across the floor. The brain interprets a dark rug or shadow as a gaping hole in the ground.',
        clueForCaregiver: 'Stopping dead in tracks, refusing to step forward, stepping over imaginary objects.',
      },
      {
        title: 'Mirrors & Unrecognized Reflections',
        description:
          'Because internal memory may place them at age 30, seeing an 80-year-old face in a mirror or dark window looks like an intruder in their home.',
        clueForCaregiver: 'Talking to the mirror, feeling watched, or demanding the intruder leave.',
      },
      {
        title: 'Room Temperature & Glare',
        description:
          'Older adults with dementia have poor thermoregulation and thinner skin. Cold bathroom tiles can feel like standing on ice.',
        clueForCaregiver: 'Frantic resistance to undressing or stepping into a shower stall.',
      },
    ],
    quickChecklist: [
      'Is the television or radio competing with conversation?',
      'Is there glare on polished floors or dark confusing rugs?',
      'Are mirrors causing fear or confusion about strangers?',
      'Is the room too hot, cold, drafty, or overly bright?',
      'Are too many people speaking at the same time?',
    ],
  },
  {
    id: 'communication',
    name: 'Submerged Level 3: Communication & Relational Needs',
    tagline: 'When well-intentioned requests feel like impossible tests (60–80% Depth)',
    color: 'cyan',
    iconName: 'MessageSquareQuote',
    description:
      'Family members naturally talk at standard adult conversational speeds with multi-step commands. To a brain with dementia, complex tasks feel terrifying and invasive.',
  commonExamples: [
    {
      title: 'Multi-Step Overwhelm',
      description:
        'Saying "Let’s take off your slippers, walk into the bathroom, put on your blue robe, and brush your teeth" paralyzes working memory.',
      clueForCaregiver: 'Blank stare, stubborn freeze, or yelling "Leave me alone!" due to panic.',
    },
    {
      title: 'Reality Orientation & Fact-Checking',
      description:
        'Correcting them ("Mom, your husband died 15 years ago!") forces them to re-experience raw grief and betrayal as if hearing it for the first time.',
      clueForCaregiver: 'Sudden tears, outrage, or distrust ("You are lying to me to steal my house!").',
    },
    {
      title: 'Rushing & Caregiver Stress Contagion',
      description:
        'Dementia spares emotional resonance (the amygdala) even when language is lost. If the caregiver feels rushed or exasperated, the person mirrors that anxiety immediately.',
      clueForCaregiver: 'Tensing muscles, resisting assistance, heightened combative defense.',
    },
    {
      title: 'Surprise Approaches from Behind or Side',
      description:
        'Because vision shrinks from 180 degrees to binocular tunnel vision (teacup/binocular sight), touching them without front eye-contact feels like an assault.',
      clueForCaregiver: 'Swinging an arm, jumping back, gasp of terror.',
    },
  ],
  quickChecklist: [
    'Am I giving ONE single step at a time?',
    'Am I speaking slowly, warmly, at eye-level from the front?',
    'Am I trying to correct or debate memory facts?',
    'Am I giving 5–10 seconds for their brain to process before repeating?',
    'Is my own body language or voice projecting stress or rush?',
  ],
},
{
  id: 'neurological',
  name: 'Submerged Level 4: Neurological & Brain Changes',
  tagline: 'When the disease itself rewires perception and impulse (80–100% Depth)',
  color: 'indigo',
  iconName: 'Brain',
  description:
    'Brain tissue loss specifically damages the frontal lobe (the social filter and planning center) and the hippocampus (recent memory catalog). Behaviors are brain symptoms, not personality flaws.',
  commonExamples: [
    {
      title: 'Sundowning & Circadian Rhythm Disruption',
      description:
        'Late afternoon fatigue combined with diminished daylight triggers circadian confusion, restlessness, and a desperate urge to "go home" or "pick up the kids."',
      clueForCaregiver: 'Pacing near doors, packing bags, increased disorientation starting around 4:00 PM.',
    },
    {
      title: 'Loss of the Frontal Lobe "Filter"',
      description:
        'The frontal lobe normally inhibits raw impulses. When damaged, blunt remarks, undressing in public, or curses emerge without conscious malicious intent.',
      clueForCaregiver: 'Impulsive behavior that would have deeply embarrassed their younger self.',
    },
    {
      title: 'Agnosia (Loss of Object Recognition)',
      description:
        'The eyes see fine, but the brain cannot identify what the object is for. A toothbrush looks like a weapon; food on a white plate is invisible.',
      clueForCaregiver: 'Holding utensils strangely, pushing food away, or using hairbrushes on soup.',
    },
    {
      title: 'Time Compression & Looking for Parents',
      description:
        'As recent decades of memory fade first, they feel in their gut that they are 25 years old with small children waiting for dinner or parents expecting them home.',
      clueForCaregiver: 'Deep worry about neglected responsibilities from 40 years ago.',
    },
  ],
  quickChecklist: [
    'Is this happening at the exact same hour every day (Sundowning)?',
    'Are they feeling an urgent need to fulfill a past life duty (work/kids)?',
    'Could visual contrast be the issue (e.g. food blending into a plate)?',
    'Am I remembering that their frontal filter is physically damaged?',
    'Can I redirect to a purposeful, safe version of that past identity?',
  ],
},
];

export const SCENARIOS: ScenarioStep[] = [
  {
    id: 'shower-resistance',
    title: 'Resistance to Bathing & Hygiene',
    behavior: 'Grandma tightly crosses her arms, screams "Don\'t touch me!", and tries to strike away your hand when led into the bathroom.',
    timeAndSetting: 'Tuesday Morning, 9:30 AM · Hallway leading to Master Bathroom',
    context:
      'Grandma has moderate Alzheimer\'s. She used to be a private, dignified schoolteacher. Bathing has become a traumatic battleground three times a week.',
    commonCaregiverMistake:
      'Saying loudly "Mom, you haven\'t bathed in 4 days and you smell! Come on, let\'s get this over with quickly!" and pulling her toward the shower.',
    clues: [
      {
        category: 'physical',
        label: 'Sensory Temperature Shock',
        description:
          'Older skin has fewer thermal receptors; bathroom tile feels icy, and running water hitting bare skin can feel like burning needles or drowning.',
        isPrimaryRootCause: true,
      },
      {
        category: 'environmental',
        label: 'Acoustic Echo & Visual Intimidation',
        description:
          'Tiled bathrooms echo intensely. The dark drain in the shower floor looks to her damaged depth perception like an open black hole.',
        isPrimaryRootCause: false,
      },
      {
        category: 'emotional',
        label: 'Vulnerability & Modesty Threat',
        description:
          'To be undressed by another person (even an adult child) feels like an intimate violation when she does not fully recognize who you are today.',
        isPrimaryRootCause: true,
      },
      {
        category: 'communication',
        label: 'Surprise & Lack of Control',
        description:
          'Announcing "It\'s shower time" immediately triggers resistance. She has no control over what is happening to her own body.',
        isPrimaryRootCause: false,
      },
    ],
    theBrainReality:
      'Grandma’s brain is registering a life-or-death assault. She is not being "stubborn"; she is in fight-or-flight defending her dignity against an incomprehensible invasion in a cold, echoing room.',
    gentleActionSteps: [
      'Pre-warm the bathroom with a space heater and use warm, fluffy towels to cover her body at all times (the "towel bath" technique).',
      'Cover the bottom of the tub with a light towel so the dark drain isn’t visible, and play soft Big Band music to dampen echoes.',
      'Never announce "It is shower time." Instead say: "Let\'s freshen up your hands with this warm lavender washcloth."',
      'Hand-under-hand technique: Place her hand on the washcloth and your hand gently over hers, letting her feel in control of the motion.',
    ],
    caregiverSelfCompassionNote:
      'You are doing one of the hardest tasks in human caregiving. Hygiene does not have to look like a daily 20-minute standing shower. A gentle sponge bath while keeping her warm and calm is 100% successful care.',
    evidenceResourceIds: ['teepa-snow', 'alz-assoc', 'dice-approach'],
  },
  {
    id: 'sundowning-exit',
    title: 'Sundowning & Packing to "Go Home"',
    behavior: 'Dad starts pacing vigorously by the front door with his coat on, shaking the door handle, demanding his car keys because "the kids need to be picked up from school."',
    timeAndSetting: 'Daily at 4:45 PM · Front Foyer at Dusk',
    context:
      'His children are all grown adults in their 40s. He was an engineer and devoted provider. Every late afternoon, this urgent panic peaks.',
    commonCaregiverMistake:
      'Arguing: "Dad! Look at me! I\'m your kid and I\'m 42 years old! You don\'t drive anymore and you sold your car 3 years ago! Sit down!"',
    clues: [
      {
        category: 'physical',
        label: 'Circadian Fatigue & Low Blood Sugar',
        description:
          'Afternoon drop in cortisol and mental energy, combined with hunger 3 hours after lunch, depletes the brain\'s ability to cope.',
        isPrimaryRootCause: false,
      },
      {
        category: 'environmental',
        label: 'Dimming Daylight & Shadow Glare',
        description:
          'As twilight falls, shadows lengthen through windows, causing visual hallucinations and disorientation.',
        isPrimaryRootCause: true,
      },
      {
        category: 'emotional',
        label: 'Responsibility & Need for Safety',
        description:
          'The core emotion is not about real school; it is about his deep lifelong identity as a protector. He feels terrifying failure if he neglects his children.',
        isPrimaryRootCause: true,
      },
      {
        category: 'communication',
        label: 'Confrontation Escalation',
        description:
          'Telling him he is old and cannot drive robs him of competence and triggers immense humiliation and panic.',
        isPrimaryRootCause: false,
      },
    ],
    theBrainReality:
      'Dad’s brain has slipped back in time to 1988. He is experiencing genuine, visceral parental terror that his little babies are standing in the cold waiting for him. Telling him they are 40 sounds like a sick trick.',
    gentleActionSteps: [
      'Turn on indoor lights and close the window blinds around 3:30 PM BEFORE dusk begins, preventing twilight shadows.',
      'Offer a warm, soothing snack and warm beverage (e.g. warm chamomile or decaf tea with honey) around 4:00 PM to steady blood sugar.',
      'Validate his protective love first: "You are such an amazing father. You always make sure everyone is safe."',
      'Gentle therapeutic redirection: "The kids called earlier and said the bus is bringing them straight to the house today! While we wait, could you help me fold these towels or look over this blueprint?"',
    ],
    caregiverSelfCompassionNote:
      'Sundowning is purely a biological and neurological rhythm, not something you failed to manage. Anticipating it with light, snacks, and purposeful activity softens the transition.',
    evidenceResourceIds: ['nia-nih', 'alz-assoc', 'naomi-feil'],
  },
  {
    id: 'paranoia-theft',
    title: 'Accusations & Stolen Belongings',
    behavior: 'Mom accuses you of stealing her purse and wedding ring, shouting: "I know you sneaked into my room! You want all my money!"',
    timeAndSetting: 'Sunday Afternoon, 2:00 PM · Living Room',
    context:
      'Mom misplaces items frequently due to memory loss. When she cannot find them, her brain fills in the blank with the only logical explanation: someone took them.',
    commonCaregiverMistake:
      'Defensive arguing: "How could you say that?! I sacrificed my whole career to take care of you! I have never stolen a penny from you!"',
    clues: [
      {
        category: 'physical',
        label: 'Cognitive Memory Gap',
        description:
          'She hid the purse in a safe spot 30 minutes ago because she felt anxious, but her short-term memory formed no record of the action.',
        isPrimaryRootCause: true,
      },
      {
        category: 'emotional',
        label: 'Terror Over Losing Control of Her World',
        description:
          'Losing one’s wallet or keys represents total loss of independence and safety. Accusing others is a protective ego defense against admitting memory loss.',
        isPrimaryRootCause: true,
      },
      {
        category: 'environmental',
        label: 'Hiding Places / Clutter Confusion',
        description:
          'Dark dresser drawers, clothes piles, or wastebaskets where she tucks items for safekeeping.',
        isPrimaryRootCause: false,
      },
      {
        category: 'communication',
        label: 'Taking the Accusation Personally',
        description:
          'Caregivers naturally feel hurt and betrayed, which leads to counter-defensiveness that escalates the panic.',
        isPrimaryRootCause: false,
      },
    ],
    theBrainReality:
      'Confabulation and paranoia are the brain’s desperate attempt to maintain order. In her reality, the purse was right there, now it is gone, and her brain cannot accept the terrifying truth that her own memory failed.',
    gentleActionSteps: [
      'Take a deep breath and repeat silently: "This is the dementia speaking, not my mother. She is terrified, not cruel."',
      'Agree and join her team instead of defending yourself: "Oh no, your purse is missing? That must feel so unsettling! I would be so stressed too."',
      'Engage in detective partner mode: "Let\'s look together. You check under the armchair and I will check the dresser."',
      'Proactive care tip: Keep 2 or 3 identical duplicate purses or inexpensive substitute rings so you can magically "find" one easily.',
    ],
    caregiverSelfCompassionNote:
      'It hurts deeply when the person you are exhausting yourself to care for calls you a thief. It is okay to step out of the room for 2 minutes to cry or breathe.',
    evidenceResourceIds: ['nia-nih', 'alz-assoc', 'kitwood-pcc'],
  },
];

export const PERSPECTIVE_DECODERS: TranslationCard[] = [
  {
    id: 'rep-1',
    category: 'repetitive',
    observableBehavior: 'Asking "What time are we leaving?" every 90 seconds for 2 hours.',
    internalExperience: 'My internal clock has stopped working. I feel an impending sense of urgency and chaos, and asking this is the only anchor keeping me grounded.',
    underlyingNeed: 'Need for certainty, reassurance, and reduction of background anxiety.',
    whatToSay: '"We are staying right here until lunch at 12:00. You are totally safe with me, let\'s look at this photo book."',
    whatToAvoid: '"I just told you that two minutes ago! Stop asking!"',
    evidenceResourceIds: ['alz-assoc', 'kitwood-pcc'],
  },
  {
    id: 'shad-1',
    category: 'shadowing',
    observableBehavior: 'Following you into the bathroom, kitchen, and standing inches behind you all day.',
    internalExperience: 'You are my single tether to safety in an alien world. When you vanish from my sight, I feel like a lost child in a dark forest.',
    underlyingNeed: 'Fear of abandonment and sensory disorientation.',
    whatToSay: '"I am just making us tea right here in the kitchen. Here is a soft towel to fold next to me at the counter."',
    whatToAvoid: '"Give me space! I can\'t even use the restroom alone!"',
    evidenceResourceIds: ['alz-assoc', 'kitwood-pcc'],
  },
  {
    id: 'resist-1',
    category: 'resistance',
    observableBehavior: 'Clamping teeth shut and batting away spoon during mealtime.',
    internalExperience: 'The food looks like an unrecognizable mush, the metal spoon feels cold and threatening, or my mouth has painful ulcers I cannot speak about.',
    underlyingNeed: 'Autonomy, physical comfort, and sensory clarity.',
    whatToSay: 'Present bite-sized colorful finger foods on a contrasting plate; take a bite yourself first and smile: "Mmm, sweet sweet peaches."',
    whatToAvoid: 'Forcing the spoon against teeth or scolding like a toddler.',
    evidenceResourceIds: ['teepa-snow', 'dice-approach'],
  },
  {
    id: 'paranoia-1',
    category: 'paranoia',
    observableBehavior: '"Someone broke in and rearranged my closet! Everything is wrong!"',
    internalExperience: 'Things do not look the way my memory expects them to. My mind cannot reconcile the gap, so it invents a story to make sense of the world.',
    underlyingNeed: 'Validation of feelings, desire for order and familiar comfort.',
    whatToSay: '"That feels so frustrating when things aren\'t where you expect! Let me help you put your favorite sweater right on top."',
    whatToAvoid: '"Nobody broke in, Mom. You did that yesterday yourself."',
    evidenceResourceIds: ['nia-nih', 'naomi-feil'],
  },
  {
    id: 'home-1',
    category: 'wandering',
    observableBehavior: '"I need to go home right now! Why are you keeping me locked in here?" (while standing in their own living room).',
    internalExperience: '"Home" represents a feeling of familiarity, childhood safety, and control—not a physical street address. My surroundings suddenly feel foreign and scary.',
    underlyingNeed: 'Need for emotional safety, belonging, and familiar comfort.',
    whatToSay: '"You really miss home right now. Let\'s sit with this warm blanket and tell me what your favorite room in your childhood house looked like."',
    whatToAvoid: '"You ARE home! Look around, you\'ve lived in this house for 30 years!"',
    evidenceResourceIds: ['naomi-feil', 'alz-assoc'],
  },
  {
    id: 'name-1',
    category: 'repetitive',
    observableBehavior: 'Looking blankly at a visiting grandchild or adult child and asking, "Who are you?"',
    internalExperience: 'My brain has misplaced the recent memory file linking your adult face to your name, even though I still feel warm familiarity when you smile.',
    underlyingNeed: 'Reassurance without the humiliation of being tested on memory.',
    whatToSay: '"Hi Dad, it\'s Sarah, your daughter! I brought your favorite strawberries so we can have a snack together."',
    whatToAvoid: '"Come on, Dad, you know who I am! Don\'t you remember my name?"',
    evidenceResourceIds: ['alz-assoc', 'nia-nih'],
  },
];

export const MICRO_QUIZ: QuizQuestion[] = [
  {
    id: 'q1',
    question: 'Your loved one suddenly becomes deeply agitated and combative in the afternoon, which is very unusual for them. What is the most clinically recommended first step?',
    context: 'Geriatric medicine emphasizes ruling out the body before assuming cognitive decline.',
    options: [
      {
        id: 'a',
        text: 'Assume their dementia has progressed to a new, worse permanent stage.',
        isCorrect: false,
        explanation: 'Dementia progresses gradually over months/years. Sudden drastic behavioral shifts within hours/days are almost always medical emergencies or physical discomforts.',
      },
      {
        id: 'b',
        text: 'Investigate physical triggers first: pain, full bladder, constipation, or a UTI.',
        isCorrect: true,
        explanation: 'Spot on! The PINCH ME protocol teaches caregivers to check for pain, infection (UTI), nutrition/dehydration, constipation, and medications before anything else.',
      },
      {
        id: 'c',
        text: 'Sit them down and explain logically why their anger is unjustified.',
        isCorrect: false,
        explanation: 'Logic and reasoning cannot be processed by a brain under distress or delirium, and will only increase panic and resistance.',
      },
    ],
  },
  {
    id: 'q2',
    question: 'Your mother with dementia tearfully asks, "Where is my mom? She promised to take me home!" Her mother passed away 30 years ago. How should you respond?',
    context: 'Consider the emotional core versus factual accuracy.',
    options: [
      {
        id: 'a',
        text: 'Validate her emotion: "You really miss your mom right now. Tell me about her smile." Then offer a comforting warm drink.',
        isCorrect: true,
        explanation: 'Beautifully done! Validation therapy honors the feeling (love, craving for safety) without re-traumatizing her with news of death.',
      },
      {
        id: 'b',
        text: 'Tell her firmly: "Mom, you are 84 years old. Your mother died in 1994, don\'t you remember?"',
        isCorrect: false,
        explanation: 'Reality orientation forces her to experience the agonizing fresh shock and grief of her mother dying all over again, causing severe distress.',
      },
      {
        id: 'c',
        text: 'Ignore the question completely and pretend you didn\'t hear her.',
        isCorrect: false,
        explanation: 'Being ignored makes the person feel invisible and amplifies panic.',
      },
    ],
  },
  {
    id: 'q3',
    question: 'Why does bathing and showering trigger intense resistance for so many people with dementia?',
    context: 'Think about sensory and cognitive vulnerability.',
    options: [
      {
        id: 'a',
        text: 'Because they are trying to test their caregiver’s patience and authority.',
        isCorrect: false,
        explanation: 'People with dementia do not calculate manipulative tactics. Their responses are survival reactions to fear and sensory overload.',
      },
      {
        id: 'b',
        text: 'Water sound/spray, cold air, loss of clothing modesty, and dark drain holes trigger instinctual terror in a brain with impaired processing.',
        isCorrect: true,
        explanation: 'Exactly right. To their distorted senses, a shower can feel like cold drowning, and a dark drain looks like an abyss.',
      },
      {
        id: 'c',
        text: 'Because older adults simply lose all interest in cleanliness.',
        isCorrect: false,
        explanation: 'Most people who resist showers maintained strict personal hygiene their entire lives; it is fear and sensory shock that stops them.',
      },
    ],
  },
];

export const TAILORING_REQUIREMENTS: BehavioralGoalRequirement[] = [
  {
    id: 'target-behaviors',
    title: '1. Which Specific Behaviors are Priority #1?',
    whyItMatters:
      'Each behavioral challenge has distinct neurochemical and environmental drivers. Tailoring content requires knowing whether you are addressing agitation, resistance to care, wandering, or repetitive communication.',
    questionsToAnswer: [
      'Which behavior causes the most daily distress right now? (e.g. Showering resistance, Sundowning pacing, Accusations of theft, Sleeplessness)?',
      'What time of day does it usually peak?',
      'What activity immediately precedes the behavior?',
    ],
    clinicalExample:
      'For hygiene resistance, the curriculum focuses on sensory prep, towel baths, and Hand-under-Hand technique. For Sundowning, it focuses on circadian lighting, afternoon cortisol dips, and reassurance loops.',
  },
  {
    id: 'dementia-type',
    title: '2. The Specific Dementia Subtype & Stage',
    whyItMatters:
      'Not all dementia is Alzheimer\'s! Lewy Body Dementia causes early vivid hallucinations and extreme sensitivity to antipsychotics; Frontotemporal Dementia (FTD) causes personality change with preserved memory; Vascular Dementia causes stepwise executive decline.',
    questionsToAnswer: [
      'Has a neurologist diagnosed Alzheimer’s, Lewy Body, Vascular, Frontotemporal (FTD), or Mixed dementia?',
      'What stage are they in? (Early/Mild: aware of deficits, depression common; Middle/Moderate: language loss, agnosia, high BPSD; Late/Severe: non-verbal, motor decline)?',
      'Are they still able to follow simple one-step verbal prompts?',
    ],
    clinicalExample:
      'A lesson on Lewy Body Dementia must warn caregivers NEVER to challenge visual hallucinations confrontationally, whereas Alzheimer\'s lessons focus heavily on short-term memory compensation.',
  },
  {
    id: 'caregiver-context',
    title: '3. The Caregiver’s Living Situation & Relationship',
    whyItMatters:
      'An 82-year-old frail spouse living alone with their partner faces completely different physical and emotional boundaries than a 45-year-old adult daughter visiting twice a week while juggling a job and kids.',
    questionsToAnswer: [
      'What is the relationship? (Spouse/Partner, Adult Child, Grandchild, In-law)?',
      'Do you live in the same home, or are you caregiving from a distance?',
      'Are there other family members or professional aides involved, or are you solo?',
    ],
    clinicalExample:
      'Spousal caregivers often struggle with role reversal and intimate care grief, needing modules on conserving physical energy and accepting outside help without guilt.',
  },
  {
    id: 'red-flags-safety',
    title: '4. Clinical Safety Boundaries & Delirium Thresholds',
    whyItMatters:
      'Educational content must be 100% accurate regarding when a behavior is manageable with communication versus when it is a medical emergency (acute delirium, silent stroke, severe pain, medication toxicity).',
    questionsToAnswer: [
      'What medical conditions do they have? (Diabetes, heart disease, history of UTIs, arthritis)?',
      'What medications are they currently taking that could cause drowsiness, falls, or confusion?',
      'Do you have an established geriatrician or primary care provider to contact?',
    ],
    clinicalExample:
      'Every behavioral module must have clear "Call the Doctor Immediately" safety callouts for sudden fever, sudden inability to bear weight, facial drooping, or sudden delirium.',
  },
];

export const COMMUNICATION_TIPS: CommunicationTipSection[] = [
  {
    id: 'patience',
    title: '1. Patience & Processing Time',
    subtitle: 'Slowing down to match the brain’s new rhythm',
    whyItHelps:
      'Dementia slows the brain’s ability to hear words, locate their meaning, and form a reply. What feels like a long silence to us is active mental work for your loved one.',
    brainScienceNote:
      'Healthy adults process spoken sentences in under 1 second. A person living with moderate dementia often needs 5 to 10 full seconds just to decode a single short sentence.',
    practicalStrategies: [
      {
        title: 'The 10-Second Rule',
        detail: 'After asking a question or making a request, silently count to 10 in your head before repeating yourself or jumping in.',
      },
      {
        title: 'Repeat the Exact Same Words',
        detail: 'If they did not catch it the first time, repeat the exact same short phrase calmly. Changing the wording forces their brain to restart decoding from scratch.',
      },
      {
        title: 'Drop Your Own Pace & Tone',
        detail: 'Lower your vocal pitch slightly and speak a bit slower—warm and unhurried, never loud or infantilizing.',
      },
    ],
    phraseComparison: {
      unhelpful: '"Come on, hurry up, put your coat on! Are you listening to me? We’re going to be late!"',
      helpful: '(Pause at eye level, gently hold the coat) "Here is your warm blue coat. Let’s put your right arm in." (Wait 10 seconds calmly).',
    },
    sourceAttribution: 'National Institute on Aging (NIA) & Positive Approach to Care (Teepa Snow)',
    evidenceResourceIds: ['nia-nih', 'teepa-snow'],
  },
  {
    id: 'avoiding-arguments',
    title: '2. Avoiding Arguments & Fact-Checking',
    subtitle: 'Choosing peace and connection over being right',
    whyItHelps:
      'When you try to correct someone with dementia using logic, facts, or dates, their brain experiences confusion, embarrassment, and threat—sparking defensiveness or anger.',
    brainScienceNote:
      'Damage to the hippocampus erases recent memory records. To your loved one, their version of events feels 100% real. Arguing feels like you are trying to trick or scold them.',
    practicalStrategies: [
      {
        title: 'Step Out of Power Struggles',
        detail: 'Ask yourself: "Does this fact affect their immediate safety?" If not, let go of correcting dates, names, or whether they already ate breakfast.',
      },
      {
        title: 'Never Quiz Their Memory',
        detail: 'Avoid questions starting with "Don’t you remember...?" or "Who is this?". Instead, offer context warmly right away.',
      },
      {
        title: 'Agree, Validate, Redirect',
        detail: 'Join their side ("That sounds so frustrating!"), address the emotion, and softly transition to a pleasant activity.',
      },
    ],
    phraseComparison: {
      unhelpful: '"Mom, you can’t go see your mother—she passed away 25 years ago! Why do you keep forgetting?"',
      helpful: '"You’re thinking about your mom today—she was such a caring person. Tell me about her favorite recipe while we have some tea."',
    },
    sourceAttribution: 'Validation Therapy (Naomi Feil) & Alzheimer’s Association',
    evidenceResourceIds: ['naomi-feil', 'alz-assoc'],
  },
  {
    id: 'simple-language',
    title: '3. Simple Language & One Step at a Time',
    subtitle: 'Breaking overwhelming tasks into calm, clear cues',
    whyItHelps:
      'Multi-step instructions and long explanations overload working memory, causing freeze responses, overwhelm, or sudden refusal.',
    brainScienceNote:
      'Working memory acts like a small mental notepad. In dementia, that notepad shrinks to hold only one short idea at a time.',
    practicalStrategies: [
      {
        title: 'One Single Step Per Sentence',
        detail: 'Instead of "Go to the bathroom, wash your hands, and get ready for dinner," start with only: "Let’s walk to the sink together."',
      },
      {
        title: 'Offer Two Simple Visual Choices',
        detail: 'Open-ended questions ("What do you want to wear?") cause panic. Hold up two shirts and ask: "Would you like the soft blue sweater or the green one?"',
      },
      {
        title: 'Approach from the Front + Visual Cues',
        detail: 'Make eye contact from the front before speaking, and point or gently demonstrate the motion (like picking up a spoon) so their eyes help their ears.',
      },
    ],
    phraseComparison: {
      unhelpful: '"What would you like for lunch today? We have soup, turkey, salad, or maybe leftovers if you prefer?"',
      helpful: '(Hold up two bowls gently) "Would you like warm tomato soup or a turkey sandwich?"',
    },
    sourceAttribution: 'Alzheimer’s Association & Johns Hopkins DICE™ Approach',
    evidenceResourceIds: ['alz-assoc', 'dice-approach'],
  },
  {
    id: 'empathy',
    title: '4. Empathy & Emotional Validation',
    subtitle: 'Speaking directly to the heart when words fade',
    whyItHelps:
      'Even when memory and vocabulary disappear, emotional sensitivity remains deeply intact. Your loved one reads your warmth, facial expression, and calm touch instantly.',
    brainScienceNote:
      'The brain’s emotional center (the amygdala) stays active far longer than language and memory centers. They mirror the safety—or stress—you bring into the room.',
    practicalStrategies: [
      {
        title: 'Name and Validate the Feeling First',
        detail: 'Before solving anything, acknowledge what they feel: "You look worried," "That sounds scary," or "I know you feel frustrated."',
      },
      {
        title: 'Lead with Connection Before Care',
        detail: 'Greet them warmly with a smile, a gentle hand hold, or a compliment before starting any task like taking medication or bathing.',
      },
      {
        title: 'Protect Their Lifelong Dignity',
        detail: 'Speak adult-to-adult (never baby talk), ask permission gently ("May I help you with your button?"), and preserve privacy whenever possible.',
      },
    ],
    phraseComparison: {
      unhelpful: '"Calm down! There’s nothing to be scared of, you’re making a big scene over nothing."',
      helpful: '"I can see you’re feeling really overwhelmed right now. You’re safe—I’m right here beside you, and we don’t have to rush."',
    },
    sourceAttribution: 'Person-Centered Care (Tom Kitwood) & Validation Institute',
    evidenceResourceIds: ['kitwood-pcc', 'naomi-feil'],
  },
];

export const APPROVED_RESOURCES: ResourceItem[] = [
  {
    id: 'alz-assoc',
    title: 'Communication & Dementia Caregiver Center',
    organizationOrAuthor: 'Alzheimer’s Association',
    category: 'organization',
    summary:
      'Practical, step-by-step family guides covering communication changes across early, middle, and late stages, plus strategies for bathing, sundowning, repetition, and safety.',
    howUsedInApp:
      'Informed our Real-Life Examples, Simple Language tips, and caregiver communication scripts.',
    url: 'https://www.alz.org/help-support/caregiving/daily-care/communications',
    helpline: 'Free 24/7 Helpline: 1-800-272-3900',
  },
  {
    id: 'nia-nih',
    title: 'Caring for a Person with Alzheimer’s Disease & Behavioral Changes',
    organizationOrAuthor: 'National Institute on Aging (NIA / NIH)',
    category: 'organization',
    summary:
      'Federal evidence-based caregiving handbook covering changes in communication, hallucinations, paranoia, wandering, home safety, and sudden medical triggers like UTIs.',
    howUsedInApp:
      'Informed our Patience guidance, medical red-flag warnings (sudden 24–48 hour changes), and environment adaptations.',
    url: 'https://www.nia.nih.gov/health/alzheimers-caregiving',
  },
  {
    id: 'dice-approach',
    title: 'The DICE™ Approach (Describe, Investigate, Create, Evaluate)',
    organizationOrAuthor: 'Dr. Helen C. Kales, Dr. Laura N. Gitlin & Dr. Constantine Lyketsos (Johns Hopkins / BMJ)',
    category: 'research',
    summary:
      'The gold-standard clinical framework published in The BMJ and JAGS for evaluating behavioral symptoms by investigating hidden physical pain, environment, and communication before medication.',
    howUsedInApp:
      'Forms the clinical backbone of our Behavior Detective cases and the 4 Submerged Levels of the Dementia Iceberg.',
    url: 'https://www.nia.nih.gov/research/blog/2019/08/dice-approach-managing-behavioral-symptoms-dementia',
  },
  {
    id: 'kitwood-pcc',
    title: 'Person-Centered Care & "Behavior as Communication" (Dementia Reconsidered)',
    organizationOrAuthor: 'Dr. Tom Kitwood (University of Bradford)',
    category: 'research',
    summary:
      'Foundational dementia care research demonstrating that agitation, resistance, and pacing are meaningful expressions of unmet physical or emotional needs—not intentional defiance.',
    howUsedInApp:
      'Directly inspired The Dementia Behavior Iceberg model and our Empathy & Dignity guidance.',
    url: 'https://www.alzheimers.org.uk/about-dementia/treatments/person-centred-care',
  },
  {
    id: 'teepa-snow',
    title: 'Positive Approach to Care® (PAC) & Sensory Changes in Dementia',
    organizationOrAuthor: 'Teepa Snow, MS, OTR/L, FAOTA',
    category: 'guide',
    summary:
      'Occupational therapy insights explaining how dementia narrows peripheral vision ("tunnel vision"), flattens depth perception, and why approaching from the front at eye level prevents fear.',
    howUsedInApp:
      'Shaped our environmental trigger explanations (shadows, dark rugs, cold showers) and gentle approach scripts.',
    url: 'https://teepasnow.com/resources/about-dementia/',
  },
  {
    id: 'naomi-feil',
    title: 'Validation Therapy (The Validation Breakthrough)',
    organizationOrAuthor: 'Naomi Feil, MSW, ACSW (Validation Training Institute)',
    category: 'guide',
    summary:
      'Evidence-informed communication method showing why validating a person’s feelings and entering their reality calms distress, whereas factual arguing causes fresh grief and anger.',
    howUsedInApp:
      'Guides our Avoiding Arguments section and helpful vs. unhelpful phrasing comparisons.',
    url: 'https://vfvalidation.org/about-validation/',
  },
];

