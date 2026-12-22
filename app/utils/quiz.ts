export interface QuizOption {
  label: string
  /** Ürün handle'ı -> bu cevabın ona kattığı puan */
  points: Record<string, number>
}

export interface Quiz {
  title: string
  intro: string
  image: string
  questions: { title: string; options: QuizOption[] }[]
}

/** Cevapların (seçenek sıra numaraları) puanlarını toplar, en uygun ürünleri önce verir. */
export function rankQuizResults(quiz: Quiz, answers: number[], limit = 3): string[] {
  const totals = new Map<string, number>()
  quiz.questions.forEach((question, i) => {
    const points = question.options[answers[i] ?? -1]?.points ?? {}
    for (const [handle, value] of Object.entries(points)) totals.set(handle, (totals.get(handle) ?? 0) + value)
  })
  // sort kararlıdır: eşit puanda önce karşılaşılan ürün önde kalır
  return [...totals].sort((a, b) => b[1] - a[1]).slice(0, limit).map(([handle]) => handle)
}

const YEAR = '2027-year-task-planner'
const WEEKLY = '2027-weekly-task-planner'
const DAILY = '2027-daily-planner'
const MONTHLY = '2027-monthly-planner'
const BINDER = '2027-compact-binder-planner'
const COMPACT = '2027-compact-task-planner'

export const PLANNER_QUIZ: Quiz = {
  title: 'What kind of planner are you?',
  intro: 'Four short questions, then a format that fits the way you plan.',
  image: '/images/content/blog-planner-type.svg',
  questions: [
    {
      title: 'What does a normal day look like?',
      options: [
        { label: 'Back-to-back appointments', points: { [DAILY]: 3, [WEEKLY]: 1 } },
        { label: 'A long list of tasks', points: { [YEAR]: 3, [COMPACT]: 2, [WEEKLY]: 1 } },
        { label: 'A few big things at a time', points: { [MONTHLY]: 3, [BINDER]: 1 } },
        { label: 'Different every day', points: { [BINDER]: 2, [WEEKLY]: 2 } },
      ],
    },
    {
      title: 'How far ahead do you like to look?',
      options: [
        { label: 'Just today', points: { [DAILY]: 3 } },
        { label: 'The whole week', points: { [WEEKLY]: 3, [YEAR]: 2, [COMPACT]: 2 } },
        { label: 'The month and beyond', points: { [MONTHLY]: 3, [BINDER]: 1 } },
      ],
    },
    {
      title: 'Where will your planner live?',
      options: [
        { label: 'Open on my desk', points: { [WEEKLY]: 3, [YEAR]: 1, [MONTHLY]: 1 } },
        { label: 'In my bag', points: { [COMPACT]: 3, [DAILY]: 2 } },
        { label: 'It moves between both', points: { [YEAR]: 2, [BINDER]: 2 } },
      ],
    },
    {
      title: 'What matters most to you?',
      options: [
        { label: 'Checking things off', points: { [YEAR]: 2, [COMPACT]: 2, [WEEKLY]: 1 } },
        { label: 'Room to write', points: { [DAILY]: 3, [MONTHLY]: 1 } },
        { label: 'Changing pages around', points: { [BINDER]: 4 } },
        { label: 'Seeing the big picture', points: { [MONTHLY]: 3, [WEEKLY]: 1 } },
      ],
    },
  ],
}

const NOTEBOOK = 'the-notebook'
const WORKBOOK = 'the-workbook'
const JOURNAL = 'hardcover-journal'
const SUBJECT = 'subject-notebook'
const KEEPER = 'note-taker-keeper'
const POCKET = 'pocket-note-pad'
const LEGAL = 'legal-pad'

export const NOTEBOOK_QUIZ: Quiz = {
  title: 'Which notebook is yours?',
  intro: 'Lists, sketches, or long notes? Three questions to find a good match.',
  image: '/images/home/collection-notebooks.svg',
  questions: [
    {
      title: 'What will you use it for most?',
      options: [
        { label: 'Meeting or class notes', points: { [KEEPER]: 3, [SUBJECT]: 3, [NOTEBOOK]: 2 } },
        { label: 'Journaling', points: { [JOURNAL]: 4, [WORKBOOK]: 1 } },
        { label: 'Quick lists', points: { [POCKET]: 3, [LEGAL]: 2, [WORKBOOK]: 1 } },
        { label: 'Ideas and sketches', points: { [WORKBOOK]: 3, [NOTEBOOK]: 2 } },
      ],
    },
    {
      title: 'What size feels right?',
      options: [
        { label: 'Fits in a pocket', points: { [POCKET]: 4 } },
        { label: 'Easy to carry', points: { [WORKBOOK]: 3, [JOURNAL]: 2 } },
        { label: 'Plenty of space', points: { [NOTEBOOK]: 3, [SUBJECT]: 2, [KEEPER]: 2, [LEGAL]: 2 } },
      ],
    },
    {
      title: 'What happens to your notes afterward?',
      options: [
        { label: 'I keep them for years', points: { [JOURNAL]: 3, [NOTEBOOK]: 1 } },
        { label: 'I sort them by subject', points: { [SUBJECT]: 4, [KEEPER]: 2 } },
        { label: 'I tear them out', points: { [LEGAL]: 3, [POCKET]: 1 } },
      ],
    },
  ],
}
