interface Feature {
  icon: string
  title: string
  description: string
}

const FEATURES: Feature[] = [
  { icon: '🎮', title: 'Interactive Questions', description: '40 fun challenges across 10 math topics, made for curious minds.' },
  { icon: '⚡', title: 'Instant Feedback', description: 'Find out right away if you got it - with hints if you need them.' },
  { icon: '🎉', title: 'Fun Explanations', description: 'Every answer comes with a real-world story and a math trick.' },
  { icon: '🌟', title: 'XP and Levels', description: 'Earn XP, level up, and unlock cool badges as you learn.' },
  { icon: '📈', title: 'Progress Tracking', description: 'See your strengths and what to practice next, anytime.' },
]

interface LandingPageProps {
  onStart: () => void
  hasProgress: boolean
}

export default function LandingPage({ onStart, hasProgress }: LandingPageProps) {
  return (
    <div className="mx-auto flex max-w-3xl flex-col items-center px-4 py-10 text-center sm:py-16">
      <div className="animate-bounce-slow text-6xl sm:text-7xl" aria-hidden>
        🚀🧮
      </div>
      <h1 className="mt-4 font-display text-4xl font-extrabold leading-tight text-violet-600 dark:text-violet-300 sm:text-6xl">
        Math Adventure Challenge
      </h1>
      <p className="mt-3 text-lg font-bold text-slate-600 dark:text-slate-300 sm:text-2xl">
        Learn, Play, and Master Grade 4 Math
      </p>

      <div className="mt-10 grid w-full grid-cols-1 gap-3 sm:grid-cols-2">
        {FEATURES.map((feature) => (
          <div key={feature.title} className="card flex items-start gap-3 p-4 text-left">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-violet-100 text-xl dark:bg-violet-900/50">
              {feature.icon}
            </div>
            <div>
              <p className="font-display font-bold text-slate-800 dark:text-slate-100">
                <span className="text-emerald-500">✅</span> {feature.title}
              </p>
              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{feature.description}</p>
            </div>
          </div>
        ))}
        <div className="card flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-violet-500 to-fuchsia-500 p-4 text-center text-white">
          <p className="font-display text-3xl font-extrabold">40</p>
          <p className="text-sm font-bold">Questions Across 10 Topics</p>
        </div>
      </div>

      <button onClick={onStart} className="btn-primary mt-10 animate-wiggle px-10 py-4 text-xl sm:text-2xl">
        {hasProgress ? '▶️ Continue Adventure' : '🚀 Start Adventure'}
      </button>

      <p className="mt-4 text-sm text-slate-400 dark:text-slate-500">
        Built for Grade 4 explorers - no account needed, your progress is saved on this device.
      </p>
    </div>
  )
}
