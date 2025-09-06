import React, { useState } from 'react'
import { Image, Video, Calendar, FileText } from 'lucide-react'
import { Card, CardContent } from './ui/card'
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar'
import { Button } from './ui/button'
import { Textarea } from './ui/textarea'
import { useAppSelector, useAppDispatch } from '../hooks/redux'
import { addPost } from '../store/slices/postsSlice'

export function PostCreation() {
  const [content, setContent] = useState('')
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
    }
  }

  if (!user) return null

  return (
    <Card>
      <CardContent className="p-4">
        <div className="flex space-x-3">
          <Avatar className="w-12 h-12">
            <AvatarImage src="https://images.unsplash.com/photo-1655249481446-25d575f1c054?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBoZWFkc2hvdCUyMHdvbWFufGVufDF8fHx8MTc1NjkxMjcwNHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral" alt={user.name} />
            <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
          </Avatar>
          <div className="flex-1">
            <Textarea
              placeholder="What's on your mind?"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              className="min-h-[80px] resize-none border-0 shadow-none p-0 focus-visible:ring-0 text-base"
            />
          </div>
        </div>
        
        <div className="flex items-center justify-between mt-4 pt-4 border-t">
          <div className="flex space-x-4">
            <Button variant="ghost" size="sm" className="flex items-center space-x-2 text-muted-foreground hover:text-foreground">
              <Image className="w-5 h-5" />
              <span className="hidden sm:inline">Photo</span>
            </Button>
            <Button variant="ghost" size="sm" className="flex items-center space-x-2 text-muted-foreground hover:text-foreground">
              <Video className="w-5 h-5" />
              <span className="hidden sm:inline">Video</span>
            </Button>
            <Button variant="ghost" size="sm" className="flex items-center space-x-2 text-muted-foreground hover:text-foreground">
              <Calendar className="w-5 h-5" />
              <span className="hidden sm:inline">Event</span>
            </Button>
            <Button variant="ghost" size="sm" className="flex items-center space-x-2 text-muted-foreground hover:text-foreground">
              <FileText className="w-5 h-5" />
              <span className="hidden sm:inline">Article</span>
            </Button>
          </div>
          
          <Button 
            onClick={handlePost}
            disabled={!content.trim()}
            className="px-6"
          >
            Post
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}