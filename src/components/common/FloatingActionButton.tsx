import React, { useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { Plus, Edit3, Camera, Users, MessageCircle, X } from 'lucide-react'
import { Button } from '../ui/button'
import { toast } from 'sonner@2.0.3'

export function FloatingActionButton() {
  const [isOpen, setIsOpen] = useState(false)

  const actions = [
    {
      icon: Edit3,
      label: 'Create Post',
      color: 'bg-blue-500 hover:bg-blue-600',
      action: () => {
        toast.info('Quick post creation coming soon!')
        setIsOpen(false)
      }
    },
    {
      icon: Camera,
      label: 'Share Photo',
      color: 'bg-green-500 hover:bg-green-600',
      action: () => {
        toast.info('Photo sharing coming soon!')
        setIsOpen(false)
      }
    },
    {
      icon: Users,
      label: 'Connect',
      color: 'bg-purple-500 hover:bg-purple-600',
      action: () => {
        toast.info('Quick connect feature coming soon!')
        setIsOpen(false)
      }
    },
    {
      icon: MessageCircle,
      label: 'Message',
      color: 'bg-orange-500 hover:bg-orange-600',
      action: () => {
        toast.info('Quick messaging coming soon!')
        setIsOpen(false)
      }
    }
  ]

  return (
    <div className="fixed bottom-6 right-6 z-50 md:hidden">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute bottom-16 right-0 space-y-3"
          >
            {actions.map((action, index) => {
              const Icon = action.icon
              return (
                <motion.div
                  key={action.label}
                  initial={{ opacity: 0, scale: 0, x: 20 }}
                  animate={{ 
                    opacity: 1, 
                    scale: 1, 
                    x: 0,
                    transition: { delay: index * 0.1 }
                  }}
                  exit={{ 
                    opacity: 0, 
                    scale: 0, 
                    x: 20,
                    transition: { delay: (actions.length - index - 1) * 0.05 }
                  }}
                  className="flex items-center space-x-3"
                >
                  <motion.div
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="bg-white rounded-lg px-3 py-2 shadow-lg border border-gray-200"
                  >
                    <span className="text-sm font-medium text-gray-700 whitespace-nowrap">
                      {action.label}
                    </span>
                  </motion.div>
                  <Button
                    size="sm"
                    onClick={action.action}
                    className={`w-12 h-12 rounded-full shadow-lg ${action.color} text-white hover-lift`}
                  >
                    <Icon className="w-5 h-5" />
                  </Button>
                </motion.div>
              )
            })}
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
      >
        <Button
          size="lg"
          onClick={() => setIsOpen(!isOpen)}
          className={`w-14 h-14 rounded-full shadow-lg transition-all duration-300 ${
            isOpen 
              ? 'bg-red-500 hover:bg-red-600 rotate-45' 
              : 'gradient-primary hover:shadow-xl'
          } text-white hover-lift`}
        >
          {isOpen ? (
            <X className="w-6 h-6" />
          ) : (
            <Plus className="w-6 h-6" />
          )}
        </Button>
      </motion.div>
    </div>
  )
}