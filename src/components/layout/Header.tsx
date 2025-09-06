import React, { useState } from 'react'
import { Search, Bell, Settings, LogOut, User, ChevronDown } from 'lucide-react'
import { Input } from '../ui/input'
import { Button } from '../ui/button'
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar'
import { Badge } from '../ui/badge'
import { Logo } from '../common/Logo'
import { Navigation } from '../navigation/Navigation'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from '../ui/dropdown-menu'
import { useAppSelector, useAppDispatch } from '../../hooks/redux'
import { logout } from '../../store/slices/authSlice'
import { toast } from 'sonner@2.0.3'

interface HeaderProps {
  activeTab: string
  onTabChange: (tab: string) => void
}

export function Header({ activeTab, onTabChange }: HeaderProps) {
  const { user } = useAppSelector((state) => state.auth)
  const dispatch = useAppDispatch()
  const [notificationCount, setNotificationCount] = useState(3)

  const handleLogout = () => {
    dispatch(logout())
    toast.success('Successfully logged out')
  }

  const handleNotificationClick = () => {
    setNotificationCount(0)
    toast.info('Notifications cleared')
  }

  return (
    <header className="sticky top-0 z-50 w-full glass-elevated border-b border-white/20 backdrop-blur-xl">
      <div className="container mx-auto px-4">
        <div className="flex h-20 items-center justify-between">
          {/* Logo and Search */}
          <div className="flex items-center space-x-8 flex-1">
            <div className="hover-lift">
              <Logo />
            </div>
            
            <div className="relative max-w-lg flex-1">
              <div className="relative group">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5 transition-colors group-focus-within:text-blue-600" />
                <Input
                  type="text"
                  placeholder="Search for people, jobs, companies..."
                  className="pl-12 pr-4 py-3 bg-white/60 border border-white/30 rounded-full focus-visible:ring-2 focus-visible:ring-blue-500/40 focus-visible:border-blue-400/50 backdrop-blur-sm transition-all duration-200 hover:bg-white/80 focus-visible:bg-white/90 placeholder:text-gray-500"
                />
                {/* Search suggestions backdrop */}
                <div className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-500/5 to-purple-500/5 opacity-0 group-focus-within:opacity-100 transition-opacity -z-10" />
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div className="flex items-center space-x-6">
            <Navigation activeTab={activeTab} onTabChange={onTabChange} />
            
            {/* Notifications */}
            <div className="relative hover-lift">
              <Button 
                variant="ghost" 
                size="sm" 
                onClick={handleNotificationClick}
                className="relative p-3 rounded-full hover:bg-white/60 backdrop-blur-sm border border-white/20 hidden md:flex hover-glow transition-all duration-200"
              >
                <Bell className="w-5 h-5 text-gray-600" />
                {notificationCount > 0 && (
                  <Badge className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 bg-gradient-to-r from-red-500 to-pink-500 text-white border-2 border-white animate-pulse">
                    {notificationCount}
                  </Badge>
                )}
              </Button>
            </div>

            {/* User Profile Dropdown */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <div className="flex items-center space-x-3 p-2 rounded-full hover:bg-white/40 transition-all duration-200 cursor-pointer hover-lift">
                  <Avatar className="w-10 h-10 ring-2 ring-white/50 ring-offset-2 ring-offset-transparent hover:ring-blue-400/50 transition-all duration-200">
                    <AvatarImage 
                      src="https://images.unsplash.com/photo-1655249481446-25d575f1c054?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBoZWFkc2hvdCUyMHdvbWFufGVufDF8fHx8MTc1NjkxMjcwNHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral" 
                      alt={user?.name} 
                    />
                    <AvatarFallback className="gradient-primary text-white font-semibold">
                      {user?.name?.charAt(0) || 'U'}
                    </AvatarFallback>
                  </Avatar>
                  <div className="hidden lg:block">
                    <p className="font-semibold text-gray-800">{user?.name || 'John Doe'}</p>
                    <div className="flex items-center space-x-1">
                      <div className="w-2 h-2 bg-gradient-to-r from-yellow-400 to-yellow-500 rounded-full"></div>
                      <p className="gradient-text font-medium">Premium</p>
                    </div>
                  </div>
                  <ChevronDown className="w-4 h-4 text-gray-500 hidden lg:block" />
                </div>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56 glass-elevated border-0">
                <div className="px-3 py-2">
                  <p className="text-sm font-medium">{user?.name}</p>
                  <p className="text-xs text-muted-foreground">{user?.email}</p>
                </div>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={() => onTabChange('profile')} className="cursor-pointer">
                  <User className="w-4 h-4 mr-2" />
                  View Profile
                </DropdownMenuItem>
                <DropdownMenuItem className="cursor-pointer">
                  <Settings className="w-4 h-4 mr-2" />
                  Settings
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={handleLogout} className="cursor-pointer text-red-600 focus:text-red-600">
                  <LogOut className="w-4 h-4 mr-2" />
                  Sign Out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>

        {/* Subtle bottom accent line */}
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-400/30 to-transparent" />
      </div>
    </header>
  )
}