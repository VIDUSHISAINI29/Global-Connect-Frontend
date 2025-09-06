import { createSlice, PayloadAction } from '@reduxjs/toolkit'

interface Achievement {
  id: string
  title: string
  description: string
  icon: 'trophy' | 'star' | 'zap' | 'award' | 'target' | 'crown' | 'users'
  rarity: 'common' | 'rare' | 'epic' | 'legendary'
  unlockedAt?: string
  progress?: number
  maxProgress?: number
}

interface Skill {
  id: string
  name: string
  endorsements: number
  level: 'Beginner' | 'Intermediate' | 'Advanced' | 'Expert'
  growth: number
  endorsedBy: Array<{
    id: string
    name: string
    avatar: string
  }>
}

interface GamificationState {
  achievements: Achievement[]
  skills: Skill[]
  totalPoints: number
  level: number
  nextLevelProgress: number
}

const initialState: GamificationState = {
  achievements: [
    {
      id: '1',
      title: 'Network Builder',
      description: 'Connected with 100+ professionals',
      icon: 'users',
      rarity: 'rare',
      unlockedAt: '2024-01-15T10:30:00Z'
    },
    {
      id: '2',
      title: 'Content Creator',
      description: 'Published 10 posts this month',
      icon: 'star',
      rarity: 'common',
      unlockedAt: '2024-01-20T14:15:00Z'
    },
    {
      id: '3',
      title: 'Industry Expert',
      description: 'Earn 50+ endorsements',
      icon: 'trophy',
      rarity: 'epic',
      progress: 42,
      maxProgress: 50
    }
  ],
  skills: [
    {
      id: '1',
      name: 'JavaScript',
      endorsements: 23,
      level: 'Advanced',
      growth: 15,
      endorsedBy: [
        { id: '1', name: 'John Doe', avatar: '' },
        { id: '2', name: 'Jane Smith', avatar: '' }
      ]
    },
    {
      id: '2',
      name: 'Product Management',
      endorsements: 18,
      level: 'Intermediate',
      growth: 8,
      endorsedBy: [
        { id: '3', name: 'Mike Johnson', avatar: '' }
      ]
    }
  ],
  totalPoints: 2450,
  level: 8,
  nextLevelProgress: 73
}

const gamificationSlice = createSlice({
  name: 'gamification',
  initialState,
  reducers: {
    endorseSkill: (state, action: PayloadAction<string>) => {
      const skill = state.skills.find(s => s.id === action.payload)
      if (skill) {
        skill.endorsements += 1
      }
    },
    addSkill: (state, action: PayloadAction<Skill>) => {
      state.skills.push(action.payload)
    },
    unlockAchievement: (state, action: PayloadAction<string>) => {
      const achievement = state.achievements.find(a => a.id === action.payload)
      if (achievement && !achievement.unlockedAt) {
        achievement.unlockedAt = new Date().toISOString()
        state.totalPoints += 100
      }
    },
    updateAchievementProgress: (state, action: PayloadAction<{ id: string, progress: number }>) => {
      const achievement = state.achievements.find(a => a.id === action.payload.id)
      if (achievement && achievement.maxProgress) {
        achievement.progress = Math.min(action.payload.progress, achievement.maxProgress)
        if (achievement.progress >= achievement.maxProgress) {
          achievement.unlockedAt = new Date().toISOString()
          state.totalPoints += 150
        }
      }
    }
  }
})

export const { endorseSkill, addSkill, unlockAchievement, updateAchievementProgress } = gamificationSlice.actions
export default gamificationSlice.reducer