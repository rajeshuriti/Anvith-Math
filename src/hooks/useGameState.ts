import { useCallback, useEffect, useState } from 'react'
import type { AnswerRecord, GameState, Question, Topic, ViewName } from '../types'
import { emptyTopicStats } from '../types'
import { clearState, loadState, saveState } from '../utils/storage'
import { evaluateAchievements, getLevel } from '../utils/gamification'

function createInitialState(): GameState {
  const prefersDark =
    typeof window !== 'undefined' && typeof window.matchMedia === 'function'
      ? window.matchMedia('(prefers-color-scheme: dark)').matches
      : false

  return {
    view: 'landing',
    currentIndex: 0,
    xp: 0,
    answers: [],
    topicStats: emptyTopicStats(),
    streak: 0,
    maxStreak: 0,
    unlockedAchievements: [],
    startedAt: null,
    finishedAt: null,
    darkMode: prefersDark,
    weakTopicsLessonShown: [],
    fastAnswerCount: 0,
  }
}

export interface LevelUpInfo {
  name: string
  icon: string
}

export function useGameState(questions: Question[]) {
  const [state, setState] = useState<GameState>(() => loadState() ?? createInitialState())
  const [levelUp, setLevelUp] = useState<LevelUpInfo | null>(null)
  const [achievementQueue, setAchievementQueue] = useState<string[]>([])

  useEffect(() => {
    saveState(state)
  }, [state])

  useEffect(() => {
    document.documentElement.classList.toggle('dark', state.darkMode)
  }, [state.darkMode])

  const setView = useCallback((view: ViewName) => {
    setState((s) => ({ ...s, view }))
  }, [])

  const startQuiz = useCallback(() => {
    setState((s) => {
      // If a previous adventure already finished, start a brand new one from question 1.
      if (s.finishedAt !== null) {
        clearState()
        setLevelUp(null)
        setAchievementQueue([])
        return { ...createInitialState(), darkMode: s.darkMode, view: 'quiz', startedAt: Date.now() }
      }
      return { ...s, view: 'quiz', startedAt: s.startedAt ?? Date.now() }
    })
  }, [])

  const toggleDarkMode = useCallback(() => {
    setState((s) => ({ ...s, darkMode: !s.darkMode }))
  }, [])

  /** Records the outcome of a main question, awards XP, updates streaks and checks achievements/level-ups. */
  const recordAnswer = useCallback(
    (record: AnswerRecord, xpDelta: number, isFast: boolean) => {
      setState((s) => {
        const prevLevel = getLevel(s.xp)
        const xp = s.xp + xpDelta
        const newLevel = getLevel(xp)

        const topicStats = { ...s.topicStats, [record.topic]: { ...s.topicStats[record.topic] } }
        if (record.correct) topicStats[record.topic].correct += 1
        else topicStats[record.topic].incorrect += 1

        const streak = record.correct && record.attempts === 1 ? s.streak + 1 : 0
        const maxStreak = Math.max(s.maxStreak, streak)
        const fastAnswerCount = s.fastAnswerCount + (isFast ? 1 : 0)

        const next: GameState = {
          ...s,
          xp,
          answers: [...s.answers, record],
          topicStats,
          streak,
          maxStreak,
          fastAnswerCount,
        }
        next.unlockedAchievements = evaluateAchievements(next, questions)

        if (newLevel.index > prevLevel.index) setLevelUp({ name: newLevel.name, icon: newLevel.icon })

        const newlyUnlocked = next.unlockedAchievements.filter((id) => !s.unlockedAchievements.includes(id))
        if (newlyUnlocked.length > 0) setAchievementQueue((cur) => [...cur, ...newlyUnlocked])

        return next
      })
    },
    [questions],
  )

  /** Awards bonus-challenge XP and checks for a level-up. */
  const addBonusXp = useCallback((amount: number) => {
    setState((s) => {
      const prevLevel = getLevel(s.xp)
      const xp = s.xp + amount
      const newLevel = getLevel(xp)
      if (newLevel.index > prevLevel.index) setLevelUp({ name: newLevel.name, icon: newLevel.icon })
      return { ...s, xp }
    })
  }, [])

  const markChallengeResult = useCallback((questionId: number, correct: boolean) => {
    setState((s) => ({
      ...s,
      answers: s.answers.map((a) => (a.questionId === questionId ? { ...a, challengeAttempted: true, challengeCorrect: correct } : a)),
    }))
  }, [])

  const markPracticeCompleted = useCallback((questionId: number) => {
    setState((s) => ({
      ...s,
      answers: s.answers.map((a) => (a.questionId === questionId ? { ...a, practiceCompleted: true } : a)),
    }))
  }, [])

  const markTopicLessonShown = useCallback((topic: Topic) => {
    setState((s) => (s.weakTopicsLessonShown.includes(topic) ? s : { ...s, weakTopicsLessonShown: [...s.weakTopicsLessonShown, topic] }))
  }, [])

  const goToNextQuestion = useCallback(() => {
    setState((s) => {
      const currentIndex = s.currentIndex + 1
      if (currentIndex >= questions.length) {
        return { ...s, currentIndex, view: 'final', finishedAt: Date.now() }
      }
      return { ...s, currentIndex }
    })
  }, [questions.length])

  const resetProgress = useCallback(() => {
    clearState()
    setState(createInitialState())
    setLevelUp(null)
    setAchievementQueue([])
  }, [])

  const dismissLevelUp = useCallback(() => setLevelUp(null), [])
  const dismissAchievement = useCallback(() => setAchievementQueue((cur) => cur.slice(1)), [])

  return {
    state,
    levelUp,
    newAchievement: achievementQueue[0] ?? null,
    dismissLevelUp,
    dismissAchievement,
    setView,
    startQuiz,
    toggleDarkMode,
    recordAnswer,
    addBonusXp,
    markChallengeResult,
    markPracticeCompleted,
    markTopicLessonShown,
    goToNextQuestion,
    resetProgress,
  }
}
