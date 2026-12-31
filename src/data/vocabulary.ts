export type VocabCategory = 'Asking' | 'Softening' | 'Permission' | 'Gratitude'

export interface VocabItem {
  id: string
  phrase: string
  meaning: string
  example: string
  category: VocabCategory
}

export const VOCAB_CATEGORIES: VocabCategory[] = [
  'Asking',
  'Softening',
  'Permission',
  'Gratitude',
]

export const VOCABULARY_ITEMS: VocabItem[] = [
  {
    id: 'could-you-possibly',
    phrase: 'Could you possibly…',
    meaning: 'A very polite way to ask someone to do something for you.',
    example: 'Could you possibly send me the link before our meeting?',
    category: 'Asking',
  },
  {
    id: 'would-you-mind',
    phrase: 'Would you mind…?',
    meaning: 'Asks politely whether someone is comfortable doing a favor.',
    example: 'Would you mind opening the window for a little fresh air?',
    category: 'Asking',
  },
  {
    id: 'when-you-have-a-moment',
    phrase: 'When you have a moment',
    meaning: 'Softens a request so the other person does not feel rushed.',
    example: 'When you have a moment, could you check my presentation slides?',
    category: 'Softening',
  },
  {
    id: 'if-its-no-trouble',
    phrase: 'If it’s no trouble',
    meaning: 'Shows care that your request should not inconvenience the listener.',
    example: 'If it’s no trouble, could I get a glass of warm water?',
    category: 'Softening',
  },
  {
    id: 'may-i',
    phrase: 'May I…?',
    meaning: 'A formal and respectful way to ask for permission.',
    example: 'May I borrow your pen to sign this form?',
    category: 'Permission',
  },
  {
    id: 'would-it-be-all-right',
    phrase: 'Would it be all right if…?',
    meaning: 'Checks kindly if an action or change is acceptable.',
    example: 'Would it be all right if I joined the call five minutes late?',
    category: 'Permission',
  },
  {
    id: 'i-would-really-appreciate',
    phrase: 'I’d really appreciate it',
    meaning: 'Expresses warm gratitude before or after making a request.',
    example: 'I’d really appreciate it if you could share your feedback.',
    category: 'Gratitude',
  },
  {
    id: 'thank-you-in-advance',
    phrase: 'Thank you in advance',
    meaning: 'Thanks someone ahead of time for their help and consideration.',
    example: 'Could you confirm your attendance today? Thank you in advance!',
    category: 'Gratitude',
  },
]
