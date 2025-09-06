import React, { useState } from 'react'
import { Home, Users, Briefcase, BookOpen, Brain, User, Menu, X } from 'lucide-react'
import { Button } from '../ui/button'
import { motion } from 'motion/react'

interface NavigationProps {
  activeTab: string
  onTabChange: (tab: string) => void
}

export function Navigation({ activeTab, onTabChange }: NavigationProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  const navItems = [
    { id: 'home', icon: Home, label: 'Home' },
    { id: 'network', icon: Users, label: 'My Network' },
    { id: 'jobs', icon: Briefcase, label: 'Jobs' },
    { id: 'learning', icon: BookOpen, label: 'Learning' },
    { id: 'insights', icon: Brain, label: 'Insights' },
    { id: 'profile', icon: User, label: 'Me' },
  ]

  return (
    <>
      {/* Desktop Navigation */}
      <nav className="hidden md:flex items-center space-x-2 bg-white/30 backdrop-blur-sm rounded-full p-2 border border-white/20">
        {navItems.map((item, index) => {
          const Icon = item.icon
          const isActive = activeTab === item.id
          
          return (
            <motion.div
              key={item.id}
              className="relative"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button
                variant="ghost"
                size="sm"
                className={`relative flex flex-col items-center px-4 py-3 h-auto text-xs font-medium rounded-full transition-all duration-300 ${
                  isActive 
                    ? 'text-white bg-gradient-to-r from-blue-600 to-blue-500 shadow-lg shadow-blue-500/25' 
                    : 'text-gray-600 hover:text-blue-600 hover:bg-white/60'
                }`}
                onClick={() => onTabChange(item.id)}
              >
                <motion.div
                  animate={isActive ? { y: [0, -2, 0] } : {}}
                  transition={{ duration: 0.5, repeat: isActive ? Infinity : 0, repeatDelay: 2 }}
                >
                  <Icon className="w-5 h-5 mb-1" />
                </motion.div>
                <span className="whitespace-nowrap">{item.label}</span>
                
                {/* Glow effect for active tab */}
                {isActive && (
                  <motion.div
                    className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-400 to-blue-600 opacity-20 blur-md"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 0.2, scale: 1.1 }}
                    transition={{ duration: 0.3 }}
                  />
                )}
              </Button>
              
              {/* Notification dots for some tabs */}
              {(item.id === 'network' || item.id === 'insights') && (
                <motion.div
                  className="absolute -top-1 -right-1 w-3 h-3 bg-gradient-to-r from-red-500 to-pink-500 rounded-full border-2 border-white"
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
              )}
            </motion.div>
          )
        })}
      </nav>

      {/* Mobile Navigation Toggle */}
      <Button
        variant="ghost"
        size="sm"
        className="md:hidden p-3 rounded-full bg-white/40 backdrop-blur-sm border border-white/20 hover:bg-white/60"
        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
      >
        <motion.div
          animate={{ rotate: isMobileMenuOpen ? 180 : 0 }}
          transition={{ duration: 0.3 }}
        >
          {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </motion.div>
      </Button>

      {/* Mobile Navigation Menu */}
      {isMobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -20, scale: 0.95 }}
          transition={{ duration: 0.2 }}
          className="absolute top-full left-0 right-0 glass-elevated border border-white/20 shadow-xl md:hidden z-50 mx-4 mt-2 rounded-2xl overflow-hidden"
        >
          <div className="grid grid-cols-3 gap-2 p-4">
            {navItems.map((item, index) => {
              const Icon = item.icon
              const isActive = activeTab === item.id
              
              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <Button
                    variant="ghost"
                    size="sm"
                    className={`flex flex-col items-center p-4 h-auto text-xs font-medium rounded-xl transition-all duration-200 ${
                      isActive 
                        ? 'text-white bg-gradient-to-r from-blue-600 to-blue-500 shadow-lg' 
                        : 'text-gray-600 hover:text-blue-600 hover:bg-white/60'
                    }`}
                    onClick={() => {
                      onTabChange(item.id)
                      setIsMobileMenuOpen(false)
                    }}
                  >
                    <Icon className="w-6 h-6 mb-2" />
                    <span className="whitespace-nowrap">{item.label}</span>
                  </Button>
                </motion.div>
              )
            })}
          </div>
        </motion.div>
      )}
    </>
  )
}