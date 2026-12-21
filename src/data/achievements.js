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
    id: 'ten-lessons',
    title: 'Dedicated Learner',
    description: 'Complete 10 lessons across any course.',
    icon: '📚',
    check: (stats) => stats.completedLessons.length >= 10
  },
  {
    id: 'twenty-lessons',
    title: 'Course Champion',
    description: 'Complete 20 lessons across any course.',
    icon: '🏆',
    check: (stats) => stats.completedLessons.length >= 20
  },
  {
    id: 'first-challenge',
    title: 'Problem Solver',
    description: 'Pass your first coding challenge.',
    icon: '🧠',
    check: (stats) => stats.completedChallenges.length >= 1
  },
  {
    id: 'three-challenges',
    title: 'Builder',
    description: 'Pass 3 coding challenges or mini-projects.',
    icon: '🛠️',
    check: (stats) => stats.completedChallenges.length >= 3
  },
  {
    id: 'seven-challenges',
    title: 'Project Architect',
    description: 'Pass 7 coding challenges or mini-projects.',
    icon: '🏗️',
    check: (stats) => stats.completedChallenges.length >= 7
  },
  {
    id: 'twelve-challenges',
    title: 'CodeCraft Master',
    description: 'Pass 12 coding challenges or mini-projects.',
    icon: '👑',
    check: (stats) => stats.completedChallenges.length >= 12
  },
  {
    id: 'xp-250',
    title: 'XP Hunter',
    description: 'Earn 250 total XP.',
    icon: '⚡',
    check: (stats) => stats.xp >= 250
  },
  {
    id: 'xp-1000',
    title: 'Rising Developer',
    description: 'Earn 1,000 total XP.',
    icon: '🌟',
    check: (stats) => stats.xp >= 1000
  },
  {
    id: 'xp-2500',
    title: 'XP Legend',
    description: 'Earn 2,500 total XP.',
    icon: '💎',
    check: (stats) => stats.xp >= 2500
  },
  {
    id: 'streak-3',
    title: 'Consistent Coder',
    description: 'Reach a 3-day learning streak.',
    icon: '📅',
    check: (stats) => stats.streak >= 3
  },
  {
    id: 'streak-7',
    title: 'Week Warrior',
    description: 'Reach a 7-day learning streak.',
    icon: '⚔️',
    check: (stats) => stats.streak >= 7
  },
  {
    id: 'streak-14',
    title: 'Unstoppable',
    description: 'Reach a 14-day learning streak.',
    icon: '🛡️',
    check: (stats) => stats.streak >= 14
  }
];
