import type { GameState, Topic } from '../types'
import { TOPICS, TOTAL_QUESTIONS } from '../types'
import { rankTopics, strongestTopics, topicAccuracy, weakestTopics } from '../utils/gamification'

const TOPIC_ICONS: Record<Topic, string> = {
  'Number Patterns': '🔢',
  'Word Problems': '📝',
  'Factors & Multiples': '✖️',
  Fractions: '🍕',
  'Place Value': '🔟',
  Geometry: '📐',
  Logic: '🧠',
  Ratios: '⚖️',
  'Measurement & Time': '⏰',
  Algebra: '🧮',
}

function formatDuration(ms: number): string {
  const totalSeconds = Math.max(0, Math.floor(ms / 1000))
  const minutes = Math.floor(totalSeconds / 60)
  const seconds = totalSeconds % 60
  if (minutes === 0) return `${seconds}s`
  return `${minutes}m ${seconds}s`
}

interface StatTileProps {
  icon: string
  label: string
  value: string
  accent: string
}

function StatTile({ icon, label, value, accent }: StatTileProps) {
  return (
    <div className="card flex flex-col items-center gap-1 p-4 text-center">
      <div className={`flex h-11 w-11 items-center justify-center rounded-full text-xl ${accent}`}>{icon}</div>
      <p className="font-display text-2xl font-extrabold text-slate-800 dark:text-slate-100">{value}</p>
      <p className="text-xs font-bold text-slate-500 dark:text-slate-400">{label}</p>
    </div>
  )
}

interface ParentDashboardProps {
  state: GameState
  onBack: () => void
}

export default function ParentDashboard({ state, onBack }: ParentDashboardProps) {
  const totalAnswered = state.answers.length
  const correct = state.answers.filter((a) => a.correct).length
  const incorrect = totalAnswered - correct
  const accuracy = totalAnswered > 0 ? Math.round((correct / totalAnswered) * 100) : 0

  const elapsedMs = state.startedAt ? (state.finishedAt ?? Date.now()) - state.startedAt : 0
  const timeSpent = formatDuration(elapsedMs)

  const strongest = strongestTopics(state.topicStats, 3)
  const weakest = weakestTopics(state.topicStats, 3)
  const recommended = rankTopics(state.topicStats)
    .filter((t) => t.accuracy < 1)
    .sort((a, b) => a.accuracy - b.accuracy)
    .slice(0, 3)

  return (
    <div className="mx-auto max-w-3xl px-4 py-6">
      <div className="mb-4 flex items-center justify-between gap-2">
        <h1 className="font-display text-2xl font-extrabold text-slate-800 dark:text-slate-100 sm:text-3xl">
          👨‍👩‍👧 Parent Dashboard
        </h1>
        <button type="button" className="btn-secondary" onClick={onBack}>
          ← Back to Quiz
        </button>
      </div>

      <p className="mb-4 text-sm text-slate-500 dark:text-slate-400">
        A snapshot of how your child is doing so far ({totalAnswered} of {TOTAL_QUESTIONS} questions answered).
      </p>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        <StatTile icon="📋" label="Total Questions" value={`${totalAnswered}/${TOTAL_QUESTIONS}`} accent="bg-violet-100 dark:bg-violet-900/40" />
        <StatTile icon="✅" label="Correct" value={`${correct}`} accent="bg-emerald-100 dark:bg-emerald-900/40" />
        <StatTile icon="❌" label="Incorrect" value={`${incorrect}`} accent="bg-rose-100 dark:bg-rose-900/40" />
        <StatTile icon="🎯" label="Accuracy" value={`${accuracy}%`} accent="bg-sky-100 dark:bg-sky-900/40" />
        <StatTile icon="⏱️" label="Time Spent" value={timeSpent} accent="bg-amber-100 dark:bg-amber-900/40" />
        <StatTile icon="⭐" label="XP Earned" value={`${state.xp}`} accent="bg-fuchsia-100 dark:bg-fuchsia-900/40" />
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="card p-4">
          <p className="font-display font-bold text-emerald-600 dark:text-emerald-300">💪 Strongest Topics</p>
          {strongest.length === 0 ? (
            <p className="mt-2 text-sm text-slate-400 dark:text-slate-500">Not enough data yet - keep going!</p>
          ) : (
            <ul className="mt-2 space-y-2">
              {strongest.map((t) => (
                <li key={t.topic} className="flex items-center justify-between text-sm">
                  <span className="font-bold text-slate-700 dark:text-slate-200">
                    {TOPIC_ICONS[t.topic as Topic] ?? '📘'} {t.topic}
                  </span>
                  <span className="pill bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300">
                    {Math.round(t.accuracy * 100)}%
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="card p-4">
          <p className="font-display font-bold text-rose-500 dark:text-rose-300">🌱 Needs Practice</p>
          {weakest.length === 0 ? (
            <p className="mt-2 text-sm text-slate-400 dark:text-slate-500">Not enough data yet - keep going!</p>
          ) : (
            <ul className="mt-2 space-y-2">
              {weakest.map((t) => (
                <li key={t.topic} className="flex items-center justify-between text-sm">
                  <span className="font-bold text-slate-700 dark:text-slate-200">
                    {TOPIC_ICONS[t.topic as Topic] ?? '📘'} {t.topic}
                  </span>
                  <span className="pill bg-rose-100 text-rose-700 dark:bg-rose-900/40 dark:text-rose-300">
                    {Math.round(t.accuracy * 100)}%
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <div className="card mt-4 p-4">
        <p className="font-display font-bold text-violet-600 dark:text-violet-300">📚 Recommended Practice Areas</p>
        {recommended.length === 0 ? (
          <p className="mt-2 text-sm text-slate-400 dark:text-slate-500">
            {totalAnswered === 0 ? 'Start the quiz to get personalized recommendations!' : '🎉 Great job! No weak spots so far.'}
          </p>
        ) : (
          <ul className="mt-2 space-y-1 text-sm text-slate-600 dark:text-slate-300">
            {recommended.map((t) => (
              <li key={t.topic}>
                {TOPIC_ICONS[t.topic as Topic] ?? '📘'} <span className="font-bold">{t.topic}</span> - review the mini lesson and try a
                few extra practice questions.
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="card mt-4 p-4">
        <p className="font-display font-bold text-slate-700 dark:text-slate-200">📈 Learning Progress by Topic</p>
        <div className="mt-3 space-y-3">
          {TOPICS.map((topic) => {
            const stat = state.topicStats[topic]
            const total = stat.correct + stat.incorrect
            const pct = total > 0 ? Math.round(topicAccuracy(stat) * 100) : 0
            return (
              <div key={topic}>
                <div className="mb-1 flex items-center justify-between text-xs font-bold text-slate-500 dark:text-slate-400">
                  <span>
                    {TOPIC_ICONS[topic]} {topic}
                  </span>
                  <span>{total > 0 ? `${pct}% (${stat.correct}/${total})` : 'Not started'}</span>
                </div>
                <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${
                      total === 0
                        ? 'bg-slate-300 dark:bg-slate-600'
                        : pct >= 80
                          ? 'bg-emerald-500'
                          : pct >= 50
                            ? 'bg-amber-400'
                            : 'bg-rose-400'
                    }`}
                    style={{ width: `${total > 0 ? pct : 0}%` }}
                  />
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
