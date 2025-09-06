import React, { useState } from 'react'
import { Brain, TrendingUp, Target, Lightbulb, Calendar, Award, ChevronRight, Sparkles } from 'lucide-react'
import { Card, CardContent, CardHeader } from '../ui/card'
import { Button } from '../ui/button'
import { Badge } from '../ui/badge'
import { Progress } from '../ui/progress'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs'
import { motion } from 'motion/react'

interface CareerInsight {
  id: string
  type: 'opportunity' | 'skill_gap' | 'market_trend' | 'career_path' | 'salary_insight'
  title: string
  description: string
  priority: 'high' | 'medium' | 'low'
  actionable: boolean
  confidence: number
  timeframe: string
  category: string
}

interface CareerRecommendation {
  id: string
  title: string
  description: string
  impact: number
  effort: number
  timeline: string
  skills: string[]
}

const mockInsights: CareerInsight[] = [
  {
    id: '1',
    type: 'opportunity',
    title: 'High Demand for AI/ML Skills in Your Industry',
    description: 'Machine Learning expertise is growing 45% faster than other skills in your field. Companies in your area are actively hiring.',
    priority: 'high',
    actionable: true,
    confidence: 92,
    timeframe: 'Next 6 months',
    category: 'Skills Development'
  },
  {
    id: '2',
    type: 'salary_insight',
    title: 'Salary Growth Opportunity',
    description: 'Professionals with your background earn 23% more when they add product management skills to their toolkit.',
    priority: 'high',
    actionable: true,
    confidence: 87,
    timeframe: 'Next 12 months',
    category: 'Compensation'
  },
  {
    id: '3',
    type: 'career_path',
    title: 'Leadership Track Opening',
    description: 'Based on your experience and network, you\'re well-positioned for senior roles. Consider leadership training.',
    priority: 'medium',
    actionable: true,
    confidence: 78,
    timeframe: 'Next 18 months',
    category: 'Career Progression'
  },
  {
    id: '4',
    type: 'market_trend',
    title: 'Remote Work Trend in Your Industry',
    description: 'Your industry shows 67% preference for hybrid/remote roles. Consider optimizing your remote work skills.',
    priority: 'medium',
    actionable: true,
    confidence: 85,
    timeframe: 'Ongoing',
    category: 'Work Style'
  }
]

const mockRecommendations: CareerRecommendation[] = [
  {
    id: '1',
    title: 'Complete AWS Cloud Certification',
    description: 'Based on job market analysis, cloud skills can increase your market value by 35%',
    impact: 90,
    effort: 60,
    timeline: '3-4 months',
    skills: ['AWS', 'Cloud Computing', 'DevOps']
  },
  {
    id: '2',
    title: 'Build Portfolio of Side Projects',
    description: 'Showcase your skills with 2-3 high-quality projects to stand out to recruiters',
    impact: 75,
    effort: 80,
    timeline: '2-3 months',
    skills: ['Project Management', 'Technical Skills', 'Portfolio Development']
  },
  {
    id: '3',
    title: 'Expand Professional Network',
    description: 'Connect with 50+ professionals in your target companies through strategic networking',
    impact: 65,
    effort: 40,
    timeline: '1-2 months',
    skills: ['Networking', 'Communication', 'Relationship Building']
  }
]

