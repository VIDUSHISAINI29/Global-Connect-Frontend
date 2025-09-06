import React from 'react'
import { Eye, Bookmark, Users, Calendar, TrendingUp, Award, Settings } from 'lucide-react'
import { AchievementBadge } from '../gamification/AchievementBadge'
import { Card, CardContent } from '../ui/card'
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar'
import { Button } from '../ui/button'
import { Separator } from '../ui/separator'
import { Badge } from '../ui/badge'
import { useAppSelector } from '../../hooks/redux'
import { motion } from 'motion/react'

const mockAchievements = [
  {
    id: '1',
    title: 'Network Builder',
    description: 'Connected with 100+ professionals',
    icon: 'users' as const,
    rarity: 'rare' as const,
    unlockedAt: '2024-01-15T10:30:00Z'
  },
  {
    id: '2',
    title: 'Content Creator',
    description: 'Published 10 posts this month',
    icon: 'star' as const,
    rarity: 'common' as const,
    unlockedAt: '2024-01-20T14:15:00Z'
  },
  {
    id: '3',
    title: 'Industry Expert',
    description: 'Earn 50+ endorsements',
    icon: 'trophy' as const,
    rarity: 'epic' as const,
    progress: 42,
    maxProgress: 50
  }
]

export function LeftSidebar() {
  const { user } = useAppSelector((state) => state.auth)

  if (!user) return null

  return (
    <div className="w-80 space-y-6">
      {/* User Profile Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="hover-lift"
      >
        <div className="glass-elevated rounded-3xl overflow-hidden border border-white/30">
          <div className="relative">
            <div className="h-24 bg-gradient-to-r from-blue-500 via-purple-600 to-indigo-600 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
              <div className="absolute top-2 right-2 flex space-x-1">
                <div className="w-2 h-2 bg-white/30 rounded-full animate-pulse" />
                <div className="w-2 h-2 bg-white/20 rounded-full animate-pulse delay-200" />
              </div>
            </div>
            <div className="absolute -bottom-10 left-6">
              <motion.div
                whileHover={{ scale: 1.05 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <Avatar className="w-20 h-20 border-4 border-white ring-4 ring-blue-400/30 shadow-xl">
                  <AvatarImage src="https://images.unsplash.com/photo-1655249481446-25d575f1c054?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBoZWFkc2hvdCUyMHdvbWFufGVufDF8fHx8MTc1NjkxMjcwNHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral" alt={user.name} />
                  <AvatarFallback className="gradient-primary text-white font-semibold text-xl">
                    {user.name.charAt(0)}
                  </AvatarFallback>
                </Avatar>
              </motion.div>
            </div>
          </div>
          <div className="pt-12 pb-6 px-6 relative">
            {/* Background decoration */}
            <div className="absolute inset-0 bg-gradient-to-br from-blue-50/30 to-purple-50/30 opacity-50" />
            <div className="space-y-4 relative z-10">
              <div className="text-center">
                <h3 className="font-bold text-xl text-gray-800 mb-1">{user.name}</h3>
                <p className="text-sm text-gray-600 font-medium mb-1">{user.title}</p>
                <p className="text-sm text-gray-500 mb-2">{user.company}</p>
                <div className="flex items-center justify-center space-x-2">
                  <div className="flex items-center space-x-1">
                    <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                    <span className="text-xs text-gray-500">{user.location}</span>
                  </div>
                  <div className="w-1 h-1 bg-gray-300 rounded-full" />
                  <Badge className="bg-gradient-to-r from-green-500 to-emerald-500 text-white text-xs px-2 py-1">
                    Online
                  </Badge>
                </div>
              </div>
              
              <Separator />
              
              <div className="grid grid-cols-3 gap-3">
                <motion.div 
                  className="text-center p-3 rounded-2xl bg-gradient-to-br from-blue-50 to-blue-100 hover:from-blue-100 hover:to-blue-200 transition-all duration-200 cursor-pointer"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <div className="font-bold text-blue-600 text-lg">127</div>
                  <div className="text-xs text-blue-700 font-medium">Viewers</div>
                </motion.div>
                <motion.div 
                  className="text-center p-3 rounded-2xl bg-gradient-to-br from-green-50 to-green-100 hover:from-green-100 hover:to-green-200 transition-all duration-200 cursor-pointer"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <div className="font-bold text-green-600 text-lg">1.8K</div>
                  <div className="text-xs text-green-700 font-medium">Impressions</div>
                </motion.div>
                <motion.div 
                  className="text-center p-3 rounded-2xl bg-gradient-to-br from-purple-50 to-purple-100 hover:from-purple-100 hover:to-purple-200 transition-all duration-200 cursor-pointer"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <div className="font-bold text-purple-600 text-lg">45</div>
                  <div className="text-xs text-purple-700 font-medium">Searches</div>
                </motion.div>
              </div>
              
              <Separator />
              
              <motion.div
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Button className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white rounded-full py-3 font-semibold shadow-lg hover:shadow-xl transition-all duration-300">
                  <Bookmark className="w-5 h-5 mr-2" />
                  View Profile
                </Button>
              </motion.div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Quick Actions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="hover-lift"
      >
        <div className="glass-card rounded-3xl border border-white/30 p-6">
          <h4 className="font-bold text-gray-800 mb-4 flex items-center">
            <div className="w-2 h-2 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full mr-3" />
            Quick Actions
          </h4>
          <div className="grid grid-cols-2 gap-3">
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button variant="ghost" className="w-full flex-col h-auto p-4 rounded-2xl hover:bg-blue-50 border border-blue-100/50">
                <Users className="w-6 h-6 text-blue-600 mb-2" />
                <span className="text-xs font-medium text-gray-700">Connections</span>
              </Button>
            </motion.div>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button variant="ghost" className="w-full flex-col h-auto p-4 rounded-2xl hover:bg-green-50 border border-green-100/50">
                <Eye className="w-6 h-6 text-green-600 mb-2" />
                <span className="text-xs font-medium text-gray-700">Viewers</span>
              </Button>
            </motion.div>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button variant="ghost" className="w-full flex-col h-auto p-4 rounded-2xl hover:bg-purple-50 border border-purple-100/50">
                <Calendar className="w-6 h-6 text-purple-600 mb-2" />
                <span className="text-xs font-medium text-gray-700">Events</span>
              </Button>
            </motion.div>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button variant="ghost" className="w-full flex-col h-auto p-4 rounded-2xl hover:bg-orange-50 border border-orange-100/50">
                <TrendingUp className="w-6 h-6 text-orange-600 mb-2" />
                <span className="text-xs font-medium text-gray-700">Analytics</span>
              </Button>
            </motion.div>
          </div>
        </div>
      </motion.div>

      {/* Recent Activity */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between mb-3">
              <h4 className="font-semibold text-sm">Recent Activity</h4>
              <Award className="w-4 h-4 text-yellow-600" />
            </div>
            <div className="space-y-3">
              <div className="flex items-start space-x-2">
                <div className="w-2 h-2 bg-blue-600 rounded-full mt-2"></div>
                <p className="text-xs text-muted-foreground">
                  You appeared in <span className="font-medium text-blue-600">23 searches</span> this week
                </p>
              </div>
              <div className="flex items-start space-x-2">
                <div className="w-2 h-2 bg-green-600 rounded-full mt-2"></div>
                <p className="text-xs text-muted-foreground">
                  <span className="font-medium text-green-600">5 people</span> viewed your profile
                </p>
              </div>
              <div className="flex items-start space-x-2">
                <div className="w-2 h-2 bg-purple-600 rounded-full mt-2"></div>
                <p className="text-xs text-muted-foreground">
                  Your post got <span className="font-medium text-purple-600">47 reactions</span>
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Achievements */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <Card>
          <CardContent className="p-4">
            <h4 className="font-semibold mb-3 text-sm flex items-center">
              <Award className="w-4 h-4 mr-2 text-yellow-600" />
              Achievements
            </h4>
            <div className="flex space-x-2">
              {mockAchievements.map(achievement => (
                <AchievementBadge 
                  key={achievement.id}
                  achievement={achievement}
                  size="sm"
                  showProgress={true}
                />
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Premium Upgrade */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        <Card className="bg-gradient-to-br from-yellow-50 to-orange-50 border-yellow-200">
          <CardContent className="p-4">
            <div className="flex items-start space-x-3">
              <div className="w-8 h-8 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-lg flex items-center justify-center">
                <Award className="w-4 h-4 text-white" />
              </div>
              <div className="flex-1">
                <h4 className="font-semibold text-sm text-orange-800">Try Premium</h4>
                <p className="text-xs text-orange-700 mt-1">
                  Get exclusive insights and advanced features
                </p>
                <Button size="sm" className="mt-2 bg-gradient-to-r from-yellow-600 to-orange-600 hover:from-yellow-700 hover:to-orange-700 text-white">
                  Upgrade Now
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  )
}