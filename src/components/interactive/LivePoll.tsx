import React, { useState } from 'react'
import { BarChart, Users, Clock, TrendingUp } from 'lucide-react'
import { Card, CardContent, CardHeader } from '../ui/card'
import { Button } from '../ui/button'
import { Badge } from '../ui/badge'
import { Progress } from '../ui/progress'
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar'
import { motion } from 'motion/react'

interface PollOption {
  id: string
  text: string
  votes: number
  voters: Array<{
    id: string
    name: string
    avatar: string
  }>
}

interface LivePollProps {
  id: string
  question: string
  options: PollOption[]
  totalVotes: number
  endsAt: string
  createdBy: {
    id: string
    name: string
    avatar: string
    title: string
  }
  onVote: (pollId: string, optionId: string) => void
}

export function LivePoll({ id, question, options, totalVotes, endsAt, createdBy, onVote }: LivePollProps) {
  const [selectedOption, setSelectedOption] = useState<string | null>(null)
  const [hasVoted, setHasVoted] = useState(false)

  const handleVote = (optionId: string) => {
    if (!hasVoted) {
      setSelectedOption(optionId)
      setHasVoted(true)
      onVote(id, optionId)
    }
  }

  const getTimeRemaining = () => {
    const end = new Date(endsAt)
    const now = new Date()
    const diff = end.getTime() - now.getTime()
    
    if (diff <= 0) return 'Ended'
    
    const hours = Math.floor(diff / (1000 * 60 * 60))
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60))
    
    if (hours > 0) return `${hours}h ${minutes}m left`
    return `${minutes}m left`
  }

  const getPercentage = (votes: number) => {
    return totalVotes > 0 ? Math.round((votes / totalVotes) * 100) : 0
  }

  const topOption = options.reduce((max, option) => 
    option.votes > max.votes ? option : max, options[0]
  )

  return (
    <Card className="overflow-hidden">
      <CardHeader className="pb-3">
        <div className="flex items-start space-x-3">
          <Avatar className="w-12 h-12">
            <AvatarImage src={createdBy.avatar} alt={createdBy.name} />
            <AvatarFallback className="bg-gradient-to-br from-blue-500 to-purple-600 text-white">
              {createdBy.name.charAt(0)}
            </AvatarFallback>
          </Avatar>
          <div className="flex-1">
            <div className="flex items-center space-x-2">
              <h4 className="font-semibold">{createdBy.name}</h4>
              <Badge className="bg-gradient-to-r from-purple-600 to-pink-600 text-white text-xs">
                LIVE POLL
              </Badge>
            </div>
            <p className="text-sm text-muted-foreground">{createdBy.title}</p>
            <div className="flex items-center space-x-4 mt-2 text-sm text-muted-foreground">
              <div className="flex items-center space-x-1">
                <Users className="w-4 h-4" />
                <span>{totalVotes} votes</span>
              </div>
              <div className="flex items-center space-x-1">
                <Clock className="w-4 h-4" />
                <span>{getTimeRemaining()}</span>
              </div>
            </div>
          </div>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-4">
        <div>
          <h3 className="font-semibold text-lg mb-4">{question}</h3>
          
          <div className="space-y-3">
            {options.map((option, index) => {
              const percentage = getPercentage(option.votes)
              const isSelected = selectedOption === option.id
              const isWinning = option.id === topOption.id && totalVotes > 0
              
              return (
                <motion.div
                  key={option.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Button
                    variant={isSelected ? "default" : "outline"}
                    className={`w-full p-4 h-auto relative overflow-hidden ${
                      hasVoted 
                        ? 'cursor-default' 
                        : 'hover:scale-[1.02] transition-transform'
                    } ${isWinning && hasVoted ? 'ring-2 ring-green-500' : ''}`}
                    onClick={() => handleVote(option.id)}
                    disabled={hasVoted}
                  >
                    {hasVoted && (
                      <div 
                        className={`absolute left-0 top-0 h-full transition-all duration-1000 ${
                          isWinning ? 'bg-green-100' : 'bg-blue-50'
                        }`}
                        style={{ width: `${percentage}%` }}
                      />
                    )}
                    
                    <div className="flex items-center justify-between w-full relative z-10">
                      <div className="flex items-center space-x-3">
                        <span className="font-medium">{option.text}</span>
                        {isWinning && hasVoted && (
                          <Badge className="bg-green-500 text-white text-xs">
                            <TrendingUp className="w-3 h-3 mr-1" />
                            Leading
                          </Badge>
                        )}
                      </div>
                      
                      {hasVoted && (
                        <div className="flex items-center space-x-2">
                          <span className="font-bold">{percentage}%</span>
                          <span className="text-sm text-muted-foreground">
                            ({option.votes})
                          </span>
                        </div>
                      )}
                    </div>
                  </Button>
                </motion.div>
              )
            })}
          </div>
        </div>

        {hasVoted && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="pt-4 border-t"
          >
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm font-medium">Recent voters</span>
              <span className="text-sm text-muted-foreground">{totalVotes} total</span>
            </div>
            
            <div className="flex items-center space-x-2">
              {topOption.voters.slice(0, 5).map((voter, idx) => (
                <Avatar key={voter.id} className="w-8 h-8 ring-2 ring-white">
                  <AvatarImage src={voter.avatar} alt={voter.name} />
                  <AvatarFallback className="text-xs bg-gradient-to-br from-blue-500 to-purple-600 text-white">
                    {voter.name.charAt(0)}
                  </AvatarFallback>
                </Avatar>
              ))}
              {topOption.voters.length > 5 && (
                <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center text-xs font-medium">
                  +{topOption.voters.length - 5}
                </div>
              )}
              {topOption.voters.length > 0 && (
                <span className="text-sm text-muted-foreground ml-2">
                  and others voted for "{topOption.text}"
                </span>
              )}
            </div>
          </motion.div>
        )}

        <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg p-3">
          <div className="flex items-center space-x-2 text-sm">
            <BarChart className="w-4 h-4 text-blue-600" />
            <span className="text-blue-800">
              {hasVoted 
                ? "Thank you for participating! Results update in real-time." 
                : "Cast your vote to see live results and join the discussion!"
              }
            </span>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}