export function CareerInsights() {
  const [selectedTab, setSelectedTab] = useState('insights')

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'bg-red-100 text-red-800'
      case 'medium': return 'bg-yellow-100 text-yellow-800'
      case 'low': return 'bg-green-100 text-green-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'opportunity': return TrendingUp
      case 'skill_gap': return Target
      case 'market_trend': return Brain
      case 'career_path': return Award
      case 'salary_insight': return Sparkles
      default: return Lightbulb
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 rounded-2xl p-8 text-white">
        <div className="flex items-center space-x-3 mb-3">
          <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
            <Brain className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-3xl font-bold">AI Career Insights</h1>
            <p className="text-purple-100">Personalized recommendations powered by machine learning</p>
          </div>
        </div>
        <div className="flex items-center space-x-6 mt-6">
          <div className="flex items-center space-x-2">
            <Sparkles className="w-5 h-5" />
            <span className="font-medium">Updated Daily</span>
          </div>
          <div className="flex items-center space-x-2">
            <Target className="w-5 h-5" />
            <span className="font-medium">92% Accuracy</span>
          </div>
          <div className="flex items-center space-x-2">
            <Award className="w-5 h-5" />
            <span className="font-medium">Personalized</span>
          </div>
        </div>
      </div>

      <Tabs value={selectedTab} onValueChange={setSelectedTab}>
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="insights">Career Insights</TabsTrigger>
          <TabsTrigger value="recommendations">Action Plan</TabsTrigger>
          <TabsTrigger value="trends">Market Trends</TabsTrigger>
        </TabsList>

        <TabsContent value="insights" className="space-y-4">
          {mockInsights.map((insight, index) => {
            const Icon = getTypeIcon(insight.type)
            return (
              <motion.div
                key={insight.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-start space-x-4">
                        <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center">
                          <Icon className="w-6 h-6 text-white" />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center space-x-3 mb-2">
                            <h3 className="font-semibold text-lg">{insight.title}</h3>
                            <Badge className={getPriorityColor(insight.priority)}>
                              {insight.priority} priority
                            </Badge>
                          </div>
                          <p className="text-muted-foreground leading-relaxed">
                            {insight.description}
                          </p>
                        </div>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                      <div>
                        <p className="text-sm text-muted-foreground">Confidence</p>
                        <div className="flex items-center space-x-2">
                          <Progress value={insight.confidence} className="h-2 flex-1" />
                          <span className="text-sm font-medium">{insight.confidence}%</span>
                        </div>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Timeline</p>
                        <p className="font-medium">{insight.timeframe}</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Category</p>
                        <p className="font-medium">{insight.category}</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Status</p>
                        <Badge variant={insight.actionable ? "default" : "secondary"}>
                          {insight.actionable ? "Actionable" : "Monitor"}
                        </Badge>
                      </div>
                    </div>
                    
                    {insight.actionable && (
                      <Button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
                        Take Action
                        <ChevronRight className="w-4 h-4 ml-2" />
                      </Button>
                    )}
                  </CardContent>
                </Card>
              </motion.div>
            )
          })}
        </TabsContent>

        <TabsContent value="recommendations" className="space-y-4">
          {mockRecommendations.map((rec, index) => (
            <motion.div
              key={rec.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <h3 className="font-semibold text-lg mb-2">{rec.title}</h3>
                      <p className="text-muted-foreground leading-relaxed mb-4">
                        {rec.description}
                      </p>
                      
                      <div className="flex flex-wrap gap-2 mb-4">
                        {rec.skills.map(skill => (
                          <Badge key={skill} variant="secondary" className="bg-blue-50 text-blue-700">
                            {skill}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Impact Score</p>
                      <div className="flex items-center space-x-2">
                        <Progress value={rec.impact} className="h-2 flex-1" />
                        <span className="text-sm font-medium">{rec.impact}/100</span>
                      </div>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Effort Required</p>
                      <div className="flex items-center space-x-2">
                        <Progress value={rec.effort} className="h-2 flex-1" />
                        <span className="text-sm font-medium">{rec.effort}/100</span>
                      </div>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Timeline</p>
                      <div className="flex items-center space-x-1">
                        <Calendar className="w-4 h-4 text-blue-600" />
                        <span className="font-medium">{rec.timeline}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex space-x-3">
                    <Button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
                      Start Now
                    </Button>
                    <Button variant="outline">
                      Learn More
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </TabsContent>

        <TabsContent value="trends" className="space-y-4">
          <Card>
            <CardHeader>
              <h3 className="font-semibold flex items-center">
                <TrendingUp className="w-5 h-5 mr-2 text-green-600" />
                Industry Trends Analysis
              </h3>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="bg-gradient-to-r from-green-50 to-blue-50 rounded-xl p-6">
                <h4 className="font-semibold mb-4 text-green-900">🚀 Fastest Growing Skills</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {[
                    { skill: 'Artificial Intelligence', growth: '+127%' },
                    { skill: 'Cloud Computing', growth: '+89%' },
                    { skill: 'Data Science', growth: '+76%' },
                    { skill: 'Cybersecurity', growth: '+65%' }
                  ].map((item, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-white rounded-lg">
                      <span className="font-medium">{item.skill}</span>
                      <Badge className="bg-green-100 text-green-800">
                        {item.growth}
                      </Badge>
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-6">
                <h4 className="font-semibold mb-4 text-purple-900">💼 Salary Trends</h4>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span>Average salary increase this year</span>
                    <span className="font-bold text-green-600">+8.3%</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Remote work premium</span>
                    <span className="font-bold text-blue-600">+12%</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Leadership roles growth</span>
                    <span className="font-bold text-purple-600">+15%</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}