import React from 'react'
import { PostCreation } from './PostCreation'
import { Post } from './Post'
import { useAppSelector } from '../hooks/redux'

export function Feed() {
  const { posts, loading } = useAppSelector((state) => state.posts)

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="animate-pulse">
          <div className="bg-muted rounded-lg h-32"></div>
        </div>
        {[...Array(3)].map((_, i) => (
          <div key={i} className="animate-pulse">
            <div className="bg-muted rounded-lg h-48"></div>
          </div>
        ))}
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <PostCreation />
      
      {posts.map((post) => (
        <Post
          key={post.id}
          id={post.id}
          author={post.author}
          content={post.content}
          image={post.image}
          timestamp={post.timestamp}
          likes={post.likes}
          comments={post.comments}
          shares={post.shares}
          liked={post.liked}
        />
      ))}
    </div>
  )
}