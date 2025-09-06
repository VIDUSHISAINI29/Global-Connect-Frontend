import React from 'react'
import { Plus, X } from 'lucide-react'
import { Card, CardContent, CardHeader } from './ui/card'
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar'
import { Button } from './ui/button'
import { useAppSelector, useAppDispatch } from '../hooks/redux'
import { addConnection } from '../store/slices/connectionsSlice'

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
    <div className="w-80 space-y-4">
      {/* People You May Know */}
      <Card>
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <h4 className="font-medium">People you may know</h4>
            <Button variant="ghost" size="sm" className="p-1 h-auto">
              <X className="w-4 h-4" />
            </Button>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          {suggestions.map((person, index) => (
            <div key={person.id} className="flex items-start space-x-3">
              <Avatar className="w-12 h-12">
                <AvatarImage 
                  src={profileImages[index % profileImages.length]} 
                  alt={person.name} 
                />
                <AvatarFallback>{person.name.charAt(0)}</AvatarFallback>
              </Avatar>
              <div className="flex-1 min-w-0">
                <p className="font-medium text-sm truncate">{person.name}</p>
                <p className="text-xs text-muted-foreground truncate">{person.title}</p>
                <p className="text-xs text-muted-foreground truncate">{person.company}</p>
                <p className="text-xs text-muted-foreground mt-1">
                  {person.mutualConnections} mutual connections
                </p>
                <Button 
                  size="sm" 
                  variant="outline" 
                  className="mt-2 h-7 text-xs"
                  onClick={() => handleConnect(person)}
                >
                  <Plus className="w-3 h-3 mr-1" />
                  Connect
                </Button>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Recent News */}
      <Card>
        <CardHeader className="pb-3">
          <h4 className="font-medium">Recent News</h4>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="space-y-2">
            <p className="text-sm font-medium">Tech industry sees growth</p>
            <p className="text-xs text-muted-foreground">2 hours ago • 1,234 readers</p>
          </div>
          <div className="space-y-2">
            <p className="text-sm font-medium">Remote work trends 2024</p>
            <p className="text-xs text-muted-foreground">5 hours ago • 892 readers</p>
          </div>
          <div className="space-y-2">
            <p className="text-sm font-medium">AI in workplace productivity</p>
            <p className="text-xs text-muted-foreground">1 day ago • 2,156 readers</p>
          </div>
          <div className="space-y-2">
            <p className="text-sm font-medium">Startup funding round updates</p>
            <p className="text-xs text-muted-foreground">2 days ago • 567 readers</p>
          </div>
        </CardContent>
      </Card>

      {/* Learning Recommendations */}
      <Card>
        <CardHeader className="pb-3">
          <h4 className="font-medium">Recommended for you</h4>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="space-y-2">
            <p className="text-sm font-medium">Advanced React Patterns</p>
            <p className="text-xs text-muted-foreground">Based on your profile</p>
          </div>
          <div className="space-y-2">
            <p className="text-sm font-medium">Leadership in Tech</p>
            <p className="text-xs text-muted-foreground">Popular in your network</p>
          </div>
          <div className="space-y-2">
            <p className="text-sm font-medium">Data Science Fundamentals</p>
            <p className="text-xs text-muted-foreground">Trending in your industry</p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}