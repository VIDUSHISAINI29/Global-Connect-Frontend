import React from 'react'
import { CareerInsights } from '../components/ai/CareerInsights'
import { ProfileAnalytics } from '../components/analytics/ProfileAnalytics'
import { motion } from 'motion/react'

export function InsightsPage() {
  return (
    <div className="container mx-auto px-4 py-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="space-y-8"
      >
        <CareerInsights />
        <ProfileAnalytics />
      </motion.div>
    </div>
  )
}