import React from 'react'
import { MentorshipMatching } from '../components/learning/MentorshipMatching'
import { motion } from 'motion/react'

export function LearningPage() {
  const handleEndorse = (skillId: string) => {
    console.log('Endorsed skill:', skillId)
  }

  const handleAddSkill = () => {
    console.log('Add skill clicked')
  }

  return (
    <div className="container mx-auto px-4 py-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <MentorshipMatching />
      </motion.div>
    </div>
  )
}