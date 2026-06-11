import { getLevelProgress } from '../../utils/gamification'

export default function XPBar({ xp }: { xp: number }) {
  const { level, progress, toNext } = getLevelProgress(xp)
  return (
    <div className="flex items-center gap-2 sm:gap-3">
      <div className="text-2xl sm:text-3xl">{level.icon}</div>
      <div className="min-w-0 flex-1">
        <div className="flex items-center justify-between gap-2 text-xs font-bold text-slate-600 dark:text-slate-300 sm:text-sm">
          <span className="truncate">{level.name}</span>
          <span className="shrink-0">{xp} XP</span>
        </div>
        <div className="mt-0.5 h-2.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700">
          <div
            className="h-full rounded-full bg-gradient-to-r from-amber-400 to-amber-500 transition-all duration-500"
            style={{ width: `${progress * 100}%` }}
          />
        </div>
        {toNext !== null && <p className="mt-0.5 text-[10px] text-slate-400 dark:text-slate-500">{toNext} XP to next level</p>}
      </div>
    </div>
  )
}
