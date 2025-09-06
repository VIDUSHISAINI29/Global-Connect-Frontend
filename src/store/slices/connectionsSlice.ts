import { createSlice, PayloadAction } from '@reduxjs/toolkit'

interface Connection {
  id: string
  name: string
  title: string
  company: string
  avatar: string
  mutualConnections: number
}

interface ConnectionsState {
  connections: Connection[]
  suggestions: Connection[]
  loading: boolean
}

const mockConnections: Connection[] = [
  {
    id: '5',
    name: 'Jennifer Walsh',
    title: 'Frontend Developer',
    company: 'WebTech Solutions',
    avatar: '',
    mutualConnections: 12
  },
  {
    id: '6',
    name: 'Michael Brown',
    title: 'Data Scientist',
    company: 'AI Innovations',
    avatar: '',
    mutualConnections: 8
  },
  {
    id: '7',
    name: 'Lisa Zhang',
    title: 'Product Designer',
    company: 'CreativeSpace',
    avatar: '',
    mutualConnections: 15
  }
]

const mockSuggestions: Connection[] = [
  {
    id: '8',
    name: 'Robert Taylor',
    title: 'DevOps Engineer',
    company: 'CloudFirst Inc.',
    avatar: '',
    mutualConnections: 5
  },
  {
    id: '9',
    name: 'Emily Davis',
    title: 'Marketing Manager',
    company: 'Growth Partners',
    avatar: '',
    mutualConnections: 3
  }
]

const initialState: ConnectionsState = {
  connections: mockConnections,
  suggestions: mockSuggestions,
  loading: false
}

const connectionsSlice = createSlice({
  name: 'connections',
  initialState,
  reducers: {
    addConnection: (state, action: PayloadAction<Connection>) => {
      state.connections.push(action.payload)
      state.suggestions = state.suggestions.filter(s => s.id !== action.payload.id)
    },
    removeConnection: (state, action: PayloadAction<string>) => {
      state.connections = state.connections.filter(c => c.id !== action.payload)
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload
    }
  }
})

export const { addConnection, removeConnection, setLoading } = connectionsSlice.actions
export default connectionsSlice.reducer