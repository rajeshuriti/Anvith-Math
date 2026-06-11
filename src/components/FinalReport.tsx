import jsPDF from 'jspdf'
import type { GameState, Topic } from '../types'
import { TOTAL_QUESTIONS } from '../types'
import { ACHIEVEMENTS } from '../data/achievements'
import { getLevel, strongestTopics, weakestTopics } from '../utils/gamification'
import Confetti from './common/Confetti'

const STUDY_TIPS: Record<Topic, string> = {
  'Number Patterns': 'Practice spotting the rule in number sequences - try writing the differences between each pair of numbers.',
  'Word Problems': 'Read story problems slowly and underline the numbers and the question being asked.',
  'Factors & Multiples': 'Practice times tables and listing factor pairs for numbers up to 50.',
  Fractions: 'Use pizza or chocolate bar drawings to compare, add and simplify fractions.',
  'Place Value': 'Practice writing numbers in expanded form, like 4,532 = 4000 + 500 + 30 + 2.',
  Geometry: 'Review the names and properties of shapes, and practice counting sides, corners and angles.',
  Logic: 'Practice step-by-step reasoning puzzles and double-check each clue before answering.',
  Ratios: 'Practice writing ratios as fractions and simplifying them to their lowest terms.',
  'Measurement & Time': 'Practice reading clocks and converting between minutes, hours and days.',
  Algebra: 'Practice solving simple equations by working backwards from the answer.',
}

interface FinalReportProps {
  state: GameState
  onRestart: () => void
  onViewDashboard: () => void
}

