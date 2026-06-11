import type { Difficulty, OptionLabel, Question } from '../../types'
import VisualRenderer from '../visuals/VisualRenderer'
import type { QuestionStatus } from './types'

const DIFFICULTY_STYLES: Record<Difficulty, string> = {
  Easy: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300',
  Medium: 'bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300',
  Hard: 'bg-rose-100 text-rose-700 dark:bg-rose-900/40 dark:text-rose-300',
}

interface QuestionCardProps {
  question: Question
  selected: OptionLabel | null
  status: QuestionStatus
  onSelect: (option: OptionLabel) => void
}

export default function QuestionCard({ question, selected, status, onSelect }: QuestionCardProps) {
  const resolved = status === 'correct' || status === 'revealed'

  return (
    <div className={`card animate-pop-in p-5 sm:p-8 ${status === 'wrong' ? 'animate-shake' : ''}`}>
      <div className="mb-3 flex flex-wrap items-center gap-2">
        <span className="pill bg-violet-100 text-violet-700 dark:bg-violet-900/40 dark:text-violet-300">📘 {question.topic}</span>
        <span className={`pill ${DIFFICULTY_STYLES[question.difficulty]}`}>{question.difficulty}</span>
      </div>

      <p className="mb-4 text-xs font-bold text-slate-400 dark:text-slate-500">
        🎯 Learning Objective:{' '}
        <span className="font-semibold text-slate-500 dark:text-slate-400">{question.objective}</span>
      </p>

      <h2 className="whitespace-pre-line font-display text-xl font-extrabold leading-snug text-slate-800 dark:text-slate-100 sm:text-2xl">
        {question.question}
      </h2>

      <VisualRenderer spec={question.visual} />

      <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
        {question.options.map((option) => {
          const isSelected = selected === option.label
          const isCorrectOption = option.label === question.answer
          let cls = 'btn-option'
          if (resolved) {
            if (isCorrectOption) cls += ' btn-option-correct'
            else if (isSelected) cls += ' btn-option-incorrect'
          } else if (isSelected) {
            cls += ' btn-option-selected'
          }
          return (
            <button
              key={option.label}
              type="button"
              className={cls}
              disabled={resolved}
              onClick={() => onSelect(option.label)}
              aria-pressed={isSelected}
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 border-current text-sm font-extrabold">
                {option.label}
              </span>
              <span className="flex-1">{option.text}</span>
              {resolved && isCorrectOption && (
                <span className="text-xl" aria-hidden>
                  ✅
                </span>
              )}
              {resolved && isSelected && !isCorrectOption && (
                <span className="text-xl" aria-hidden>
                  ❌
                </span>
              )}
            </button>
          )
        })}
      </div>
    </div>
  )
}
