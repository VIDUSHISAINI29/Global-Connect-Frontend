import React, { useState } from 'react'
import { Plus, ThumbsUp, TrendingUp } from 'lucide-react'
import { Button } from '../ui/button'
import { Badge } from '../ui/badge'
import { Card, CardContent, CardHeader } from '../ui/card'
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar'
import { Progress } from '../ui/progress'
import { motion } from 'motion/react'

interface Skill {
  id: string
  name: string
  endorsements: number
  level: 'Beginner' | 'Intermediate' | 'Advanced' | 'Expert'
  growth: number // percentage growth this month
  endorsedBy: Array<{
    id: string
    name: string
    avatar: string
  }>
}

interface SkillEndorsementProps {
  skills: Skill[]
  onEndorse: (skillId: string) => void
  onAddSkill: () => void
}

const levelColors = {
  Beginner: 'bg-gray-100 text-gray-700',
  Intermediate: 'bg-blue-100 text-blue-700',
  Advanced: 'bg-purple-100 text-purple-700',
  Expert: 'bg-gradient-to-r from-yellow-400 to-orange-500 text-white'
}

const levelProgress = {
  Beginner: 25,
  Intermediate: 50,
  Advanced: 75,
  Expert: 100
}

export function SkillEndorsement({ skills, onEndorse, onAddSkill }: SkillEndorsementProps) {
  const [endorsedSkills, setEndorsedSkills] = useState<Set<string>>(new Set())

  const handleEndorse = (skillId: string) => {
    if (!endorsedSkills.has(skillId)) {
      setEndorsedSkills(prev => new Set(prev).add(skillId))
      onEndorse(skillId)
    }
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <h3 className="font-semibold">Skills & Endorsements</h3>
          <Button variant="outline" size="sm" onClick={onAddSkill}>
            <Plus className="w-4 h-4 mr-2" />
            Add Skill
          </Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {skills.map((skill, index) => (
          <motion.div
            key={skill.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="group"
          >
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center space-x-3">
                <h4 className="font-medium">{skill.name}</h4>
                <Badge className={`text-xs ${levelColors[skill.level]}`}>
                  {skill.level}
                </Badge>
                {skill.growth > 0 && (
                  <div className="flex items-center space-x-1 text-green-600">
                    <TrendingUp className="w-3 h-3" />
                    <span className="text-xs">+{skill.growth}%</span>
                  </div>
                )}
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-sm text-muted-foreground">
                  {skill.endorsements} endorsements
                </span>
                <motion.div whileTap={{ scale: 0.95 }}>
                  <Button
                    variant="ghost"
                    size="sm"
                    className={`p-1 ${
                      endorsedSkills.has(skill.id)
                        ? 'text-blue-600 bg-blue-50'
                        : 'hover:text-blue-600 hover:bg-blue-50'
                    }`}
                    onClick={() => handleEndorse(skill.id)}
                    disabled={endorsedSkills.has(skill.id)}
                  >
                    <ThumbsUp className={`w-4 h-4 ${
                      endorsedSkills.has(skill.id) ? 'fill-current' : ''
                    }`} />
                  </Button>
                </motion.div>
              </div>
            </div>
            
            <Progress 
              value={levelProgress[skill.level]} 
              className="h-2 mb-2"
            />
            
            <div className="flex items-center space-x-2">
              {skill.endorsedBy.slice(0, 3).map((endorser, idx) => (
                <Avatar key={endorser.id} className="w-6 h-6 ring-2 ring-white">
                  <AvatarImage src={endorser.avatar} alt={endorser.name} />
                  <AvatarFallback className="text-xs bg-gradient-to-br from-blue-500 to-purple-600 text-white">
                    {endorser.name.charAt(0)}
                  </AvatarFallback>
                </Avatar>
              ))}
              {skill.endorsedBy.length > 3 && (
                <span className="text-xs text-muted-foreground">
                  +{skill.endorsedBy.length - 3} more
                </span>
              )}
              {skill.endorsedBy.length > 0 && (
                <span className="text-xs text-muted-foreground">
                  endorsed by {skill.endorsedBy[0].name}
                  {skill.endorsedBy.length > 1 && ` and ${skill.endorsedBy.length - 1} others`}
                </span>
              )}
            </div>
          </motion.div>
        ))}
        
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          <Button 
            variant="outline" 
            className="w-full mt-4 border-dashed hover:bg-blue-50 hover:border-blue-300"
            onClick={onAddSkill}
          >
            <Plus className="w-4 h-4 mr-2" />
            Add more skills to showcase your expertise
          </Button>
        </motion.div>
      </CardContent>
    </Card>
  )
}