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
