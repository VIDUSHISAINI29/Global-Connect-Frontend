import React from 'react'
import { Search, Home, Users, MessageSquare, Bell, Briefcase, User } from 'lucide-react'
import { Input } from './ui/input'
import { Button } from './ui/button'
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar'
import { useAppSelector } from '../hooks/redux'
import { ImageWithFallback } from './figma/ImageWithFallback'

export function Header() {
  const { user } = useAppSelector((state) => state.auth)

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-card">
      <div className="container mx-auto px-4">
        <div className="flex h-14 items-center justify-between">
          {/* Logo and Search */}
          <div className="flex items-center space-x-4 flex-1">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-primary rounded flex items-center justify-center">
                <span className="text-primary-foreground text-sm font-bold">GC</span>
              </div>
              <span className="hidden sm:inline-block font-semibold">Global Connect</span>
            </div>
            
            <div className="relative max-w-md flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
              <Input
                type="text"
                placeholder="Search for people, jobs, companies..."
                className="pl-10 bg-input-background border-0 focus-visible:ring-1"
              />
            </div>
          </div>

          {/* Navigation */}
          <nav className="hidden md:flex items-center space-x-2 mx-6">
            <Button variant="ghost" size="sm" className="flex flex-col items-center p-2 h-auto text-xs">
              <Home className="w-5 h-5 mb-1" />
              Home
            </Button>
            <Button variant="ghost" size="sm" className="flex flex-col items-center p-2 h-auto text-xs">
              <Users className="w-5 h-5 mb-1" />
              Network
            </Button>
            <Button variant="ghost" size="sm" className="flex flex-col items-center p-2 h-auto text-xs">
              <Briefcase className="w-5 h-5 mb-1" />
              Jobs
            </Button>
            <Button variant="ghost" size="sm" className="flex flex-col items-center p-2 h-auto text-xs">
              <MessageSquare className="w-5 h-5 mb-1" />
              Messages
            </Button>
            <Button variant="ghost" size="sm" className="flex flex-col items-center p-2 h-auto text-xs">
              <Bell className="w-5 h-5 mb-1" />
              Notifications
            </Button>
          </nav>

          {/* User Profile */}
          <div className="flex items-center space-x-3">
            <Button variant="ghost" size="sm" className="hidden md:flex flex-col items-center p-2 h-auto text-xs">
              <Avatar className="w-6 h-6 mb-1">
                <AvatarImage src="https://images.unsplash.com/photo-1655249481446-25d575f1c054?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBoZWFkc2hvdCUyMHdvbWFufGVufDF8fHx8MTc1NjkxMjcwNHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral" alt={user?.name} />
                <AvatarFallback>{user?.name?.charAt(0)}</AvatarFallback>
              </Avatar>
              Me
            </Button>
            
            {/* Mobile menu button */}
            <Button variant="ghost" size="sm" className="md:hidden">
              <User className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </div>
    </header>
  )
}