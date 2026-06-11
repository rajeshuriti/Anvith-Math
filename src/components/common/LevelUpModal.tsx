import type { LevelUpInfo } from '../../hooks/useGameState'
import Confetti from './Confetti'

export default function LevelUpModal({ info, onClose }: { info: LevelUpInfo; onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-sm">
      <Confetti />
      <div className="relative w-full max-w-sm animate-level-up rounded-3xl bg-white p-8 text-center shadow-2xl dark:bg-slate-800">
        <div className="text-6xl">{info.icon}</div>
        <h2 className="mt-4 font-display text-2xl font-extrabold text-violet-600 dark:text-violet-300">Level Up!</h2>
        <p className="mt-2 text-lg font-bold text-slate-700 dark:text-slate-200">You're now a</p>
        <p className="font-display text-3xl font-extrabold text-fuchsia-500">{info.name}</p>
        <button className="btn-primary mt-6" onClick={onClose}>
          Awesome! 🎉
        </button>
      </div>
    </div>
  )
}
