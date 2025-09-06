import React, { useState } from 'react'
import { Image, Video, Calendar, FileText, Smile, MoreHorizontal } from 'lucide-react'
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar'
import { Button } from '../ui/button'
import { Textarea } from '../ui/textarea'
import { useAppSelector, useAppDispatch } from '../../hooks/redux'
import { addPost } from '../../store/slices/postsSlice'
import { motion } from 'motion/react'
import { toast } from 'sonner@2.0.3'

export function PostCreation() {
  const [content, setContent] = useState('')
  const [isExpanded, setIsExpanded] = useState(false)
  const { user } = useAppSelector((state) => state.auth)
  const dispatch = useAppDispatch()

  const handlePost = () => {
    if (content.trim() && user) {
      dispatch(addPost({
        content: content.trim(),
        author: {
          id: user.id,
          name: user.name,
          title: user.title,
          avatar: user.avatar
        }
      }))
      setContent('')
      setIsExpanded(false)
      toast.success('Post shared successfully!')
    }
  }

  const handleMediaAction = (type: string) => {
    switch(type) {
      case 'Photo':
        toast.info('Photo upload feature coming soon!')
        break
      case 'Video':
        toast.info('Video upload feature coming soon!')
        break
      case 'Event':
        toast.info('Event creation feature coming soon!')
        break
      case 'Article':
        toast.info('Article creation feature coming soon!')
        break
      default:
        break
    }
  }

  const handleEmojiClick = () => {
    toast.info('Emoji picker feature coming soon!')
  }

  const handleMoreOptions = () => {
    toast.info('More posting options coming soon!')
  }

  const mediaOptions = [
    { icon: Image, label: 'Photo', color: 'text-blue-600', bgColor: 'hover:bg-blue-50' },
    { icon: Video, label: 'Video', color: 'text-green-600', bgColor: 'hover:bg-green-50' },
    { icon: Calendar, label: 'Event', color: 'text-orange-600', bgColor: 'hover:bg-orange-50' },
    { icon: FileText, label: 'Article', color: 'text-purple-600', bgColor: 'hover:bg-purple-50' },
  ]

  if (!user) return null

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className="glass-elevated rounded-3xl overflow-hidden border border-white/30 shadow-xl hover:shadow-2xl transition-all duration-500">
        <div className="p-8 relative">
          {/* Gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-br from-blue-50/30 to-purple-50/30 opacity-50" />
          <div className="flex space-x-5 relative z-10">
            <motion.div
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <Avatar className="w-16 h-16 ring-3 ring-white/60 shadow-lg hover:ring-blue-400/50 transition-all duration-300">
                <AvatarImage src="https://images.unsplash.com/photo-1655249481446-25d575f1c054?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBoZWFkc2hvdCUyMHdvbWFufGVufDF8fHx8MTc1NjkxMjcwNHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral" alt={user.name} />
                <AvatarFallback className="gradient-primary text-white font-semibold text-xl">
                  {user.name.charAt(0)}
                </AvatarFallback>
              </Avatar>
            </motion.div>
            <div className="flex-1">
              <motion.div
                layout
                transition={{ duration: 0.2 }}
              >
                <Textarea
                  placeholder="Share your thoughts with your network..."
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  onFocus={() => setIsExpanded(true)}
                  className={`resize-none border-0 shadow-none p-4 focus-visible:ring-0 text-lg placeholder:text-gray-500 bg-white/50 backdrop-blur-sm rounded-2xl transition-all duration-300 hover:bg-white/70 focus:bg-white/90 ${
                    isExpanded ? 'min-h-[140px]' : 'min-h-[80px]'
                  }`}
                />
              </motion.div>
              
              {isExpanded && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.2 }}
                  className="mt-4"
                >
                  <div className="flex items-center space-x-3 mb-6">
                    <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                      <Button 
                        variant="ghost" 
                        size="sm" 
                        onClick={handleEmojiClick}
                        className="px-4 py-2 rounded-full text-gray-600 hover:text-blue-600 hover:bg-blue-50 transition-all duration-200"
                      >
                        <Smile className="w-5 h-5 mr-2" />
                        Add emoji
                      </Button>
                    </motion.div>
                    <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                      <Button 
                        variant="ghost" 
                        size="sm" 
                        onClick={handleMoreOptions}
                        className="px-4 py-2 rounded-full text-gray-600 hover:text-purple-600 hover:bg-purple-50 transition-all duration-200"
                      >
                        <MoreHorizontal className="w-5 h-5 mr-2" />
                        More options
                      </Button>
                    </motion.div>
                  </div>
                </motion.div>
              )}
            </div>
          </div>
          
          <div className="flex items-center justify-between mt-8 pt-6 border-t border-gray-100 relative z-10">
            <div className="flex space-x-3">
              {mediaOptions.map((option, index) => {
                const Icon = option.icon
                return (
                  <motion.div
                    key={option.label}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    whileHover={{ scale: 1.05, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Button 
                      variant="ghost" 
                      size="sm"
                      onClick={() => handleMediaAction(option.label)}
                      className={`flex items-center space-x-2 px-4 py-3 rounded-full font-medium ${option.color} ${option.bgColor} transition-all duration-200 hover:shadow-md`}
                    >
                      <Icon className="w-5 h-5" />
                      <span className="hidden sm:inline">{option.label}</span>
                    </Button>
                  </motion.div>
                )
              })}
            </div>
            
            <div className="flex items-center space-x-3">
              {isExpanded && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.2 }}
                >
                  <Button 
                    variant="outline"
                    onClick={() => {
                      setIsExpanded(false)
                      setContent('')
                    }}
                  >
                    Cancel
                  </Button>
                </motion.div>
              )}
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Button 
                  onClick={handlePost}
                  disabled={!content.trim()}
                  className="px-8 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Post
                </Button>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  )
}