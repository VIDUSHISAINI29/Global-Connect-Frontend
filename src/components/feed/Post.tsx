import React, { useState } from 'react'
import { Heart, MessageCircle, Repeat2, Send, MoreHorizontal, ThumbsUp, Bookmark } from 'lucide-react'
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar'
import { Button } from '../ui/button'
import { Badge } from '../ui/badge'
import { useAppDispatch } from '../../hooks/redux'
import { toggleLike, incrementComments, incrementShares } from '../../store/slices/postsSlice'
import { ImageWithFallback } from '../figma/ImageWithFallback'
import { motion } from 'motion/react'

interface PostProps {
  id: string
  author: {
    id: string
    name: string
    title: string
    avatar: string
  }
  content: string
  image?: string
  timestamp: string
  likes: number
  comments: number
  shares: number
  liked: boolean
}

export function Post({ id, author, content, image, timestamp, likes, comments, shares, liked }: PostProps) {
  const dispatch = useAppDispatch()
  const [isHovered, setIsHovered] = useState(false)

  const handleLike = () => {
    dispatch(toggleLike(id))
  }

  const handleComment = () => {
    dispatch(incrementComments(id))
  }

  const handleShare = () => {
    dispatch(incrementShares(id))
  }

  const formatTimestamp = (timestamp: string) => {
    const date = new Date(timestamp)
    const now = new Date()
    const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60))
    
    if (diffInHours < 1) return 'Just now'
    if (diffInHours < 24) return `${diffInHours}h`
    return `${Math.floor(diffInHours / 24)}d`
  }

  const profileImages = [
    "https://images.unsplash.com/photo-1719257751404-1dea075324bd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBoZWFkc2hvdCUyMG1hbnxlbnwxfHx8fDE3NTY5MjE5MDZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    "https://images.unsplash.com/photo-1676694047732-768cea5b66eb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBidXNpbmVzcyUyMHBlb3BsZSUyMGRpdmVyc2V8ZW58MXx8fHwxNzU2OTAxNTE1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    "https://images.unsplash.com/photo-1655249481446-25d575f1c054?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBoZWFkc2hvdCUyMHdvbWFufGVufDF8fHx8MTc1NjkxMjcwNHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
  ]

  const getAuthorImage = (authorId: string) => {
    const index = parseInt(authorId) % profileImages.length
    return profileImages[index]
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className="group"
    >
      <div className="glass-elevated rounded-3xl overflow-hidden hover:shadow-2xl hover:shadow-blue-500/10 transition-all duration-500 border border-white/30 hover:border-white/50">
        <div className="p-8 relative">
          {/* Subtle gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-blue-50/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          {/* Post Header */}
          <div className="flex items-start justify-between mb-6 relative z-10">
            <div className="flex space-x-4">
              <motion.div
                whileHover={{ scale: 1.05 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <Avatar className="w-14 h-14 ring-3 ring-white/50 shadow-lg hover:ring-blue-400/50 transition-all duration-300">
                  <AvatarImage src={getAuthorImage(author.id)} alt={author.name} />
                  <AvatarFallback className="gradient-primary text-white font-semibold">
                    {author.name.charAt(0)}
                  </AvatarFallback>
                </Avatar>
              </motion.div>
              <div className="flex-1">
                <div className="flex items-center space-x-3 mb-1">
                  <motion.h4 
                    className="font-semibold text-gray-800 hover:text-blue-600 cursor-pointer transition-colors"
                    whileHover={{ scale: 1.02 }}
                  >
                    {author.name}
                  </motion.h4>
                  <Badge className="bg-gradient-to-r from-blue-500 to-purple-500 text-white border-0 shadow-sm">
                    2nd
                  </Badge>
                  <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                </div>
                <p className="text-sm text-gray-600 font-medium mb-2">{author.title}</p>
                <div className="flex items-center space-x-2 text-xs text-gray-500">
                  <span className="bg-gray-100 px-2 py-1 rounded-full">
                    {formatTimestamp(timestamp)}
                  </span>
                  <span className="text-blue-500">🌐</span>
                  <span className="text-green-500">•</span>
                  <span className="text-gray-400">Public</span>
                </div>
              </div>
            </div>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: isHovered ? 1 : 0 }}
              transition={{ duration: 0.2 }}
            >
              <Button variant="ghost" size="sm" className="p-3 rounded-full hover:bg-white/60 backdrop-blur-sm">
                <MoreHorizontal className="w-5 h-5 text-gray-500" />
              </Button>
            </motion.div>
          </div>

          {/* Post Content */}
          <div className="space-y-6 relative z-10">
            <div className="text-base leading-relaxed text-gray-800">
              {content.split(' ').map((word, index) => {
                if (word.startsWith('#')) {
                  return (
                    <motion.span 
                      key={index} 
                      className="text-blue-600 hover:text-blue-700 cursor-pointer font-medium transition-colors"
                      whileHover={{ scale: 1.05 }}
                      style={{ display: 'inline-block' }}
                    >
                      {word}{' '}
                    </motion.span>
                  )
                }
                return <span key={index}>{word} </span>
              })}
            </div>
            
            {image && (
              <motion.div 
                className="rounded-2xl overflow-hidden bg-gradient-to-br from-blue-50 to-purple-50 shadow-lg relative group"
                whileHover={{ scale: 1.01, y: -2 }}
                transition={{ duration: 0.3, ease: [0.25, 0.25, 0, 1] }}
              >
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10" />
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1702047135360-e549c2e1f7df?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWNoJTIwc3RhcnR1cCUyMHdvcmtzcGFjZXxlbnwxfHx8fDE3NTY5NDk2MjV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Post image"
                  className="w-full h-72 object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </motion.div>
            )}
          </div>

          {/* Engagement Stats */}
          {(likes > 0 || comments > 0 || shares > 0) && (
            <div className="flex items-center justify-between py-4 mt-6 border-t border-gray-100 relative z-10">
              <div className="flex items-center space-x-4 text-sm">
                {likes > 0 && (
                  <motion.div 
                    className="flex items-center space-x-2 hover:text-blue-600 cursor-pointer transition-colors group"
                    whileHover={{ scale: 1.05 }}
                  >
                    <div className="flex -space-x-1">
                      <motion.div 
                        className="w-6 h-6 bg-gradient-to-r from-blue-500 to-blue-600 rounded-full flex items-center justify-center border-2 border-white shadow-sm"
                        whileHover={{ scale: 1.1, rotate: 15 }}
                      >
                        <ThumbsUp className="w-3 h-3 text-white fill-current" />
                      </motion.div>
                      <motion.div 
                        className="w-6 h-6 bg-gradient-to-r from-red-500 to-pink-500 rounded-full flex items-center justify-center border-2 border-white shadow-sm"
                        whileHover={{ scale: 1.1, rotate: -15 }}
                      >
                        <Heart className="w-3 h-3 text-white fill-current" />
                      </motion.div>
                      <motion.div 
                        className="w-6 h-6 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full flex items-center justify-center border-2 border-white shadow-sm"
                        whileHover={{ scale: 1.1, rotate: 15 }}
                      >
                        <span className="text-white text-xs">👏</span>
                      </motion.div>
                    </div>
                    <span className="font-medium text-gray-600 group-hover:text-blue-600">{likes}</span>
                  </motion.div>
                )}
              </div>
              <div className="flex items-center space-x-6 text-sm text-gray-500">
                {comments > 0 && (
                  <motion.span 
                    className="hover:text-blue-600 cursor-pointer transition-colors font-medium"
                    whileHover={{ scale: 1.05 }}
                  >
                    {comments} comments
                  </motion.span>
                )}
                {shares > 0 && (
                  <motion.span 
                    className="hover:text-blue-600 cursor-pointer transition-colors font-medium"
                    whileHover={{ scale: 1.05 }}
                  >
                    {shares} reposts
                  </motion.span>
                )}
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex items-center justify-between pt-4 border-t border-gray-50 relative z-10">
            <motion.div 
              whileTap={{ scale: 0.9 }}
              whileHover={{ scale: 1.05 }}
            >
              <Button
                variant="ghost"
                size="sm"
                className={`flex items-center space-x-2 px-4 py-3 rounded-full font-medium transition-all duration-200 ${
                  liked 
                    ? 'text-blue-600 bg-blue-50 hover:bg-blue-100 shadow-sm' 
                    : 'text-gray-600 hover:text-blue-600 hover:bg-blue-50'
                }`}
                onClick={handleLike}
              >
                <motion.div
                  animate={liked ? { scale: [1, 1.2, 1], rotate: [0, 15, -15, 0] } : {}}
                  transition={{ duration: 0.3 }}
                >
                  <ThumbsUp className={`w-5 h-5 ${liked ? 'fill-current' : ''}`} />
                </motion.div>
                <span>Like</span>
              </Button>
            </motion.div>
            
            <motion.div 
              whileTap={{ scale: 0.9 }}
              whileHover={{ scale: 1.05 }}
            >
              <Button
                variant="ghost"
                size="sm"
                className="flex items-center space-x-2 px-4 py-3 rounded-full font-medium text-gray-600 hover:text-green-600 hover:bg-green-50 transition-all duration-200"
                onClick={handleComment}
              >
                <MessageCircle className="w-5 h-5" />
                <span>Comment</span>
              </Button>
            </motion.div>
            
            <motion.div 
              whileTap={{ scale: 0.9 }}
              whileHover={{ scale: 1.05 }}
            >
              <Button
                variant="ghost"
                size="sm"
                className="flex items-center space-x-2 px-4 py-3 rounded-full font-medium text-gray-600 hover:text-yellow-600 hover:bg-yellow-50 transition-all duration-200"
                onClick={handleShare}
              >
                <motion.div
                  whileHover={{ rotate: 90 }}
                  transition={{ duration: 0.2 }}
                >
                  <Repeat2 className="w-5 h-5" />
                </motion.div>
                <span>Repost</span>
              </Button>
            </motion.div>
            
            <motion.div 
              whileTap={{ scale: 0.9 }}
              whileHover={{ scale: 1.05 }}
            >
              <Button
                variant="ghost"
                size="sm"
                className="flex items-center space-x-2 px-4 py-3 rounded-full font-medium text-gray-600 hover:text-purple-600 hover:bg-purple-50 transition-all duration-200"
              >
                <motion.div
                  whileHover={{ x: 3 }}
                  transition={{ duration: 0.2 }}
                >
                  <Send className="w-5 h-5" />
                </motion.div>
                <span>Send</span>
              </Button>
            </motion.div>

            <motion.div 
              whileTap={{ scale: 0.9 }}
              whileHover={{ scale: 1.05 }}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ 
                opacity: isHovered ? 1 : 0.7, 
                scale: isHovered ? 1 : 0.95 
              }}
              transition={{ duration: 0.2 }}
            >
              <Button
                variant="ghost"
                size="sm"
                className="p-3 rounded-full text-gray-500 hover:text-orange-600 hover:bg-orange-50 transition-all duration-200"
              >
                <Bookmark className="w-5 h-5" />
              </Button>
            </motion.div>
          </div>
        </div>
      </div>
    </motion.div>
  )
}