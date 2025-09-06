import React from 'react'
import { Heart, MessageCircle, Repeat2, Send, MoreHorizontal } from 'lucide-react'
import { Card, CardContent } from './ui/card'
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar'
import { Button } from './ui/button'
import { useAppDispatch } from '../hooks/redux'
import { toggleLike, incrementComments, incrementShares } from '../store/slices/postsSlice'
import { ImageWithFallback } from './figma/ImageWithFallback'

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
    if (diffInHours < 24) return `${diffInHours}h ago`
    return `${Math.floor(diffInHours / 24)}d ago`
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
    <Card>
      <CardContent className="p-6">
        {/* Post Header */}
        <div className="flex items-start justify-between mb-4">
          <div className="flex space-x-3">
            <Avatar className="w-12 h-12">
              <AvatarImage src={getAuthorImage(author.id)} alt={author.name} />
              <AvatarFallback>{author.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <div>
              <h4 className="font-medium">{author.name}</h4>
              <p className="text-sm text-muted-foreground">{author.title}</p>
              <p className="text-xs text-muted-foreground">{formatTimestamp(timestamp)}</p>
            </div>
          </div>
          <Button variant="ghost" size="sm" className="p-1">
            <MoreHorizontal className="w-4 h-4" />
          </Button>
        </div>

        {/* Post Content */}
        <div className="space-y-4">
          <p className="text-sm leading-relaxed">{content}</p>
          
          {image && (
            <div className="rounded-lg overflow-hidden">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1702047135360-e549c2e1f7df?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWNoJTIwc3RhcnR1cCUyMHdvcmtzcGFjZXxlbnwxfHx8fDE3NTY5NDk2MjV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Post image"
                className="w-full h-64 object-cover"
              />
            </div>
          )}
        </div>

        {/* Engagement Stats */}
        {(likes > 0 || comments > 0 || shares > 0) && (
          <div className="flex items-center justify-between py-3 border-t border-b mt-4">
            <div className="flex items-center space-x-4 text-sm text-muted-foreground">
              {likes > 0 && (
                <span className="flex items-center space-x-1">
                  <div className="w-4 h-4 bg-red-500 rounded-full flex items-center justify-center">
                    <Heart className="w-2.5 h-2.5 text-white fill-current" />
                  </div>
                  <span>{likes}</span>
                </span>
              )}
            </div>
            <div className="flex items-center space-x-4 text-sm text-muted-foreground">
              {comments > 0 && <span>{comments} comments</span>}
              {shares > 0 && <span>{shares} shares</span>}
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex items-center justify-between pt-2">
          <Button
            variant="ghost"
            size="sm"
            className={`flex items-center space-x-2 ${liked ? 'text-red-500' : 'text-muted-foreground'} hover:text-red-500`}
            onClick={handleLike}
          >
            <Heart className={`w-5 h-5 ${liked ? 'fill-current' : ''}`} />
            <span>Like</span>
          </Button>
          
          <Button
            variant="ghost"
            size="sm"
            className="flex items-center space-x-2 text-muted-foreground hover:text-blue-500"
            onClick={handleComment}
          >
            <MessageCircle className="w-5 h-5" />
            <span>Comment</span>
          </Button>
          
          <Button
            variant="ghost"
            size="sm"
            className="flex items-center space-x-2 text-muted-foreground hover:text-green-500"
            onClick={handleShare}
          >
            <Repeat2 className="w-5 h-5" />
            <span>Share</span>
          </Button>
          
          <Button
            variant="ghost"
            size="sm"
            className="flex items-center space-x-2 text-muted-foreground hover:text-purple-500"
          >
            <Send className="w-5 h-5" />
            <span>Send</span>
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}