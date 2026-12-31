export interface FillBlankItem {
  id: string
  context: string
  before: string
  after: string
  answer: string
  options: string[]
  explanation: string
}

export const FILL_BLANK_EXERCISES: FillBlankItem[] = [
  {
    id: 'ex-1',
    context: 'College',
    before: '',
    after: 'you please repeat the last example?',
    answer: 'Could',
    options: ['Could', 'Must', 'Should', 'Tell'],
    explanation: '"Could you please..." turns a direct question into a warm, polite request.',
  },
  {
    id: 'ex-2',
    context: 'Home',
    before: 'Would you',
    after: 'helping me carry these grocery bags?',
    answer: 'mind',
    options: ['mind', 'give', 'tell', 'make'],
    explanation: '"Would you mind + verb-ing" checks kindly if someone is comfortable helping.',
  },
  {
    id: 'ex-3',
    context: 'Workplace',
    before: '',
    after: 'I leave ten minutes early for an appointment today?',
    answer: 'May',
    options: ['May', 'Do', 'Will', 'Should'],
    explanation: '"May I..." is polite and professional when asking for permission at work.',
  },
  {
    id: 'ex-4',
    context: 'Daily Life',
    before: 'Excuse me, could I borrow your pen',
    after: '?',
    answer: 'please',
    options: ['please', 'now', 'fast', 'must'],
    explanation: 'Adding "please" softens any everyday request with strangers.',
  },
  {
    id: 'ex-5',
    context: 'Friends',
    before: 'Hey,',
    after: 'you text me once you reach home?',
    answer: 'can',
    options: ['can', 'shall', 'ought', 'have'],
    explanation: '"Can" feels natural and friendly with close friends and family.',
  },
  {
    id: 'ex-6',
    context: 'Teamwork',
    before: '',
    after: 'you be able to share your feedback before Friday?',
    answer: 'Would',
    options: ['Would', 'Do', 'Must', 'Need'],
    explanation: '"Would you be able to..." shows extra respect for a teammate’s schedule.',
  },
]

export interface QuizQuestion {
  id: string
  context: string
  question: string
  options: [string, string, string, string]
  correctIndex: 0 | 1 | 2 | 3
  explanation: string
}

export const MULTIPLE_CHOICE_QUIZ: QuizQuestion[] = [
  {
    id: 'quiz-1',
    context: 'College',
    question: 'Which is the most polite way to ask a professor for extra time?',
    options: [
      'Give me two more days for this.',
      'Would it be possible to submit this by Friday?',
      'I need more time, okay?',
      'You have to extend my deadline.',
    ],
    correctIndex: 1,
    explanation: '"Would it be possible..." is respectful, clear, and works well in academic settings.',
  },
  {
    id: 'quiz-2',
    context: 'Workplace',
    question: 'How do you ask a busy teammate to review a document?',
    options: [
      'Check this right now.',
      'Why haven’t you looked at my draft?',
      'When you have a moment, could you review this draft?',
      'Read this and tell me fast.',
    ],
    correctIndex: 2,
    explanation: 'Adding "when you have a moment" respects their schedule and lowers pressure.',
  },
  {
    id: 'quiz-3',
    context: 'Daily Life',
    question: 'Which phrase asks for permission most formally in a meeting?',
    options: [
      'May I ask a quick question?',
      'Let me talk.',
      'Tell me the answer.',
      'Stop and listen to me.',
    ],
    correctIndex: 0,
    explanation: '"May I..." is the standard formal and courteous way to request permission.',
  },
  {
    id: 'quiz-4',
    context: 'Home',
    question: 'Which request sounds calmest when you are on a phone call?',
    options: [
      'Turn that noise off immediately!',
      'Could you lower the volume a little? I’m on a call.',
      'Shut the TV off now.',
      'Why is it always so loud here?',
    ],
    correctIndex: 1,
    explanation: 'Using "Could you" and giving a brief reason keeps requests warm and respectful.',
  },
  {
    id: 'quiz-5',
    context: 'General',
    question: 'Which word usually sounds the most casual with close friends?',
    options: ['May', 'Would', 'Could', 'Can'],
    correctIndex: 3,
    explanation: 'On the politeness scale, "Can" is the most relaxed and natural with close friends.',
  },
]
