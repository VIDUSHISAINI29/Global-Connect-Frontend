import React from 'react'
import { Users, UserPlus, MessageSquare, Calendar } from 'lucide-react'
import { Card, CardContent, CardHeader } from '../components/ui/card'
import { Button } from '../components/ui/button'
import { Avatar, AvatarFallback, AvatarImage } from '../components/ui/avatar'
import { Badge } from '../components/ui/badge'
import { useAppSelector, useAppDispatch } from '../hooks/redux'
import { addConnection } from '../store/slices/connectionsSlice'

export function NetworkPage() {
  const { connections, suggestions } = useAppSelector((state) => state.connections)
  const dispatch = useAppDispatch()

  const handleConnect = (person: any) => {
    dispatch(addConnection(person))
  }

  return (
    <div className="container mx-auto px-4 py-6">
      <div className="space-y-6">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 text-white">
          <h1 className="text-3xl font-bold mb-2">Expand Your Network</h1>
          <p className="text-blue-100">Connect with professionals in your industry and beyond</p>
          <div className="flex items-center space-x-6 mt-6">
            <div className="flex items-center space-x-2">
              <Users className="w-5 h-5" />
              <span className="font-medium">{connections.length} Connections</span>
            </div>
            <div className="flex items-center space-x-2">
              <UserPlus className="w-5 h-5" />
              <span className="font-medium">{suggestions.length} Invitations</span>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* People You May Know */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <h2 className="text-xl font-semibold">People You May Know</h2>
                  <Badge variant="secondary">{suggestions.length} suggestions</Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-4">
                  {suggestions.map((person) => (
                    <div key={person.id} className="border rounded-xl p-4 hover:shadow-md transition-shadow">
                      <div className="flex items-start space-x-3">
                        <Avatar className="w-16 h-16">
                          <AvatarImage src="" alt={person.name} />
                          <AvatarFallback className="bg-gradient-to-r from-blue-500 to-purple-500 text-white">
                            {person.name.charAt(0)}
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex-1 min-w-0">
                          <h3 className="font-semibold truncate">{person.name}</h3>
                          <p className="text-sm text-muted-foreground truncate">{person.title}</p>
                          <p className="text-sm text-muted-foreground truncate">{person.company}</p>
                          <p className="text-xs text-blue-600 mt-1">
                            {person.mutualConnections} mutual connections
                          </p>
                          <div className="flex space-x-2 mt-3">
                            <Button 
                              size="sm" 
                              className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
                              onClick={() => handleConnect(person)}
                            >
                              <UserPlus className="w-4 h-4 mr-1" />
                              Connect
                            </Button>
                            <Button size="sm" variant="outline">
                              <MessageSquare className="w-4 h-4" />
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Column */}
          <div className="space-y-6">
            {/* Your Connections */}
            <Card>
              <CardHeader>
                <h3 className="font-semibold">Your Connections</h3>
              </CardHeader>
              <CardContent className="space-y-3">
                {connections.slice(0, 5).map((connection) => (
                  <div key={connection.id} className="flex items-center space-x-3">
                    <Avatar className="w-10 h-10">
                      <AvatarImage src="" alt={connection.name} />
                      <AvatarFallback className="bg-gradient-to-r from-green-500 to-blue-500 text-white text-sm">
                        {connection.name.charAt(0)}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-sm truncate">{connection.name}</p>
                      <p className="text-xs text-muted-foreground truncate">{connection.title}</p>
                    </div>
                    <Button size="sm" variant="ghost">
                      <MessageSquare className="w-4 h-4" />
                    </Button>
                  </div>
                ))}
                <Button variant="outline" className="w-full mt-3">
                  View All Connections
                </Button>
              </CardContent>
            </Card>

            {/* Networking Events */}
            <Card>
              <CardHeader>
                <h3 className="font-semibold">Upcoming Events</h3>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <Calendar className="w-4 h-4 text-blue-600" />
                    <span className="text-sm font-medium">Tech Networking Mixer</span>
                  </div>
                  <p className="text-xs text-muted-foreground">Tomorrow, 6:00 PM</p>
                  <Button size="sm" variant="outline" className="w-full">
                    RSVP
                  </Button>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <Calendar className="w-4 h-4 text-purple-600" />
                    <span className="text-sm font-medium">Virtual Coffee Chat</span>
                  </div>
                  <p className="text-xs text-muted-foreground">Friday, 10:00 AM</p>
                  <Button size="sm" variant="outline" className="w-full">
                    Join
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}