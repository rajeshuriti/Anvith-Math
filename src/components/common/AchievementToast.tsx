import { useEffect } from 'react'
import { getAchievement } from '../../data/achievements'

export default function AchievementToast({ achievementId, onDismiss }: { achievementId: string; onDismiss: () => void }) {
  const achievement = getAchievement(achievementId)

  useEffect(() => {
    const timer = window.setTimeout(onDismiss, 4500)
    return () => window.clearTimeout(timer)
  }, [achievementId, onDismiss])

  if (!achievement) return null

  return (
    <div className="fixed bottom-4 left-1/2 z-[60] w-[92vw] max-w-sm -translate-x-1/2 animate-pop-in sm:bottom-6 sm:left-auto sm:right-6 sm:translate-x-0">
      <div className="flex items-center gap-3 rounded-3xl border-2 border-amber-300 bg-amber-50 p-4 shadow-xl dark:border-amber-500 dark:bg-amber-950/70">
        <div className="text-3xl">{achievement.icon}</div>
        <div className="min-w-0 flex-1">
          <p className="text-xs font-bold uppercase tracking-wide text-amber-600 dark:text-amber-300">Achievement Unlocked!</p>
          <p className="font-display font-extrabold text-slate-800 dark:text-slate-100">{achievement.name}</p>
          <p className="text-xs text-slate-500 dark:text-slate-400">{achievement.description}</p>
        </div>
        <button onClick={onDismiss} className="shrink-0 text-slate-400 transition hover:text-slate-600 dark:hover:text-slate-200" aria-label="Dismiss">
          ✕
        </button>
      </div>
    </div>
  )
}
