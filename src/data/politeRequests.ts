export type PoliteLevel = 'Beginner' | 'Intermediate' | 'Advanced'

export interface PoliteLesson {
  id: string
  level: PoliteLevel
  title: string
  duration: string
  scenario: string
  phrase: string
  tip: string
}

export const POLITE_LEVELS: PoliteLevel[] = ['Beginner', 'Intermediate', 'Advanced']

export interface ModalGuideItem {
  id: 'could' | 'would' | 'can' | 'may'
  word: string
  tone: string
  whenToUse: string
  pattern: string
  examples: {
    situation: string
    sentence: string
  }[]
}

export const MODAL_GUIDE: ModalGuideItem[] = [
  {
    id: 'could',
    word: 'Could',
    tone: 'Polite & Everyday',
    whenToUse: 'Use "could" for friendly, respectful requests with classmates, coworkers, or strangers.',
    pattern: 'Could you + action verb...?',
    examples: [
      { situation: 'Class', sentence: 'Could you share the notes from today?' },
      { situation: 'Shop', sentence: 'Could you help me find this book?' },
    ],
  },
  {
    id: 'would',
    word: 'Would',
    tone: 'Warm & Respectful',
    whenToUse: 'Use "would" when asking for a bigger favor or when you want to sound extra considerate.',
    pattern: 'Would you mind + verb-ing...? / Would you + verb...?',
    examples: [
      { situation: 'Teamwork', sentence: 'Would you mind reviewing my draft when you have time?' },
      { situation: 'Home', sentence: 'Would you pass the water bottle, please?' },
    ],
  },
  {
    id: 'can',
    word: 'Can',
    tone: 'Casual & Easy',
    whenToUse: 'Use "can" with close friends, family, or people you know well in relaxed situations.',
    pattern: 'Can you / Can I + action verb...?',
    examples: [
      { situation: 'Friend', sentence: 'Can you text me when you reach home?' },
      { situation: 'Group', sentence: 'Can I sit here?' },
    ],
  },
  {
    id: 'may',
    word: 'May',
    tone: 'Formal & Courteous',
    whenToUse: 'Use "may" to politely ask for permission in formal settings like offices, classrooms, or meetings.',
    pattern: 'May I + action verb...?',
    examples: [
      { situation: 'Meeting', sentence: 'May I ask a quick question?' },
      { situation: 'Office', sentence: 'May I step out for five minutes?' },
    ],
  },
]

export const POLITE_LESSONS: PoliteLesson[] = [
  {
    id: 'beg-please-could',
    level: 'Beginner',
    title: 'Using "Could You Please"',
    duration: '3 min',
    scenario: 'Asking a classmate or friend to repeat something you missed.',
    phrase: 'Could you please repeat that one more time?',
    tip: 'Pairing "could you" with "please" softens a direct command into a warm request.',
  },
  {
    id: 'beg-borrow',
    level: 'Beginner',
    title: 'Asking to Borrow Kindly',
    duration: '3 min',
    scenario: 'Borrowing a pen, charger, or notebook for a short time.',
    phrase: 'Would you mind if I borrowed this for a few minutes?',
    tip: 'Giving a clear timeframe reassures the other person.',
  },
  {
    id: 'int-favor',
    level: 'Intermediate',
    title: 'Requesting Help Without Pressure',
    duration: '5 min',
    scenario: 'Asking a teammate to review your work when they may be busy.',
    phrase: 'Whenever you have a moment, would you be able to glance over this?',
    tip: 'Acknowledging their schedule shows respect for their time and energy.',
  },
  {
    id: 'int-clarify',
    level: 'Intermediate',
    title: 'Politely Asking for Clarity',
    duration: '4 min',
    scenario: 'Following up when instructions feel unclear.',
    phrase: 'I want to make sure I get this right — could you share an example?',
    tip: 'Lead with your shared goal before asking your question.',
  },
  {
    id: 'adv-boundary',
    level: 'Advanced',
    title: 'Negotiating Deadlines Gracefully',
    duration: '6 min',
    scenario: 'Requesting extra time on an important task without sounding dismissive.',
    phrase: 'To give this the care it deserves, would it be possible to share it by Thursday?',
    tip: 'Frame the request around quality and offer a specific, realistic alternative.',
  },
  {
    id: 'adv-feedback',
    level: 'Advanced',
    title: 'Inviting Constructive Feedback',
    duration: '5 min',
    scenario: 'Asking a mentor or peer for honest input on a sensitive idea.',
    phrase: 'I really value your perspective — what is one thing you would improve here?',
    tip: 'Asking for "one thing" makes it easier for the other person to respond openly.',
  },
]
