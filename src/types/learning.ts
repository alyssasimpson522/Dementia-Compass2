export interface TriggerCategory {
  id: string;
  name: string;
  tagline: string;
  color: string;
  iconName: string;
  description: string;
  commonExamples: {
    title: string;
    description: string;
    clueForCaregiver: string;
  }[];
  quickChecklist: string[];
}

export interface ScenarioStep {
  id: string;
  title: string;
  behavior: string;
  timeAndSetting: string;
  context: string;
  commonCaregiverMistake: string;
  clues: {
    category: 'physical' | 'environmental' | 'emotional' | 'communication';
    label: string;
    description: string;
    isPrimaryRootCause: boolean;
  }[];
  theBrainReality: string;
  gentleActionSteps: string[];
  caregiverSelfCompassionNote: string;
  evidenceResourceIds?: string[];
}

export interface TranslationCard {
  id: string;
  observableBehavior: string;
  internalExperience: string;
  underlyingNeed: string;
  whatToSay: string;
  whatToAvoid: string;
  category: 'resistance' | 'repetitive' | 'paranoia' | 'wandering' | 'shadowing';
  evidenceResourceIds?: string[];
}

export interface QuizQuestion {
  id: string;
  question: string;
  context: string;
  options: {
    id: string;
    text: string;
    isCorrect: boolean;
    explanation: string;
  }[];
}

export interface BehavioralGoalRequirement {
  id: string;
  title: string;
  whyItMatters: string;
  questionsToAnswer: string[];
  clinicalExample: string;
}

export interface CommunicationTipSection {
  id: 'patience' | 'avoiding-arguments' | 'simple-language' | 'empathy';
  title: string;
  subtitle: string;
  whyItHelps: string;
  brainScienceNote: string;
  practicalStrategies: {
    title: string;
    detail: string;
  }[];
  phraseComparison: {
    unhelpful: string;
    helpful: string;
  };
  sourceAttribution: string;
  evidenceResourceIds?: string[];
}

export interface ResourceItem {
  id: string;
  title: string;
  organizationOrAuthor: string;
  category: 'organization' | 'research' | 'guide';
  summary: string;
  howUsedInApp: string;
  url: string;
  helpline?: string;
}
