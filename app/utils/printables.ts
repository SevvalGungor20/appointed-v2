export interface Printable {
  title: string
  /** wide: iki sütunu birden kaplar, lines: yazmak için çizgi sayısı */
  sections: { title: string; lines: number; wide?: boolean }[]
}

const days = (lines: number) =>
  ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'].map((title) => ({ title, lines }))

/** Adres -> yazdırılabilir sayfa: /printables/weekly-planning */
export const PRINTABLES: Record<string, Printable> = {
  'weekly-planning': {
    title: 'Weekly Planning',
    sections: [{ title: 'Top priorities', lines: 3, wide: true }, ...days(5), { title: 'Next week', lines: 5 }],
  },
  'daily-planning': {
    title: 'Daily Planning',
    sections: [
      { title: 'Top three', lines: 3, wide: true },
      { title: 'Schedule', lines: 14 },
      { title: 'To do', lines: 14 },
      { title: 'Notes', lines: 5, wide: true },
    ],
  },
  'meal-planning': {
    title: 'Meal Planning',
    sections: [...days(3), { title: 'Use up first', lines: 3 }, { title: 'Grocery list', lines: 9, wide: true }],
  },
  'project-planning': {
    title: 'Project Planning',
    sections: [
      { title: 'Goal', lines: 2, wide: true },
      { title: 'Steps', lines: 12 },
      { title: 'Deadlines', lines: 12 },
      { title: 'People', lines: 4 },
      { title: 'Budget', lines: 4 },
      { title: 'Notes', lines: 4, wide: true },
    ],
  },
}
