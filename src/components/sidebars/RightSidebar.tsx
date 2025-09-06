import React from 'react'
import { Plus, X, TrendingUp, Users, Briefcase, Calendar, ExternalLink } from 'lucide-react'
import { Card, CardContent, CardHeader } from '../ui/card'
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar'
import { Button } from '../ui/button'
import { Badge } from '../ui/badge'
import { Separator } from '../ui/separator'
import { useAppSelector, useAppDispatch } from '../../hooks/redux'
import { addConnection } from '../../store/slices/connectionsSlice'
import { motion } from 'motion/react'

export function RightSidebar() {
  const { suggestions } = useAppSelector((state) => state.connections)
  const dispatch = useAppDispatch()

  const handleConnect = (suggestion: any) => {
    dispatch(addConnection(suggestion))
  }

  const profileImages = [
    "https://images.unsplash.com/photo-1676694047732-768cea5b66eb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBidXNpbmVzcyUyMHBlb3BsZSUyMGRpdmVyc2V8ZW58MXx8fHwxNzU2OTAxNTE1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    "https://images.unsplash.com/photo-1719257751404-1dea075324bd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBoZWFkc2hvdCUyMG1hbnxlbnwxfHx8fDE3NTY5MjE5MDZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
  ]

  return (
    <div className="w-80 space-y-6">
      {/* People You May Know */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <Card>
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <h4 className="font-semibold flex items-center">
                <Users className="w-4 h-4 mr-2 text-blue-600" />
                People you may know
              </h4>
              <Button variant="ghost" size="sm" className="p-1 h-auto">
                <X className="w-4 h-4" />
              </Button>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            {suggestions.map((person, index) => (
              <motion.div 
                key={person.id} 
                className="group"
                whileHover={{ scale: 1.02 }}
                transition={{ type: "spring", stiffness: 400, damping: 10 }}
              >
                <div className="flex items-start space-x-3 p-3 rounded-lg group-hover:bg-accent transition-colors">
                  <Avatar className="w-12 h-12 ring-2 ring-blue-600/10">
                    <AvatarImage 
                      src={profileImages[index % profileImages.length]} 
                      alt={person.name} 
                    />
                    <AvatarFallback className="bg-gradient-to-br from-blue-500 to-purple-600 text-white">
                      {person.name.charAt(0)}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-sm truncate">{person.name}</p>
                    <p className="text-xs text-muted-foreground truncate">{person.title}</p>
                    <p className="text-xs text-muted-foreground truncate">{person.company}</p>
                    <div className="flex items-center space-x-1 mt-1">
                      <div className="w-1 h-1 bg-blue-600 rounded-full"></div>
                      <p className="text-xs text-blue-600">
                        {person.mutualConnections} mutual connections
                      </p>
                    </div>
                    <Button 
                      size="sm" 
                      className="mt-2 h-7 text-xs bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
                      onClick={() => handleConnect(person)}
                    >
                      <Plus className="w-3 h-3 mr-1" />
                      Connect
                    </Button>
                  </div>
                </div>
              </motion.div>
            ))}
            <Button variant="outline" className="w-full">
              Show all
            </Button>
          </CardContent>
        </Card>
      </motion.div>

      {/* Trending News */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <Card>
          <CardHeader className="pb-3">
            <h4 className="font-semibold flex items-center">
              <TrendingUp className="w-4 h-4 mr-2 text-orange-600" />
              Trending in Tech
            </h4>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="group cursor-pointer">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <p className="text-sm font-medium group-hover:text-blue-600 transition-colors">
                    AI Revolution in 2024
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">
                    2 hours ago • 12,543 readers
                  </p>
                </div>
                <Badge className="bg-red-100 text-red-700 text-xs">Hot</Badge>
              </div>
            </div>

            <Separator />

            <div className="group cursor-pointer">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <p className="text-sm font-medium group-hover:text-blue-600 transition-colors">
                    Remote Work Evolution
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">
                    5 hours ago • 8,921 readers
                  </p>
                </div>
                <Badge className="bg-blue-100 text-blue-700 text-xs">Trending</Badge>
              </div>
            </div>

            <Separator />

            <div className="group cursor-pointer">
              <p className="text-sm font-medium group-hover:text-blue-600 transition-colors">
                Startup Funding Reaches New Heights
              </p>
              <p className="text-xs text-muted-foreground mt-1">
                1 day ago • 15,678 readers
              </p>
            </div>

            <Separator />

            <div className="group cursor-pointer">
              <p className="text-sm font-medium group-hover:text-blue-600 transition-colors">
                Tech Skills in High Demand
              </p>
              <p className="text-xs text-muted-foreground mt-1">
                2 days ago • 6,234 readers
              </p>
            </div>

            <Button variant="outline" className="w-full">
              <ExternalLink className="w-4 h-4 mr-2" />
              View all news
            </Button>
          </CardContent>
        </Card>
      </motion.div>

      {/* Jobs for You */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <Card>
          <CardHeader className="pb-3">
            <h4 className="font-semibold flex items-center">
              <Briefcase className="w-4 h-4 mr-2 text-green-600" />
              Jobs for you
            </h4>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="group cursor-pointer p-3 rounded-lg hover:bg-accent transition-colors">
              <p className="text-sm font-medium">Senior React Developer</p>
              <p className="text-xs text-muted-foreground">TechCorp Inc. • San Francisco</p>
              <div className="flex items-center justify-between mt-2">
                <Badge className="bg-green-100 text-green-700 text-xs">Remote</Badge>
                <span className="text-xs text-muted-foreground">2 days ago</span>
              </div>
            </div>

            <Separator />

            <div className="group cursor-pointer p-3 rounded-lg hover:bg-accent transition-colors">
              <p className="text-sm font-medium">UX Designer</p>
              <p className="text-xs text-muted-foreground">StartupXYZ • New York</p>
              <div className="flex items-center justify-between mt-2">
                <Badge className="bg-blue-100 text-blue-700 text-xs">Full-time</Badge>
                <span className="text-xs text-muted-foreground">1 week ago</span>
              </div>
            </div>

            <Button variant="outline" className="w-full">
              <Briefcase className="w-4 h-4 mr-2" />
              Show all jobs
            </Button>
          </CardContent>
        </Card>
      </motion.div>

      {/* Learning Recommendations */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <Card className="bg-gradient-to-br from-purple-50 to-blue-50 border-purple-200">
          <CardHeader className="pb-3">
            <h4 className="font-semibold flex items-center text-purple-800">
              <Calendar className="w-4 h-4 mr-2" />
              Continue Learning
            </h4>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="space-y-2">
              <p className="text-sm font-medium text-purple-900">Advanced React Patterns</p>
              <div className="w-full bg-purple-200 rounded-full h-2">
                <div className="bg-gradient-to-r from-purple-600 to-blue-600 h-2 rounded-full" style={{width: '65%'}}></div>
              </div>
              <p className="text-xs text-purple-700">65% complete</p>
            </div>

            <Separator />

            <div className="space-y-2">
              <p className="text-sm font-medium text-purple-900">Leadership in Tech</p>
              <p className="text-xs text-purple-700">Based on your profile</p>
            </div>

            <Button size="sm" className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700">
              Continue Learning
            </Button>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  )
}