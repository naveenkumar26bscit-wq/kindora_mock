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
