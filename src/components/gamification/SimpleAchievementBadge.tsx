import React from 'react'
import { Trophy, Star, Zap, Award, Target, Crown, Users } from 'lucide-react'
import { motion } from 'motion/react'

interface SimpleAchievementBadgeProps {
  title: string
  description: string
  icon: string
  rarity: 'bronze' | 'silver' | 'gold' | 'common' | 'rare' | 'epic' | 'legendary'
  size?: 'sm' | 'md' | 'lg'
}

const iconMap = {
  trophy: Trophy,
  star: Star,
  zap: Zap,
  award: Award,
  target: Target,
  crown: Crown,
  users: Users
}

const rarityStyles = {
  bronze: 'bg-gradient-to-br from-amber-100 to-orange-100 text-amber-800 border-amber-200',
  silver: 'bg-gradient-to-br from-gray-100 to-slate-100 text-slate-700 border-slate-200',
  gold: 'bg-gradient-to-br from-yellow-100 to-amber-100 text-yellow-800 border-yellow-200',
  common: 'bg-gray-100 text-gray-700 border-gray-200',
  rare: 'bg-blue-100 text-blue-700 border-blue-200',
  epic: 'bg-purple-100 text-purple-700 border-purple-200',
  legendary: 'bg-gradient-to-r from-yellow-400 to-orange-500 text-white border-yellow-300'
}

export function SimpleAchievementBadge({ title, description, icon, rarity, size = 'md' }: SimpleAchievementBadgeProps) {
  // Check if icon is an emoji or a lucide icon name
  const isEmoji = /^\p{Emoji}/u.test(icon)
  const Icon = !isEmoji && iconMap[icon as keyof typeof iconMap] ? iconMap[icon as keyof typeof iconMap] : null
  const isUnlocked = true // For now, assume all achievements are unlocked
  
  const sizeClasses = {
    sm: 'w-8 h-8',
    md: 'w-12 h-12',
    lg: 'w-16 h-16'
  }

  const iconSizes = {
    sm: 'w-4 h-4',
    md: 'w-6 h-6',
    lg: 'w-8 h-8'
  }

  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className="cursor-pointer"
      title={`${title} - ${description}`}
    >
      <div className={`glass-card p-4 rounded-xl border hover-lift ${
        isUnlocked 
          ? rarityStyles[rarity]
          : 'bg-gray-50 text-gray-400 border-gray-200 opacity-60'
      } transition-all duration-200`}>
        <div className="flex items-center space-x-3">
          <div className={`${sizeClasses[size]} rounded-full border-2 flex items-center justify-center ${rarityStyles[rarity]}`}>
            {isEmoji ? (
              <span className="text-xl">{icon}</span>
            ) : Icon ? (
              <Icon className={iconSizes[size]} />
            ) : (
              <Award className={iconSizes[size]} />
            )}
          </div>
          <div className="flex-1 min-w-0">
            <h4 className="font-semibold text-sm truncate">{title}</h4>
            <p className="text-xs text-muted-foreground line-clamp-2">{description}</p>
          </div>
        </div>
      </div>
    </motion.div>
  )
}