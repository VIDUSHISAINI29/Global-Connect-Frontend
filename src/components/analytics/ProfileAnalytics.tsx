import React from 'react'
import { Eye, TrendingUp, Users, MessageSquare, Share, BarChart3 } from 'lucide-react'
import { Card, CardContent, CardHeader } from '../ui/card'
import { Badge } from '../ui/badge'
import { Progress } from '../ui/progress'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, AreaChart, Area } from 'recharts'
import { motion } from 'motion/react'

interface AnalyticsData {
  profileViews: number
  profileViewsGrowth: number
  searchAppearances: number
  searchGrowth: number
  postImpressions: number
  postImpressionsGrowth: number
  engagementRate: number
  weeklyData: Array<{
    day: string
    views: number
    impressions: number
    engagements: number
  }>
}

const mockData: AnalyticsData = {
  profileViews: 1247,
  profileViewsGrowth: 23,
  searchAppearances: 567,
  searchGrowth: 18,
  postImpressions: 8934,
  postImpressionsGrowth: 42,
  engagementRate: 7.8,
  weeklyData: [
    { day: 'Mon', views: 45, impressions: 234, engagements: 18 },
    { day: 'Tue', views: 52, impressions: 287, engagements: 24 },
    { day: 'Wed', views: 38, impressions: 198, engagements: 15 },
    { day: 'Thu', views: 71, impressions: 342, engagements: 31 },
    { day: 'Fri', views: 69, impressions: 398, engagements: 28 },
    { day: 'Sat', views: 43, impressions: 176, engagements: 12 },
    { day: 'Sun', views: 35, impressions: 145, engagements: 9 }
  ]
}

export function ProfileAnalytics() {
  const data = mockData

  const statsCards = [
    {
      title: 'Profile Views',
      value: data.profileViews,
      growth: data.profileViewsGrowth,
      icon: Eye,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50'
    },
    {
      title: 'Search Appearances',
      value: data.searchAppearances,
      growth: data.searchGrowth,
      icon: TrendingUp,
      color: 'text-green-600',
      bgColor: 'bg-green-50'
    },
    {
      title: 'Post Impressions',
      value: data.postImpressions,
      growth: data.postImpressionsGrowth,
      icon: BarChart3,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50'
    }
  ]

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <h3 className="font-semibold flex items-center">
            <BarChart3 className="w-5 h-5 mr-2 text-blue-600" />
            Your Analytics
          </h3>
          <Badge className="bg-gradient-to-r from-blue-600 to-purple-600 text-white">
            Premium Feature
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {statsCards.map((stat, index) => {
            const Icon = stat.icon
            return (
              <motion.div
                key={stat.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="relative overflow-hidden">
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className={`w-10 h-10 ${stat.bgColor} rounded-lg flex items-center justify-center mb-3`}>
                          <Icon className={`w-5 h-5 ${stat.color}`} />
                        </div>
                        <p className="text-2xl font-bold">{stat.value.toLocaleString()}</p>
                        <p className="text-sm text-muted-foreground">{stat.title}</p>
                      </div>
                      <div className="text-right">
                        <div className={`flex items-center ${
                          stat.growth > 0 ? 'text-green-600' : 'text-red-600'
                        }`}>
                          <TrendingUp className="w-4 h-4 mr-1" />
                          <span className="font-semibold">+{stat.growth}%</span>
                        </div>
                        <p className="text-xs text-muted-foreground">vs last month</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )
          })}
        </div>

        {/* Engagement Rate */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h4 className="font-medium">Engagement Rate</h4>
              <span className="text-2xl font-bold text-blue-600">{data.engagementRate}%</span>
            </div>
            <Progress value={data.engagementRate * 10} className="h-3" />
            <p className="text-sm text-muted-foreground">
              Above average for your industry (+2.3%)
            </p>
          </div>
        </motion.div>

        {/* Weekly Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <div className="space-y-4">
            <h4 className="font-medium">Weekly Performance</h4>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data.weeklyData}>
                  <defs>
                    <linearGradient id="colorViews" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                    </linearGradient>
                    <linearGradient id="colorImpressions" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                  <XAxis dataKey="day" stroke="#64748b" fontSize={12} />
                  <YAxis stroke="#64748b" fontSize={12} />
                  <RechartsTooltip 
                    contentStyle={{
                      backgroundColor: 'white',
                      border: '1px solid #e2e8f0',
                      borderRadius: '8px',
                      fontSize: '12px'
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="views"
                    stroke="#3b82f6"
                    strokeWidth={2}
                    fillOpacity={1}
                    fill="url(#colorViews)"
                    name="Profile Views"
                  />
                  <Area
                    type="monotone"
                    dataKey="impressions"
                    stroke="#8b5cf6"
                    strokeWidth={2}
                    fillOpacity={1}
                    fill="url(#colorImpressions)"
                    name="Post Impressions"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </motion.div>

        {/* Insights */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-4"
        >
          <h4 className="font-medium mb-2 text-blue-900">💡 AI Insights</h4>
          <ul className="space-y-1 text-sm text-blue-800">
            <li>• Your posts perform best on Thursdays and Fridays</li>
            <li>• Professional headshot increased profile views by 34%</li>
            <li>• Industry hashtags boost engagement by 42%</li>
          </ul>
        </motion.div>
      </CardContent>
    </Card>
  )
}