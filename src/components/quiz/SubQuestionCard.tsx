import { useState } from 'react'
import type { OptionLabel, SubQuestion } from '../../types'
import VisualRenderer from '../visuals/VisualRenderer'

interface SubQuestionCardProps {
  sub: SubQuestion
  label: string
  resultLabel: { correct: string; incorrect: string }
  onResolved: (correct: boolean) => void
}

export default function SubQuestionCard({ sub, label, resultLabel, onResolved }: SubQuestionCardProps) {
  const [selected, setSelected] = useState<OptionLabel | null>(null)
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = () => {
    if (selected === null) return
    setSubmitted(true)
    onResolved(selected === sub.answer)
  }

  return (
    <div className="rounded-2xl border-2 border-slate-200 p-4 dark:border-slate-700">
      <p className="text-xs font-bold uppercase tracking-wide text-violet-500 dark:text-violet-300">{label}</p>
      <p className="mt-1 whitespace-pre-line font-bold text-slate-700 dark:text-slate-200">{sub.question}</p>

      <VisualRenderer spec={sub.visual} />

      <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
        {sub.options.map((option) => {
          const isSelected = selected === option.label
          const isCorrectOption = option.label === sub.answer
          let cls = 'btn-option text-sm sm:text-base'
          if (submitted) {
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
              disabled={submitted}
              onClick={() => setSelected(option.label)}
            >
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border-2 border-current text-xs font-extrabold">
                {option.label}
              </span>
              <span className="flex-1">{option.text}</span>
            </button>
          )
        })}
      </div>

      {!submitted ? (
        <button type="button" className="btn-secondary mt-3" disabled={selected === null} onClick={handleSubmit}>
          Check Answer
        </button>
      ) : (
        <div className="mt-3 rounded-xl bg-violet-50 p-3 text-sm dark:bg-violet-950/40">
          <p
            className={`font-display font-extrabold ${
              selected === sub.answer ? 'text-emerald-600 dark:text-emerald-300' : 'text-rose-500 dark:text-rose-300'
            }`}
          >
            {selected === sub.answer ? resultLabel.correct : resultLabel.incorrect.replace('{answer}', sub.answer)}
          </p>
          <p className="mt-1 text-slate-600 dark:text-slate-300">{sub.explanation}</p>
        </div>
      )}
    </div>
  )
}
