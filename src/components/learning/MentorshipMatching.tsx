import React, { useState } from 'react'
import { Users, Star, MapPin, Calendar, MessageSquare, Heart, Award, BookOpen } from 'lucide-react'
import { Card, CardContent, CardHeader } from '../ui/card'
import { Button } from '../ui/button'
import { Badge } from '../ui/badge'
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs'
import { Progress } from '../ui/progress'
import { motion } from 'motion/react'

interface Mentor {
  id: string
  name: string
  title: string
  company: string
  avatar: string
  location: string
  rating: number
  reviewCount: number
  specialties: string[]
  experience: number
  languages: string[]
  hourlyRate?: number
  availability: 'Available' | 'Busy' | 'Booked'
  matchScore: number
  bio: string
  achievements: string[]
  responseTime: string
}

const mockMentors: Mentor[] = [
  {
    id: '1',
    name: 'Sarah Chen',
    title: 'Senior Product Manager',
    company: 'Google',
    avatar: '',
    location: 'San Francisco, CA',
    rating: 4.9,
    reviewCount: 127,
    specialties: ['Product Strategy', 'User Research', 'Data Analysis'],
    experience: 8,
    languages: ['English', 'Mandarin'],
    hourlyRate: 150,
    availability: 'Available',
    matchScore: 95,
    bio: 'Passionate about building products that solve real problems. I love helping early-career professionals navigate the PM landscape.',
    achievements: ['Launched 3 successful products', '100M+ users impacted', 'TEDx Speaker'],
    responseTime: '< 2 hours'
  },
  {
    id: '2',
    name: 'Michael Rodriguez',
    title: 'Engineering Director',
    company: 'Microsoft',
    avatar: '',
    location: 'Seattle, WA',
    rating: 4.8,
    reviewCount: 89,
    specialties: ['Technical Leadership', 'System Design', 'Career Growth'],
    experience: 12,
    languages: ['English', 'Spanish'],
    availability: 'Busy',
    matchScore: 88,
    bio: 'Building scalable systems and teams. Committed to diversity in tech and helping underrepresented engineers thrive.',
    achievements: ['Scaled team from 5 to 50', 'Open source contributor', 'Diversity advocate'],
    responseTime: '< 4 hours'
  },
  {
    id: '3',
    name: 'Dr. Aisha Patel',
    title: 'VP of Data Science',
    company: 'Netflix',
    avatar: '',
    location: 'Los Angeles, CA',
    rating: 5.0,
    reviewCount: 156,
    specialties: ['Machine Learning', 'Data Strategy', 'PhD Mentoring'],
    experience: 15,
    languages: ['English', 'Hindi', 'French'],
    availability: 'Available',
    matchScore: 92,
    bio: 'AI/ML expert with a passion for education. I specialize in helping data scientists transition into leadership roles.',
    achievements: ['20+ research papers', 'ML patents holder', 'Stanford adjunct professor'],
    responseTime: '< 1 hour'
  }
]

