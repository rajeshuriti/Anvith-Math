import { useEffect, useReducer, useRef, useState } from 'react'
import type { AnswerRecord, OptionLabel, Question, Topic, TopicStat } from '../../types'
import { FAST_ANSWER_SECONDS, XP_BONUS_CHALLENGE, xpForCorrectAnswer } from '../../utils/gamification'
import { getMiniLesson } from '../../data/miniLessons'
import ProgressBar from '../common/ProgressBar'
import XPBar from '../common/XPBar'
import QuestionCard from './QuestionCard'
import FeedbackPanel from './FeedbackPanel'
import BonusChallenge from './BonusChallenge'
import MiniLessonModal from './MiniLessonModal'
import type { QuestionStatus } from './types'

interface QuizQuestionState {
  selected: OptionLabel | null
  status: QuestionStatus
  attempts: number
  hintsUsed: number
}

const INITIAL_QUESTION_STATE: QuizQuestionState = {
  selected: null,
  status: 'answering',
  attempts: 0,
  hintsUsed: 0,
}

type Action =
  | { type: 'select'; option: OptionLabel }
  | { type: 'submit'; isCorrect: boolean }
  | { type: 'retry' }
  | { type: 'reset' }

function reducer(state: QuizQuestionState, action: Action): QuizQuestionState {
  switch (action.type) {
    case 'select':
      if (state.status !== 'answering') return state
      return { ...state, selected: action.option }
    case 'submit': {
      if (state.selected === null || state.status !== 'answering') return state
      const attempts = state.attempts + 1
      if (action.isCorrect) {
        return { ...state, status: 'correct', attempts }
      }
      if (attempts >= 3) {
        return { ...state, status: 'revealed', attempts, hintsUsed: 2 }
      }
      return { ...state, status: 'wrong', attempts, hintsUsed: attempts }
    }
    case 'retry':
      if (state.status !== 'wrong') return state
      return { ...state, status: 'answering', selected: null }
    case 'reset':
      return INITIAL_QUESTION_STATE
    default:
      return state
  }
}

interface QuizScreenProps {
  question: Question
  questionNumber: number
  totalQuestions: number
  xp: number
  topicStats: Record<Topic, TopicStat>
  weakTopicsLessonShown: Topic[]
  onAnswered: (record: AnswerRecord, xpDelta: number, isFast: boolean) => void
  onBonusResult: (correct: boolean) => void
  onAddBonusXp: (amount: number) => void
  onMarkTopicLessonShown: (topic: Topic) => void
  onMarkPracticeCompleted: (questionId: number) => void
  onNext: () => void
}

