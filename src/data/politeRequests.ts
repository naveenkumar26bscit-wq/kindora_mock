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

export type RequestContextId = 'College' | 'Home' | 'Workplace' | 'Daily Life'

export interface ContextRequestPair {
  id: string
  context: RequestContextId
  situation: string
  formal: string
  informal: string
  note: string
}

export const REQUEST_CONTEXTS: RequestContextId[] = ['College', 'Home', 'Workplace', 'Daily Life']

export const CONTEXT_REQUEST_PAIRS: ContextRequestPair[] = [
  {
    id: 'col-notes',
    context: 'College',
    situation: 'Asking for lecture notes you missed',
    formal: 'Could you please share the notes from Tuesday’s lecture when you have a moment?',
    informal: 'Hey, can you send me Tuesday’s notes?',
    note: 'Use the formal phrasing with professors or new classmates.',
  },
  {
    id: 'col-deadline',
    context: 'College',
    situation: 'Requesting a short assignment extension',
    formal: 'Would it be possible to submit the assignment by Friday afternoon?',
    informal: 'Can I turn this in on Friday instead?',
    note: 'Adding "would it be possible" shows respect for academic rules.',
  },
  {
    id: 'home-help',
    context: 'Home',
    situation: 'Asking a family member to help carry groceries',
    formal: 'Would you mind helping me bring in the groceries when you are free?',
    informal: 'Hey, can you grab a couple of grocery bags?',
    note: 'At home, informal is natural with close family; formal works nicely with guests or elders.',
  },
  {
    id: 'home-quiet',
    context: 'Home',
    situation: 'Asking someone to lower the volume',
    formal: 'Could we please keep the volume a little lower while I finish my call?',
    informal: 'Could you turn it down a bit? I’m on a call.',
    note: 'Explaining why makes either version sound calmer and kinder.',
  },
  {
    id: 'work-review',
    context: 'Workplace',
    situation: 'Asking a colleague to review a document',
    formal: 'When you have a chance, would you be able to review this report before 4 PM?',
    informal: 'Hey, can you take a quick look at this report today?',
    note: 'Use formal phrasing with managers, clients, or cross-team stakeholders.',
  },
  {
    id: 'work-leave',
    context: 'Workplace',
    situation: 'Requesting time off for an appointment',
    formal: 'May I take Tuesday morning off for a medical appointment?',
    informal: 'Is it okay if I step out Tuesday morning?',
    note: '"May I" keeps workplace permission requests clear and professional.',
  },
  {
    id: 'daily-seat',
    context: 'Daily Life',
    situation: 'Asking for a seat in a cafe or bus',
    formal: 'Excuse me, may I take this seat if it is not taken?',
    informal: 'Hey, is anyone sitting here?',
    note: 'Starting with "Excuse me" is an effortless way to sound polite in public.',
  },
  {
    id: 'daily-photo',
    context: 'Daily Life',
    situation: 'Asking someone to take a quick photo',
    formal: 'Excuse me, would you mind taking a quick photo for us?',
    informal: 'Hey, could you snap a quick pic for us?',
    note: 'Use formal language with strangers to show warmth and appreciation.',
  },
]