export function MentorshipMatching() {
  const [selectedTab, setSelectedTab] = useState('recommended')
  const [favorites, setFavorites] = useState<Set<string>>(new Set())

  const toggleFavorite = (mentorId: string) => {
    setFavorites(prev => {
      const newFavorites = new Set(prev)
      if (newFavorites.has(mentorId)) {
        newFavorites.delete(mentorId)
      } else {
        newFavorites.add(mentorId)
      }
      return newFavorites
    })
  }

  const getAvailabilityColor = (availability: string) => {
    switch (availability) {
      case 'Available': return 'bg-green-100 text-green-800'
      case 'Busy': return 'bg-yellow-100 text-yellow-800'
      case 'Booked': return 'bg-red-100 text-red-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const MentorCard = ({ mentor }: { mentor: Mentor }) => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.02 }}
      transition={{ duration: 0.2 }}
    >
      <Card className="overflow-hidden hover:shadow-lg transition-shadow">
        <CardHeader className="pb-3">
          <div className="flex items-start justify-between">
            <div className="flex space-x-4">
              <Avatar className="w-16 h-16 ring-2 ring-blue-600/20">
                <AvatarImage src={mentor.avatar} alt={mentor.name} />
                <AvatarFallback className="bg-gradient-to-br from-blue-500 to-purple-600 text-white text-lg">
                  {mentor.name.charAt(0)}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <div className="flex items-center space-x-2 mb-1">
                  <h3 className="font-semibold text-lg">{mentor.name}</h3>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="p-1 hover:bg-pink-50"
                    onClick={() => toggleFavorite(mentor.id)}
                  >
                    <Heart 
                      className={`w-4 h-4 ${
                        favorites.has(mentor.id) 
                          ? 'fill-pink-500 text-pink-500' 
                          : 'text-gray-400 hover:text-pink-500'
                      }`} 
                    />
                  </Button>
                </div>
                <p className="text-muted-foreground">{mentor.title}</p>
                <p className="text-sm font-medium text-blue-600">{mentor.company}</p>
                <div className="flex items-center space-x-3 mt-2">
                  <div className="flex items-center space-x-1">
                    <Star className="w-4 h-4 text-yellow-500 fill-current" />
                    <span className="font-medium">{mentor.rating}</span>
                    <span className="text-sm text-muted-foreground">({mentor.reviewCount})</span>
                  </div>
                  <div className="flex items-center space-x-1 text-sm text-muted-foreground">
                    <MapPin className="w-3 h-3" />
                    <span>{mentor.location}</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="text-right">
              <div className="flex items-center space-x-2 mb-2">
                <Badge className="bg-gradient-to-r from-green-500 to-blue-500 text-white">
                  {mentor.matchScore}% match
                </Badge>
                <Badge className={getAvailabilityColor(mentor.availability)}>
                  {mentor.availability}
                </Badge>
              </div>
              {mentor.hourlyRate && (
                <p className="text-lg font-bold">${mentor.hourlyRate}/hr</p>
              )}
            </div>
          </div>
        </CardHeader>
        
        <CardContent className="space-y-4">
          <p className="text-sm text-muted-foreground leading-relaxed">
            {mentor.bio}
          </p>
          
          <div>
            <h4 className="font-medium mb-2">Specialties</h4>
            <div className="flex flex-wrap gap-2">
              {mentor.specialties.map(specialty => (
                <Badge key={specialty} variant="secondary" className="bg-blue-50 text-blue-700">
                  {specialty}
                </Badge>
              ))}
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <span className="text-muted-foreground">Experience:</span>
              <span className="ml-2 font-medium">{mentor.experience} years</span>
            </div>
            <div>
              <span className="text-muted-foreground">Response time:</span>
              <span className="ml-2 font-medium text-green-600">{mentor.responseTime}</span>
            </div>
          </div>
          
          <div>
            <h4 className="font-medium mb-2">Key Achievements</h4>
            <ul className="space-y-1">
              {mentor.achievements.map((achievement, index) => (
                <li key={index} className="flex items-center space-x-2 text-sm">
                  <Award className="w-3 h-3 text-yellow-600" />
                  <span>{achievement}</span>
                </li>
              ))}
            </ul>
          </div>
          
          <div className="flex space-x-2 pt-2">
            <Button className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
              <Calendar className="w-4 h-4 mr-2" />
              Book Session
            </Button>
            <Button variant="outline" className="flex-1">
              <MessageSquare className="w-4 h-4 mr-2" />
              Message
            </Button>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 to-blue-600 rounded-2xl p-8 text-white">
        <h1 className="text-3xl font-bold mb-2">Find Your Perfect Mentor</h1>
        <p className="text-blue-100">Connect with industry experts who can accelerate your career growth</p>
        <div className="flex items-center space-x-6 mt-6">
          <div className="flex items-center space-x-2">
            <Users className="w-5 h-5" />
            <span className="font-medium">2,500+ Mentors</span>
          </div>
          <div className="flex items-center space-x-2">
            <BookOpen className="w-5 h-5" />
            <span className="font-medium">50+ Industries</span>
          </div>
          <div className="flex items-center space-x-2">
            <Star className="w-5 h-5" />
            <span className="font-medium">4.8 Avg Rating</span>
          </div>
        </div>
      </div>

      <Tabs value={selectedTab} onValueChange={setSelectedTab}>
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="recommended">Recommended</TabsTrigger>
          <TabsTrigger value="popular">Most Popular</TabsTrigger>
          <TabsTrigger value="available">Available Now</TabsTrigger>
          <TabsTrigger value="favorites">Favorites ({favorites.size})</TabsTrigger>
        </TabsList>
        
        <TabsContent value="recommended" className="space-y-6">
          <div className="bg-blue-50 rounded-xl p-4">
            <h3 className="font-semibold mb-2 text-blue-900">✨ AI-Powered Matching</h3>
            <p className="text-sm text-blue-800">
              These mentors are carefully selected based on your profile, goals, and career interests.
            </p>
          </div>
          <div className="grid gap-6">
            {mockMentors.map(mentor => (
              <MentorCard key={mentor.id} mentor={mentor} />
            ))}
          </div>
        </TabsContent>
        
        <TabsContent value="popular" className="space-y-6">
          <div className="grid gap-6">
            {mockMentors
              .sort((a, b) => b.reviewCount - a.reviewCount)
              .map(mentor => (
                <MentorCard key={mentor.id} mentor={mentor} />
              ))}
          </div>
        </TabsContent>
        
        <TabsContent value="available" className="space-y-6">
          <div className="grid gap-6">
            {mockMentors
              .filter(mentor => mentor.availability === 'Available')
              .map(mentor => (
                <MentorCard key={mentor.id} mentor={mentor} />
              ))}
          </div>
        </TabsContent>
        
        <TabsContent value="favorites" className="space-y-6">
          {favorites.size === 0 ? (
            <div className="text-center py-12">
              <Heart className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-muted-foreground mb-2">No favorites yet</h3>
              <p className="text-muted-foreground">
                Browse mentors and click the heart icon to add them to your favorites
              </p>
            </div>
          ) : (
            <div className="grid gap-6">
              {mockMentors
                .filter(mentor => favorites.has(mentor.id))
                .map(mentor => (
                  <MentorCard key={mentor.id} mentor={mentor} />
                ))}
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  )
}