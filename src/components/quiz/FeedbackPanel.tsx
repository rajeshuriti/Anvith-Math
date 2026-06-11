import type { OptionLabel, Question } from '../../types'
import type { QuestionStatus } from './types'

interface FeedbackPanelProps {
  question: Question
  status: QuestionStatus
  selected: OptionLabel | null
  hintsUsed: number
  onRetry: () => void
}

export default function FeedbackPanel({ question, status, selected, hintsUsed, onRetry }: FeedbackPanelProps) {
  if (status === 'wrong') {
    const hint = hintsUsed >= 2 ? question.hints[1] : question.hints[0]
    const wrongExplanation = selected ? question.wrongExplanations[selected] : undefined

    return (
      <div className="card mt-4 animate-pop-in border-2 border-rose-200 bg-rose-50 p-5 dark:border-rose-800 dark:bg-rose-950/30">
        <p className="font-display text-lg font-extrabold text-rose-600 dark:text-rose-300">❌ Not Quite</p>
        {wrongExplanation && <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{wrongExplanation}</p>}
        <div className="mt-3 rounded-2xl bg-white/70 p-3 dark:bg-slate-800/60">
          <p className="text-xs font-bold uppercase tracking-wide text-rose-400 dark:text-rose-300">
            💡 Hint {hintsUsed >= 2 ? '2' : '1'}
          </p>
          <p className="mt-1 text-sm font-bold text-slate-700 dark:text-slate-200">{hint}</p>
        </div>
        <button type="button" className="btn-primary mt-4" onClick={onRetry}>
          Try Again
        </button>
      </div>
    )
  }

  if (status === 'revealed') {
    const wrongExplanation = selected ? question.wrongExplanations[selected] : undefined

    return (
      <div className="card mt-4 animate-pop-in border-2 border-amber-200 bg-amber-50 p-5 dark:border-amber-800 dark:bg-amber-950/30">
        <p className="font-display text-lg font-extrabold text-amber-600 dark:text-amber-300">📖 Let's Learn Together</p>
        {wrongExplanation && <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{wrongExplanation}</p>}
        <div className="mt-3 rounded-2xl bg-white/70 p-3 dark:bg-slate-800/60">
          <p className="text-xs font-bold uppercase tracking-wide text-amber-500 dark:text-amber-300">
            ✅ Correct Answer: {question.answer}
          </p>
          <p className="mt-1 whitespace-pre-line text-sm text-slate-700 dark:text-slate-200">{question.explanation}</p>
        </div>
        <p className="mt-3 text-sm font-bold text-violet-500 dark:text-violet-300">
          📚 Let's review this topic together below before moving on!
        </p>
      </div>
    )
  }

  return (
    <div className="card mt-4 animate-pop-in border-2 border-emerald-200 bg-emerald-50 p-5 dark:border-emerald-800 dark:bg-emerald-950/30">
      <p className="font-display text-lg font-extrabold text-emerald-600 dark:text-emerald-300">🎉 Correct!</p>
      <p className="mt-2 whitespace-pre-line text-sm text-slate-700 dark:text-slate-200">{question.explanation}</p>
      <div className="mt-3 rounded-2xl bg-white/70 p-3 dark:bg-slate-800/60">
        <p className="text-xs font-bold uppercase tracking-wide text-sky-500 dark:text-sky-300">🌍 Real-World Connection</p>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{question.analogy}</p>
      </div>
      <div className="mt-3 rounded-2xl bg-violet-50 p-3 dark:bg-violet-950/40">
        <p className="text-xs font-bold uppercase tracking-wide text-violet-500 dark:text-violet-300">💡 Math Trick</p>
        <p className="mt-1 text-sm font-bold text-violet-700 dark:text-violet-200">{question.trick}</p>
      </div>
    </div>
  )
}
