import { useState } from 'react'
import type { MiniLesson } from '../../types'
import VisualRenderer from '../visuals/VisualRenderer'
import SubQuestionCard from './SubQuestionCard'

interface MiniLessonModalProps {
  lesson: MiniLesson
  onComplete: () => void
}

export default function MiniLessonModal({ lesson, onComplete }: MiniLessonModalProps) {
  const [practiceDone, setPracticeDone] = useState(false)
  const [challengeDone, setChallengeDone] = useState(false)

  const allDone = practiceDone && challengeDone

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-3 sm:p-6">
      <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-white p-5 shadow-2xl animate-pop-in dark:bg-slate-800 sm:p-8">
        <span className="pill bg-violet-100 text-violet-700 dark:bg-violet-900/40 dark:text-violet-300">
          📚 Mini Lesson · {lesson.topic}
        </span>
        <h2 className="mt-2 font-display text-2xl font-extrabold text-slate-800 dark:text-slate-100">{lesson.title}</h2>
        <p className="mt-3 whitespace-pre-line text-sm text-slate-600 dark:text-slate-300">{lesson.concept}</p>

        <VisualRenderer spec={lesson.visual} />

        <div className="mt-2 rounded-2xl bg-sky-50 p-3 dark:bg-sky-950/40">
          <p className="text-xs font-bold uppercase tracking-wide text-sky-500 dark:text-sky-300">🌍 Real-Life Connection</p>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{lesson.example}</p>
        </div>

        <div className="mt-5 space-y-4">
          <SubQuestionCard
            sub={lesson.practice}
            label="✏️ Easy Practice"
            resultLabel={{ correct: '🎉 Correct!', incorrect: "Not quite - the answer is {answer}." }}
            onResolved={() => setPracticeDone(true)}
          />
          <SubQuestionCard
            sub={lesson.challenge}
            label="🚀 Challenge Question"
            resultLabel={{ correct: '🎉 Awesome work!', incorrect: "Close - the answer is {answer}." }}
            onResolved={() => setChallengeDone(true)}
          />
        </div>

        <button
          type="button"
          className="btn-primary mt-6 w-full"
          disabled={!allDone}
          onClick={onComplete}
        >
          {allDone ? 'Got it - Continue! ➡️' : 'Answer both questions to continue'}
        </button>
      </div>
    </div>
  )
}
