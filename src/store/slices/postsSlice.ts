import { createSlice, PayloadAction } from '@reduxjs/toolkit'

interface Author {
  id: string
  name: string
  title: string
  avatar: string
}

interface Post {
  id: string
  author: Author
  content: string
  image?: string
  timestamp: string
  likes: number
  comments: number
  shares: number
  liked: boolean
}

interface PostsState {
  posts: Post[]
  loading: boolean
}

const mockPosts: Post[] = [
  {
    id: '1',
    author: {
      id: '2',
      name: 'Alex Chen',
      title: 'Product Manager at StartupXYZ',
      avatar: ''
    },
    content: 'Excited to share that our team just launched a new feature that will revolutionize how developers collaborate. The journey from idea to implementation taught us so much about user-centered design. What features do you think are most important in developer tools?',
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
    likes: 24,
    comments: 8,
    shares: 3,
    liked: false
  },
  {
    id: '2',
    author: {
      id: '3',
      name: 'Maria Rodriguez',
      title: 'UX Designer at DesignStudio',
      avatar: ''
    },
    content: 'Just completed an amazing workshop on inclusive design practices. It\'s incredible how small changes in our design process can make such a big impact on accessibility. Here are my key takeaways...',
    image: '',
    timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(),
    likes: 47,
    comments: 12,
    shares: 7,
    liked: true
  },
  {
    id: '3',
    author: {
      id: '4',
      name: 'David Kumar',
      title: 'Engineering Manager at TechGiant',
      avatar: ''
    },
    content: 'Reflecting on 5 years in tech leadership. The most important lesson I\'ve learned: great products are built by empowered teams, not individual heroes. Investing in your team\'s growth is the best investment you can make.',
    timestamp: new Date(Date.now() - 8 * 60 * 60 * 1000).toISOString(),
    likes: 156,
    comments: 23,
    shares: 15,
    liked: false
  }
]

const initialState: PostsState = {
  posts: mockPosts,
  loading: false
}

const postsSlice = createSlice({
  name: 'posts',
  initialState,
  reducers: {
    addPost: (state, action: PayloadAction<Omit<Post, 'id' | 'timestamp' | 'likes' | 'comments' | 'shares' | 'liked'>>) => {
      const newPost: Post = {
        ...action.payload,
        id: Date.now().toString(),
        timestamp: new Date().toISOString(),
        likes: 0,
        comments: 0,
        shares: 0,
        liked: false
      }
      state.posts.unshift(newPost)
    },
    toggleLike: (state, action: PayloadAction<string>) => {
      const post = state.posts.find(p => p.id === action.payload)
      if (post) {
        post.liked = !post.liked
        post.likes = post.liked ? post.likes + 1 : post.likes - 1
      }
    },
    incrementComments: (state, action: PayloadAction<string>) => {
      const post = state.posts.find(p => p.id === action.payload)
      if (post) {
        post.comments += 1
      }
    },
    incrementShares: (state, action: PayloadAction<string>) => {
      const post = state.posts.find(p => p.id === action.payload)
      if (post) {
        post.shares += 1
      }
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload
    }
  }
})

export const { addPost, toggleLike, incrementComments, incrementShares, setLoading } = postsSlice.actions
export default postsSlice.reducer