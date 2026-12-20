export const ACHIEVEMENTS = [
  {
    id: 'first-lesson',
    title: 'First Step',
    description: 'Complete your first coding lesson.',
    icon: '🚀',
    check: (stats) => stats.completedLessons.length >= 1
  },
  {
    id: 'five-lessons',
    title: 'Momentum',
    description: 'Complete 5 lessons across any course.',
    icon: '🔥',
    check: (stats) => stats.completedLessons.length >= 5
  },
  {
    id: 'first-challenge',
    title: 'Problem Solver',
    description: 'Pass your first coding challenge.',
    icon: '🧠',
    check: (stats) => stats.completedChallenges.length >= 1
  },
  {
    id: 'xp-250',
    title: 'XP Hunter',
    description: 'Earn 250 total XP.',
    icon: '⚡',
    check: (stats) => stats.xp >= 250
  },
  {
    id: 'streak-3',
    title: 'Consistent Coder',
    description: 'Reach a 3-day learning streak.',
    icon: '📅',
    check: (stats) => stats.streak >= 3
  }
];
