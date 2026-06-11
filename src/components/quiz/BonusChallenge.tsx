import type { SubQuestion } from '../../types'
import SubQuestionCard from './SubQuestionCard'

interface BonusChallengeProps {
  sub: SubQuestion
  onResolved: (correct: boolean) => void
}

export default function BonusChallenge({ sub, onResolved }: BonusChallengeProps) {
  return (
    <div className="card mt-4 animate-pop-in border-2 border-fuchsia-200 bg-fuchsia-50 p-5 dark:border-fuchsia-800 dark:bg-fuchsia-950/30">
      <p className="font-display text-lg font-extrabold text-fuchsia-600 dark:text-fuchsia-300">⭐ Bonus Challenge</p>
      <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Get it right for +5 bonus XP!</p>
      <div className="mt-3">
        <SubQuestionCard
          sub={sub}
          label="⭐ Bonus Question"
          resultLabel={{ correct: '🎉 +5 XP! Great job!', incorrect: 'The correct answer was {answer}.' }}
          onResolved={onResolved}
        />
      </div>
    </div>
  )
}
