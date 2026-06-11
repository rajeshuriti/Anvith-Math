import type { Achievement } from '../types'

export const ACHIEVEMENTS: Achievement[] = [
  {
    id: 'streak5',
    icon: '🔥',
    name: '5 Correct in a Row',
    description: 'Answer 5 questions correctly in a row on your first try.',
  },
  {
    id: 'perfect',
    icon: '🎯',
    name: '100% Accuracy',
    description: 'Get every question right on your first try.',
  },
  {
    id: 'fractionMaster',
    icon: '🧠',
    name: 'Fraction Master',
    description: 'Answer every Fractions question correctly.',
  },
  {
    id: 'geometryGenius',
    icon: '📐',
    name: 'Geometry Genius',
    description: 'Answer every Geometry question correctly.',
  },
  {
    id: 'fastThinker',
    icon: '⚡',
    name: 'Fast Thinker',
    description: 'Answer 3 questions correctly in under 12 seconds.',
  },
  {
    id: 'mathWizard',
    icon: '🏆',
    name: 'Math Wizard',
    description: 'Reach the Math Wizard level (251+ XP).',
  },
]

export function getAchievement(id: string): Achievement | undefined {
  return ACHIEVEMENTS.find((a) => a.id === id)
}
