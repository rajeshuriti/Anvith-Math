import type { AnswerRecord, Difficulty, GameState, Question, TopicStat } from '../types'
import { TOTAL_QUESTIONS } from '../types'

// ===================================================================
// XP & Levels
// ===================================================================

export const XP_CORRECT = 10
export const XP_CORRECT_HARD = 15
export const XP_BONUS_CHALLENGE = 5

export function xpForCorrectAnswer(difficulty: Difficulty): number {
  return difficulty === 'Hard' ? XP_CORRECT_HARD : XP_CORRECT
}

export interface LevelInfo {
  name: string
  icon: string
  min: number
  max: number | null
  index: number
}

export const LEVELS: LevelInfo[] = [
  { name: 'Math Explorer', icon: '🧭', min: 0, max: 50, index: 0 },
  { name: 'Number Detective', icon: '🔍', min: 51, max: 100, index: 1 },
  { name: 'Pattern Master', icon: '🧩', min: 101, max: 150, index: 2 },
  { name: 'Math Champion', icon: '🏅', min: 151, max: 250, index: 3 },
  { name: 'Math Wizard', icon: '🧙', min: 251, max: null, index: 4 },
]

export function getLevel(xp: number): LevelInfo {
  for (const level of LEVELS) {
    if (xp >= level.min && (level.max === null || xp <= level.max)) return level
  }
  return LEVELS[LEVELS.length - 1]
}

export function getLevelProgress(xp: number): { level: LevelInfo; progress: number; toNext: number | null } {
  const level = getLevel(xp)
  if (level.max === null) return { level, progress: 1, toNext: null }
  const span = level.max - level.min + 1
  const progress = Math.min(1, Math.max(0, (xp - level.min) / span))
  return { level, progress, toNext: level.max + 1 - xp }
}

// ===================================================================
// Achievements
// ===================================================================

export const STREAK_FOR_BADGE = 5
export const FAST_THINKER_THRESHOLD = 3
export const FAST_ANSWER_SECONDS = 12

export function evaluateAchievements(state: GameState, questions: Question[]): string[] {
  const unlocked = new Set(state.unlockedAchievements)

  if (state.maxStreak >= STREAK_FOR_BADGE) unlocked.add('streak5')

  if (state.answers.length === TOTAL_QUESTIONS) {
    const allFirstTryCorrect = state.answers.every((a) => a.correct && a.attempts === 1)
    if (allFirstTryCorrect) unlocked.add('perfect')
  }

  const byTopic = (topic: string) => state.answers.filter((a) => a.topic === topic)
  const allCorrect = (records: AnswerRecord[]) => records.length > 0 && records.every((a) => a.correct)

  const fractionQuestions = questions.filter((q) => q.topic === 'Fractions')
  const fractionAnswers = byTopic('Fractions')
  if (fractionAnswers.length === fractionQuestions.length && allCorrect(fractionAnswers)) {
    unlocked.add('fractionMaster')
  }

  const geometryQuestions = questions.filter((q) => q.topic === 'Geometry')
  const geometryAnswers = byTopic('Geometry')
  if (geometryAnswers.length === geometryQuestions.length && allCorrect(geometryAnswers)) {
    unlocked.add('geometryGenius')
  }

  if (state.fastAnswerCount >= FAST_THINKER_THRESHOLD) unlocked.add('fastThinker')

  if (getLevel(state.xp).name === 'Math Wizard') unlocked.add('mathWizard')

  return Array.from(unlocked)
}

// ===================================================================
// Topic stats helpers
// ===================================================================

export function topicAccuracy(stat: TopicStat): number {
  const total = stat.correct + stat.incorrect
  if (total === 0) return 0
  return stat.correct / total
}

export function rankTopics(stats: Record<string, TopicStat>): { topic: string; accuracy: number; total: number }[] {
  return Object.entries(stats)
    .map(([topic, stat]) => ({ topic, accuracy: topicAccuracy(stat), total: stat.correct + stat.incorrect }))
    .filter((t) => t.total > 0)
}

export function strongestTopics(stats: Record<string, TopicStat>, count = 3) {
  return rankTopics(stats)
    .sort((a, b) => b.accuracy - a.accuracy || b.total - a.total)
    .slice(0, count)
}

export function weakestTopics(stats: Record<string, TopicStat>, count = 3) {
  return rankTopics(stats)
    .sort((a, b) => a.accuracy - b.accuracy || b.total - a.total)
    .slice(0, count)
}
