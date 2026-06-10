// ===================================================================
// Core domain types for the Math Adventure Challenge app
// ===================================================================

export type Topic =
  | 'Number Patterns'
  | 'Word Problems'
  | 'Factors & Multiples'
  | 'Fractions'
  | 'Place Value'
  | 'Geometry'
  | 'Logic'
  | 'Ratios'
  | 'Measurement & Time'
  | 'Algebra'

export type Difficulty = 'Easy' | 'Medium' | 'Hard'

export type OptionLabel = 'A' | 'B' | 'C' | 'D'

export interface Option {
  label: OptionLabel
  text: string
}

// A small standalone question used for bonus challenges, practice
// boosters and mini-lesson practice/challenge problems.
export interface SubQuestion {
  question: string
  visual?: string
  options: Option[]
  answer: OptionLabel
  explanation: string
}

export interface Question {
  id: number
  topic: Topic
  difficulty: Difficulty
  objective: string
  question: string
  visual?: string
  options: Option[]
  answer: OptionLabel
  explanation: string
  analogy: string
  trick: string
  hints: [string, string]
  wrongExplanations: Partial<Record<OptionLabel, string>>
  challenge: SubQuestion
}

export interface MiniLesson {
  topic: Topic
  title: string
  concept: string
  visual: string
  example: string
  practice: SubQuestion
  challenge: SubQuestion
}

export interface Achievement {
  id: string
  icon: string
  name: string
  description: string
}

export interface TopicStat {
  correct: number
  incorrect: number
}

export interface AnswerRecord {
  questionId: number
  topic: Topic
  difficulty: Difficulty
  selected: OptionLabel | null
  correct: boolean
  attempts: number
  hintsUsed: number
  challengeAttempted: boolean
  challengeCorrect: boolean
  practiceCompleted: boolean
}

export type ViewName = 'landing' | 'quiz' | 'parent' | 'final'

export interface GameState {
  view: ViewName
  currentIndex: number
  xp: number
  answers: AnswerRecord[]
  topicStats: Record<Topic, TopicStat>
  streak: number
  maxStreak: number
  unlockedAchievements: string[]
  startedAt: number | null
  finishedAt: number | null
  darkMode: boolean
  weakTopicsLessonShown: Topic[]
  fastAnswerCount: number
}

export const TOPICS: Topic[] = [
  'Number Patterns',
  'Word Problems',
  'Factors & Multiples',
  'Fractions',
  'Place Value',
  'Geometry',
  'Logic',
  'Ratios',
  'Measurement & Time',
  'Algebra',
]

export function emptyTopicStats(): Record<Topic, TopicStat> {
  const stats = {} as Record<Topic, TopicStat>
  for (const t of TOPICS) {
    stats[t] = { correct: 0, incorrect: 0 }
  }
  return stats
}

export const TOTAL_QUESTIONS = 40
