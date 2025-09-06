import React, { useState, useEffect } from 'react'
import { X, ChevronLeft, ChevronRight, Play, Pause, Heart, MessageCircle } from 'lucide-react'
import { Button } from '../ui/button'
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar'
import { Progress } from '../ui/progress'
import { motion, AnimatePresence } from 'motion/react'

interface Story {
  id: string
  author: {
    id: string
    name: string
    avatar: string
    title: string
  }
  content: {
    type: 'image' | 'video' | 'text'
    url?: string
    text?: string
    backgroundColor?: string
  }
  timestamp: string
  views: number
  reactions: number
  isViewed: boolean
}

interface StoryViewerProps {
  stories: Story[]
  initialStoryIndex: number
  onClose: () => void
  onStoryChange: (index: number) => void
}

export function StoryViewer({ stories, initialStoryIndex, onClose, onStoryChange }: StoryViewerProps) {
  const [currentIndex, setCurrentIndex] = useState(initialStoryIndex)
  const [progress, setProgress] = useState(0)
  const [isPaused, setIsPaused] = useState(false)
  const [hasReacted, setHasReacted] = useState(false)

  const currentStory = stories[currentIndex]
  const storyDuration = 5000 // 5 seconds per story

  useEffect(() => {
    if (isPaused) return

    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          // Move to next story
          if (currentIndex < stories.length - 1) {
            setCurrentIndex(currentIndex + 1)
            onStoryChange(currentIndex + 1)
            return 0
          } else {
            // Close viewer when all stories are done
            onClose()
            return 100
          }
        }
        return prev + (100 / (storyDuration / 100))
      })
    }, 100)

    return () => clearInterval(interval)
  }, [currentIndex, isPaused, stories.length, onClose, onStoryChange])

  const goToPrevious = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1)
      onStoryChange(currentIndex - 1)
      setProgress(0)
    }
  }

  const goToNext = () => {
    if (currentIndex < stories.length - 1) {
      setCurrentIndex(currentIndex + 1)
      onStoryChange(currentIndex + 1)
      setProgress(0)
    } else {
      onClose()
    }
  }

  const handleReaction = () => {
    setHasReacted(true)
    setTimeout(() => setHasReacted(false), 1000)
  }

  const renderStoryContent = () => {
    const { content } = currentStory

    switch (content.type) {
      case 'image':
        return (
          <div className="relative w-full h-full flex items-center justify-center">
            <img
              src={content.url}
              alt="Story content"
              className="max-w-full max-h-full object-contain rounded-lg"
            />
          </div>
        )
      case 'text':
        return (
          <div 
            className="w-full h-full flex items-center justify-center p-8 rounded-lg"
            style={{ backgroundColor: content.backgroundColor || '#3b82f6' }}
          >
            <p className="text-white text-2xl font-bold text-center leading-relaxed">
              {content.text}
            </p>
          </div>
        )
      case 'video':
        return (
          <div className="relative w-full h-full flex items-center justify-center">
            <video
              src={content.url}
              className="max-w-full max-h-full object-contain rounded-lg"
              autoPlay
              muted
              loop
            />
          </div>
        )
      default:
        return null
    }
  }

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 bg-black bg-opacity-90 flex items-center justify-center"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          className="relative w-full max-w-md h-full max-h-[80vh] bg-black rounded-2xl overflow-hidden"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Progress bars */}
          <div className="absolute top-4 left-4 right-4 z-20 flex space-x-1">
            {stories.map((_, index) => (
              <div key={index} className="flex-1 h-1 bg-white/30 rounded-full overflow-hidden">
                <div
                  className="h-full bg-white transition-all duration-100 ease-linear"
                  style={{
                    width: index < currentIndex ? '100%' : index === currentIndex ? `${progress}%` : '0%'
                  }}
                />
              </div>
            ))}
          </div>

          {/* Header */}
          <div className="absolute top-6 left-4 right-4 z-20 flex items-center justify-between mt-6">
            <div className="flex items-center space-x-3">
              <Avatar className="w-10 h-10 ring-2 ring-white">
                <AvatarImage src={currentStory.author.avatar} alt={currentStory.author.name} />
                <AvatarFallback className="bg-gradient-to-br from-blue-500 to-purple-600 text-white">
                  {currentStory.author.name.charAt(0)}
                </AvatarFallback>
              </Avatar>
              <div>
                <p className="text-white font-semibold text-sm">{currentStory.author.name}</p>
                <p className="text-white/70 text-xs">
                  {new Date(currentStory.timestamp).toLocaleTimeString([], { 
                    hour: '2-digit', 
                    minute: '2-digit' 
                  })}
                </p>
              </div>
            </div>
            <Button
              variant="ghost"
              size="sm"
              className="text-white hover:bg-white/20"
              onClick={onClose}
            >
              <X className="w-5 h-5" />
            </Button>
          </div>

          {/* Story content */}
          <div 
            className="w-full h-full flex items-center justify-center p-4 pt-20 pb-16"
            onClick={(e) => {
              e.stopPropagation()
              setIsPaused(!isPaused)
            }}
          >
            {renderStoryContent()}
          </div>

          {/* Navigation */}
          <div className="absolute inset-y-0 left-0 w-1/3 flex items-center justify-start pl-4">
            {currentIndex > 0 && (
              <Button
                variant="ghost"
                size="sm"
                className="text-white/70 hover:text-white hover:bg-white/20"
                onClick={goToPrevious}
              >
                <ChevronLeft className="w-6 h-6" />
              </Button>
            )}
          </div>
          <div className="absolute inset-y-0 right-0 w-1/3 flex items-center justify-end pr-4">
            <Button
              variant="ghost"
              size="sm"
              className="text-white/70 hover:text-white hover:bg-white/20"
              onClick={goToNext}
            >
              <ChevronRight className="w-6 h-6" />
            </Button>
          </div>

          {/* Bottom actions */}
          <div className="absolute bottom-4 left-4 right-4 z-20">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2 text-white/70 text-sm">
                <span>{currentStory.views} views</span>
                <span>•</span>
                <span>{currentStory.reactions} reactions</span>
              </div>
              <div className="flex items-center space-x-2">
                <motion.div
                  whileTap={{ scale: 0.8 }}
                  animate={hasReacted ? { scale: [1, 1.3, 1] } : {}}
                >
                  <Button
                    variant="ghost"
                    size="sm"
                    className={`text-white hover:bg-white/20 ${hasReacted ? 'text-red-500' : ''}`}
                    onClick={handleReaction}
                  >
                    <Heart className={`w-5 h-5 ${hasReacted ? 'fill-current' : ''}`} />
                  </Button>
                </motion.div>
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-white hover:bg-white/20"
                >
                  <MessageCircle className="w-5 h-5" />
                </Button>
              </div>
            </div>
          </div>

          {/* Pause indicator */}
          {isPaused && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="absolute inset-0 flex items-center justify-center bg-black/30"
            >
              <div className="bg-white/20 rounded-full p-4">
                <Pause className="w-8 h-8 text-white" />
              </div>
            </motion.div>
          )}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}