export default function FinalReport({ state, onRestart, onViewDashboard }: FinalReportProps) {
  const total = state.answers.length
  const correct = state.answers.filter((a) => a.correct).length
  const accuracy = total > 0 ? Math.round((correct / total) * 100) : 0
  const level = getLevel(state.xp)

  const strongest = strongestTopics(state.topicStats, 3).filter((t) => t.accuracy >= 0.7)
  const weakest = weakestTopics(state.topicStats, 3).filter((t) => t.accuracy < 1 && t.total > 0)
  const studyTopics = weakest.length > 0 ? weakest : strongestTopics(state.topicStats, 2)
  const unlocked = ACHIEVEMENTS.filter((a) => state.unlockedAchievements.includes(a.id))

  const handleDownload = () => {
    const doc = new jsPDF()
    const pageWidth = doc.internal.pageSize.getWidth()
    let y = 20

    const ensureSpace = (lines = 1) => {
      if (y + lines * 7 > 280) {
        doc.addPage()
        y = 20
      }
    }

    doc.setFont('helvetica', 'bold')
    doc.setFontSize(20)
    doc.text('Math Adventure Challenge', pageWidth / 2, y, { align: 'center' })
    y += 8
    doc.setFontSize(14)
    doc.text('Final Report', pageWidth / 2, y, { align: 'center' })
    y += 12

    doc.setFontSize(11)
    doc.setFont('helvetica', 'normal')
    doc.text(`Date: ${new Date().toLocaleDateString()}`, 20, y)
    y += 10

    doc.setFont('helvetica', 'bold')
    doc.text(`Final Score: ${correct} / ${total || TOTAL_QUESTIONS}`, 20, y)
    y += 7
    doc.text(`Accuracy: ${accuracy}%`, 20, y)
    y += 7
    doc.text(`XP Earned: ${state.xp} (${level.icon} ${level.name})`, 20, y)
    y += 10

    doc.text('Strengths:', 20, y)
    y += 7
    doc.setFont('helvetica', 'normal')
    if (strongest.length === 0) {
      doc.text('- Keep practicing - your strengths will shine soon!', 24, y)
      y += 7
    } else {
      for (const t of strongest) {
        ensureSpace()
        doc.text(`- ${t.topic} (${Math.round(t.accuracy * 100)}%)`, 24, y)
        y += 7
      }
    }

    y += 3
    ensureSpace()
    doc.setFont('helvetica', 'bold')
    doc.text('Areas for Improvement:', 20, y)
    y += 7
    doc.setFont('helvetica', 'normal')
    if (weakest.length === 0) {
      doc.text('- Great job! No weak areas found.', 24, y)
      y += 7
    } else {
      for (const t of weakest) {
        ensureSpace()
        doc.text(`- ${t.topic} (${Math.round(t.accuracy * 100)}%)`, 24, y)
        y += 7
      }
    }

    y += 3
    ensureSpace()
    doc.setFont('helvetica', 'bold')
    doc.text('Recommended Study Plan:', 20, y)
    y += 7
    doc.setFont('helvetica', 'normal')
    for (const t of studyTopics) {
      const tip = STUDY_TIPS[t.topic as Topic] ?? ''
      const lines = doc.splitTextToSize(`- ${t.topic}: ${tip}`, pageWidth - 40)
      ensureSpace(lines.length)
      doc.text(lines, 24, y)
      y += lines.length * 7
    }

    if (unlocked.length > 0) {
      y += 3
      ensureSpace()
      doc.setFont('helvetica', 'bold')
      doc.text('Achievements Unlocked:', 20, y)
      y += 7
      doc.setFont('helvetica', 'normal')
      for (const a of unlocked) {
        const lines = doc.splitTextToSize(`- ${a.icon} ${a.name}: ${a.description}`, pageWidth - 40)
        ensureSpace(lines.length)
        doc.text(lines, 24, y)
        y += lines.length * 7
      }
    }

    doc.save('math-adventure-report.pdf')
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-6">
      {accuracy >= 80 && <Confetti count={80} />}

      <div className="card animate-pop-in flex flex-col items-center p-6 text-center sm:p-10">
        <div className="text-6xl">🏆</div>
        <h1 className="mt-2 font-display text-3xl font-extrabold text-violet-600 dark:text-violet-300 sm:text-4xl">
          Adventure Complete!
        </h1>
        <p className="mt-1 text-slate-500 dark:text-slate-400">Here's how you did on the Math Adventure Challenge</p>

        <div className="mt-6 grid w-full grid-cols-1 gap-3 sm:grid-cols-3">
          <div className="rounded-2xl bg-gradient-to-br from-violet-500 to-fuchsia-500 p-4 text-white">
            <p className="font-display text-3xl font-extrabold">
              {correct}/{total || TOTAL_QUESTIONS}
            </p>
            <p className="text-sm font-bold">🏆 Final Score</p>
          </div>
          <div className="rounded-2xl bg-gradient-to-br from-emerald-400 to-emerald-500 p-4 text-white">
            <p className="font-display text-3xl font-extrabold">{accuracy}%</p>
            <p className="text-sm font-bold">🎯 Accuracy</p>
          </div>
          <div className="rounded-2xl bg-gradient-to-br from-amber-400 to-amber-500 p-4 text-white">
            <p className="font-display text-3xl font-extrabold">{state.xp} XP</p>
            <p className="text-sm font-bold">
              {level.icon} {level.name}
            </p>
          </div>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="card p-4">
          <p className="font-display font-bold text-emerald-600 dark:text-emerald-300">💪 Strengths</p>
          {strongest.length === 0 ? (
            <p className="mt-2 text-sm text-slate-400 dark:text-slate-500">Keep practicing - your strengths will shine soon!</p>
          ) : (
            <ul className="mt-2 list-inside list-disc space-y-1 text-sm text-slate-600 dark:text-slate-300">
              {strongest.map((t) => (
                <li key={t.topic}>
                  <span className="font-bold text-slate-700 dark:text-slate-200">{t.topic}</span> - {Math.round(t.accuracy * 100)}%
                  correct
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="card p-4">
          <p className="font-display font-bold text-rose-500 dark:text-rose-300">🌱 Areas for Improvement</p>
          {weakest.length === 0 ? (
            <p className="mt-2 text-sm text-slate-400 dark:text-slate-500">🎉 Great job! No weak areas found.</p>
          ) : (
            <ul className="mt-2 list-inside list-disc space-y-1 text-sm text-slate-600 dark:text-slate-300">
              {weakest.map((t) => (
                <li key={t.topic}>
                  <span className="font-bold text-slate-700 dark:text-slate-200">{t.topic}</span> - {Math.round(t.accuracy * 100)}%
                  correct
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <div className="card mt-4 p-4">
        <p className="font-display font-bold text-violet-600 dark:text-violet-300">📋 Recommended Study Plan</p>
        <ul className="mt-2 space-y-2 text-sm text-slate-600 dark:text-slate-300">
          {studyTopics.map((t) => (
            <li key={t.topic} className="rounded-xl bg-violet-50 p-3 dark:bg-violet-950/40">
              <span className="font-bold text-slate-700 dark:text-slate-200">{t.topic}:</span> {STUDY_TIPS[t.topic as Topic]}
            </li>
          ))}
        </ul>
      </div>

      {unlocked.length > 0 && (
        <div className="card mt-4 p-4">
          <p className="font-display font-bold text-amber-600 dark:text-amber-300">🏅 Achievements Unlocked</p>
          <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2">
            {unlocked.map((a) => (
              <div key={a.id} className="flex items-center gap-3 rounded-xl bg-amber-50 p-3 dark:bg-amber-950/40">
                <div className="text-2xl">{a.icon}</div>
                <div>
                  <p className="font-display font-bold text-slate-700 dark:text-slate-200">{a.name}</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">{a.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="mt-6 flex flex-wrap justify-center gap-3 print:hidden">
        <button type="button" className="btn-primary" onClick={handleDownload}>
          ⬇️ Download PDF Report
        </button>
        <button type="button" className="btn-secondary" onClick={() => window.print()}>
          🖨️ Print Report
        </button>
        <button type="button" className="btn-secondary" onClick={onViewDashboard}>
          👨‍👩‍👧 Parent Dashboard
        </button>
        <button type="button" className="btn-secondary" onClick={onRestart}>
          🔄 Play Again
        </button>
      </div>
    </div>
  )
}
