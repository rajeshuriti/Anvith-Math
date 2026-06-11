import type { ViewName } from './types'
import { useGameState } from './hooks/useGameState'
import { QUESTIONS } from './data/questions'
import Header from './components/common/Header'
import LandingPage from './components/LandingPage'
import QuizScreen from './components/quiz/QuizScreen'
import ParentDashboard from './components/ParentDashboard'
import FinalReport from './components/FinalReport'
import LevelUpModal from './components/common/LevelUpModal'
import AchievementToast from './components/common/AchievementToast'

export default function App() {
  const {
    state,
    levelUp,
    newAchievement,
    dismissLevelUp,
    dismissAchievement,
    setView,
    startQuiz,
    toggleDarkMode,
    recordAnswer,
    addBonusXp,
    markChallengeResult,
    markPracticeCompleted,
    markTopicLessonShown,
    goToNextQuestion,
    resetProgress,
  } = useGameState(QUESTIONS)

  const currentQuestion = QUESTIONS[state.currentIndex]
  const hasProgress = state.startedAt !== null && state.finishedAt === null

  const handleNavigate = (view: ViewName) => {
    if (view === 'quiz' && state.finishedAt !== null) {
      setView('final')
      return
    }
    setView(view)
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-violet-50 via-white to-fuchsia-50 dark:from-slate-900 dark:via-slate-900 dark:to-slate-950">
      <Header
        view={state.view}
        darkMode={state.darkMode}
        onToggleDarkMode={toggleDarkMode}
        onNavigate={handleNavigate}
        showNav={state.view !== 'landing'}
      />

      <main className="pb-12">
        {state.view === 'landing' && <LandingPage onStart={startQuiz} hasProgress={hasProgress} />}

        {state.view === 'quiz' && currentQuestion && (
          <QuizScreen
            key={currentQuestion.id}
            question={currentQuestion}
            questionNumber={state.currentIndex + 1}
            totalQuestions={QUESTIONS.length}
            xp={state.xp}
            topicStats={state.topicStats}
            weakTopicsLessonShown={state.weakTopicsLessonShown}
            onAnswered={recordAnswer}
            onBonusResult={(correct) => markChallengeResult(currentQuestion.id, correct)}
            onAddBonusXp={addBonusXp}
            onMarkTopicLessonShown={markTopicLessonShown}
            onMarkPracticeCompleted={markPracticeCompleted}
            onNext={goToNextQuestion}
          />
        )}

        {state.view === 'parent' && (
          <ParentDashboard state={state} onBack={() => setView(state.finishedAt !== null ? 'final' : 'quiz')} />
        )}

        {state.view === 'final' && (
          <FinalReport state={state} onRestart={resetProgress} onViewDashboard={() => setView('parent')} />
        )}
      </main>

      {levelUp && <LevelUpModal info={levelUp} onClose={dismissLevelUp} />}
      {newAchievement && <AchievementToast achievementId={newAchievement} onDismiss={dismissAchievement} />}
    </div>
  )
}
