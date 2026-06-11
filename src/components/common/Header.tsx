import type { ViewName } from '../../types'

interface HeaderProps {
  view: ViewName
  darkMode: boolean
  onToggleDarkMode: () => void
  onNavigate: (view: ViewName) => void
  showNav: boolean
}

export default function Header({ view, darkMode, onToggleDarkMode, onNavigate, showNav }: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/70 bg-white/80 backdrop-blur dark:border-slate-700/70 dark:bg-slate-900/80">
      <div className="mx-auto flex max-w-4xl items-center justify-between gap-2 px-3 py-3 sm:px-6">
        <button
          onClick={() => onNavigate('landing')}
          className="flex items-center gap-2 font-display text-lg font-extrabold text-violet-600 dark:text-violet-300 sm:text-xl"
        >
          <span aria-hidden>🚀</span>
          <span>Math Adventure</span>
        </button>
        {showNav && (
          <nav className="flex items-center gap-1 sm:gap-2">
            <button
              onClick={() => onNavigate('quiz')}
              className={`pill transition ${
                view === 'quiz'
                  ? 'bg-violet-500 text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-violet-100 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
              }`}
            >
              🎮 <span className="hidden sm:inline">Quiz</span>
            </button>
            <button
              onClick={() => onNavigate('parent')}
              className={`pill transition ${
                view === 'parent'
                  ? 'bg-violet-500 text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-violet-100 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
              }`}
            >
              👨‍👩‍👧 <span className="hidden sm:inline">Parents</span>
            </button>
          </nav>
        )}
        <button
          onClick={onToggleDarkMode}
          aria-label="Toggle dark mode"
          className="rounded-full bg-slate-100 p-2 text-lg leading-none transition hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700"
        >
          {darkMode ? '☀️' : '🌙'}
        </button>
      </div>
    </header>
  )
}
