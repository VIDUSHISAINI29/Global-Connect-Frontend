import React from 'react'
import { Eye, Bookmark, Users, Calendar } from 'lucide-react'
import { Card, CardContent } from './ui/card'
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar'
import { Button } from './ui/button'
import { Separator } from './ui/separator'
import { useAppSelector } from '../hooks/redux'

export function LeftSidebar() {
  const { user } = useAppSelector((state) => state.auth)

  if (!user) return null

  return (
    <div className="w-64 space-y-4">
      {/* User Profile Card */}
      <Card>
        <div className="relative">
          <div className="h-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-t-lg"></div>
          <div className="absolute -bottom-6 left-4">
            <Avatar className="w-12 h-12 border-4 border-card">
              <AvatarImage src="https://images.unsplash.com/photo-1655249481446-25d575f1c054?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBoZWFkc2hvdCUyMHdvbWFufGVufDF8fHx8MTc1NjkxMjcwNHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral" alt={user.name} />
              <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
            </Avatar>
          </div>
        </div>
        <CardContent className="pt-8">
          <div className="space-y-2">
            <h3 className="font-medium">{user.name}</h3>
            <p className="text-sm text-muted-foreground">{user.title}</p>
            <p className="text-sm text-muted-foreground">{user.company}</p>
            <p className="text-sm text-muted-foreground">{user.location}</p>
          </div>
          
          <Separator className="my-4" />
          
          <div className="space-y-3">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Profile viewers</span>
              <span className="text-blue-600 font-medium">127</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Post impressions</span>
              <span className="text-blue-600 font-medium">1,892</span>
            </div>
          </div>
          
          <Separator className="my-4" />
          
          <Button variant="ghost" className="w-full justify-start p-0 h-auto">
            <Bookmark className="w-4 h-4 mr-2" />
            <span className="text-sm">Saved items</span>
          </Button>
        </CardContent>
      </Card>

      {/* Quick Links */}
      <Card>
        <CardContent className="p-4">
          <div className="space-y-3">
            <Button variant="ghost" className="w-full justify-start p-0 h-auto">
              <Users className="w-4 h-4 mr-2" />
              <span className="text-sm">My connections</span>
            </Button>
            <Button variant="ghost" className="w-full justify-start p-0 h-auto">
              <Eye className="w-4 h-4 mr-2" />
              <span className="text-sm">Who viewed your profile</span>
            </Button>
            <Button variant="ghost" className="w-full justify-start p-0 h-auto">
              <Calendar className="w-4 h-4 mr-2" />
              <span className="text-sm">Events</span>
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Recent Activity */}
      <Card>
        <CardContent className="p-4">
          <h4 className="font-medium mb-3">Recent Activity</h4>
          <div className="space-y-2">
            <p className="text-sm text-muted-foreground">You appeared in 23 searches this week</p>
            <p className="text-sm text-muted-foreground">5 people viewed your profile</p>
            <p className="text-sm text-muted-foreground">Your post got 47 likes</p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}