import React, { useState } from 'react'
import { Header } from './Header'
import { HomePage } from '../../pages/HomePage'
import { NetworkPage } from '../../pages/NetworkPage'
import { JobsPage } from '../../pages/JobsPage'
import { LearningPage } from '../../pages/LearningPage'
import { InsightsPage } from '../../pages/InsightsPage'
import { ProfilePage } from '../../pages/ProfilePage'
import { FloatingActionButton } from '../common/FloatingActionButton'
import { motion, AnimatePresence } from 'motion/react'

export function AppLayout() {
  const [activeTab, setActiveTab] = useState('home')

  const renderPage = () => {
    switch (activeTab) {
      case 'home':
        return <HomePage />
      case 'network':
        return <NetworkPage />
      case 'jobs':
        return <JobsPage />
      case 'learning':
        return <LearningPage />
      case 'insights':
        return <InsightsPage />
      case 'profile':
        return <ProfilePage />
      default:
        return <HomePage />
    }
  }

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Dynamic gradient background */}
      <div className="fixed inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50/80 via-indigo-50/60 to-purple-50/80" />
        <div className="absolute top-0 left-0 w-96 h-96 bg-gradient-to-br from-blue-400/20 to-purple-400/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-gradient-to-br from-indigo-400/20 to-pink-400/20 rounded-full blur-3xl animate-pulse delay-1000" />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-gradient-to-br from-cyan-400/10 to-blue-400/10 rounded-full blur-2xl animate-pulse delay-500" />
      </div>

      {/* Header with glass effect */}
      <Header activeTab={activeTab} onTabChange={setActiveTab} />
      
      {/* Main content with enhanced animations */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 20, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -20, scale: 0.98 }}
          transition={{ 
            duration: 0.3,
            ease: [0.4, 0.0, 0.2, 1]
          }}
          className="relative z-0"
        >
          {renderPage()}
        </motion.div>
      </AnimatePresence>

      {/* Floating Action Button for mobile quick actions */}
      <FloatingActionButton />

      {/* Floating elements for visual appeal */}
      <div className="fixed bottom-8 right-8 pointer-events-none">
        <motion.div
          animate={{ 
            y: [0, -10, 0],
            rotate: [0, 5, -5, 0]
          }}
          transition={{ 
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="w-4 h-4 bg-gradient-to-br from-blue-400 to-purple-400 rounded-full opacity-20 blur-sm"
        />
      </div>
      <div className="fixed top-20 right-20 pointer-events-none">
        <motion.div
          animate={{ 
            y: [0, 15, 0],
            x: [0, 10, 0]
          }}
          transition={{ 
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2
          }}
          className="w-6 h-6 bg-gradient-to-br from-indigo-400 to-pink-400 rounded-full opacity-15 blur-sm"
        />
      </div>
    </div>
  )
}