export default function QuizScreen({
  question,
  questionNumber,
  totalQuestions,
  xp,
  topicStats,
  weakTopicsLessonShown,
  onAnswered,
  onBonusResult,
  onAddBonusXp,
  onMarkTopicLessonShown,
  onMarkPracticeCompleted,
  onNext,
}: QuizScreenProps) {
  const [qState, dispatch] = useReducer(reducer, INITIAL_QUESTION_STATE)
  const [showBonus, setShowBonus] = useState(false)
  const [showMiniLesson, setShowMiniLesson] = useState(false)
  const [miniLessonDone, setMiniLessonDone] = useState(false)

  const startTimeRef = useRef(Date.now())
  const recordedRef = useRef(false)
  const miniLessonTriggeredRef = useRef(false)

  // Reset all per-question local state whenever a new question is shown.
  useEffect(() => {
    dispatch({ type: 'reset' })
    setShowBonus(false)
    setShowMiniLesson(false)
    setMiniLessonDone(false)
    startTimeRef.current = Date.now()
    recordedRef.current = false
    miniLessonTriggeredRef.current = false
  }, [question.id])

  // Record the answer exactly once when the question becomes resolved.
  useEffect(() => {
    if (recordedRef.current) return
    if (qState.status !== 'correct' && qState.status !== 'revealed') return

    recordedRef.current = true
    const correct = qState.status === 'correct'
    const elapsedSeconds = (Date.now() - startTimeRef.current) / 1000
    const isFast = correct && qState.attempts === 1 && elapsedSeconds <= FAST_ANSWER_SECONDS
    const xpDelta = correct ? xpForCorrectAnswer(question.difficulty) : 0

    onAnswered(
      {
        questionId: question.id,
        topic: question.topic,
        difficulty: question.difficulty,
        selected: qState.selected,
        correct,
        attempts: qState.attempts,
        hintsUsed: qState.hintsUsed,
        challengeAttempted: false,
        challengeCorrect: false,
        practiceCompleted: false,
      },
      xpDelta,
      isFast,
    )
  }, [qState.status, qState.attempts, qState.hintsUsed, qState.selected, question, onAnswered])

  // Trigger the adaptive mini-lesson:
  //  - always after a question's answer is revealed (3 wrong attempts)
  //  - or once per topic if the player has now gotten 2+ wrong in that topic
  useEffect(() => {
    if (miniLessonTriggeredRef.current) return

    if (qState.status === 'revealed') {
      miniLessonTriggeredRef.current = true
      setShowMiniLesson(true)
      onMarkTopicLessonShown(question.topic)
    } else if (qState.status === 'correct') {
      const stat = topicStats[question.topic]
      if (stat && stat.incorrect >= 2 && !weakTopicsLessonShown.includes(question.topic)) {
        miniLessonTriggeredRef.current = true
        setShowMiniLesson(true)
        onMarkTopicLessonShown(question.topic)
      }
    }
  }, [qState.status, topicStats, weakTopicsLessonShown, question.topic, onMarkTopicLessonShown])

  const resolved = qState.status === 'correct' || qState.status === 'revealed'
  const canGoNext = resolved && (!showMiniLesson || miniLessonDone)
  const isLastQuestion = questionNumber === totalQuestions

  return (
    <div className="mx-auto max-w-3xl px-4 py-6">
      <div className="mb-4 space-y-3">
        <ProgressBar current={questionNumber} total={totalQuestions} />
        <XPBar xp={xp} />
      </div>

      <QuestionCard
        question={question}
        selected={qState.selected}
        status={qState.status}
        onSelect={(option) => dispatch({ type: 'select', option })}
      />

      {qState.status === 'answering' && (
        <button
          type="button"
          className="btn-primary mt-4 w-full sm:w-auto"
          disabled={qState.selected === null}
          onClick={() => dispatch({ type: 'submit', isCorrect: qState.selected === question.answer })}
        >
          Submit Answer
        </button>
      )}

      {qState.status !== 'answering' && (
        <FeedbackPanel
          question={question}
          status={qState.status}
          selected={qState.selected}
          hintsUsed={qState.hintsUsed}
          onRetry={() => dispatch({ type: 'retry' })}
        />
      )}

      {qState.status === 'correct' && !showBonus && (
        <button type="button" className="btn-secondary mt-4" onClick={() => setShowBonus(true)}>
          ⭐ Try a Bonus Challenge
        </button>
      )}

      {showBonus && (
        <BonusChallenge
          sub={question.challenge}
          onResolved={(correct) => {
            onBonusResult(correct)
            if (correct) onAddBonusXp(XP_BONUS_CHALLENGE)
          }}
        />
      )}

      {resolved && (
        <div className="mt-6 flex justify-end">
          <button type="button" className="btn-primary" disabled={!canGoNext} onClick={onNext}>
            {isLastQuestion ? 'See Final Report 🏆' : 'Next Question →'}
          </button>
        </div>
      )}

      {showMiniLesson &&
        (() => {
          const lesson = getMiniLesson(question.topic)
          if (!lesson) return null
          return (
            <MiniLessonModal
              lesson={lesson}
              onComplete={() => {
                setMiniLessonDone(true)
                onMarkPracticeCompleted(question.id)
              }}
            />
          )
        })()}
    </div>
  )
}
