import React, { useState } from 'react'
import { motion } from 'motion/react'
import { X, Camera, Upload, Plus, Trash2, Save, User, Building, MapPin, Mail, Link as LinkIcon, Award } from 'lucide-react'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '../ui/dialog'
import { Button } from '../ui/button'
import { Input } from '../ui/input'
import { Textarea } from '../ui/textarea'
import { Label } from '../ui/label'
import { Badge } from '../ui/badge'
import { Card } from '../ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs'
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar'
import { toast } from 'sonner@2.0.3'

interface ProfileEditModalProps {
  isOpen: boolean
  onClose: () => void
  user: any
  onSave: (profileData: any) => void
}

export function ProfileEditModal({ isOpen, onClose, user, onSave }: ProfileEditModalProps) {
  const [profileData, setProfileData] = useState({
    name: user?.name || '',
    title: user?.title || '',
    company: user?.company || '',
    location: user?.location || '',
    email: user?.email || '',
    phone: '+1 (555) 123-4567',
    website: 'linkedin.com/in/sarah-johnson',
    about: 'Passionate software engineer with 5+ years of experience building scalable web applications. I specialize in React, Node.js, and cloud technologies.',
    profileImage: user?.avatar || '',
    coverImage: '',
    skills: ['React', 'TypeScript', 'Node.js', 'Python', 'AWS', 'Docker', 'GraphQL', 'Next.js'],
    experience: [
      {
        id: 1,
        company: 'TechCorp Inc.',
        title: 'Senior Software Engineer',
        startDate: '2022-01',
        endDate: '',
        current: true,
        location: 'San Francisco, CA',
        description: 'Leading development of next-generation web applications using React and Node.js'
      }
    ],
    education: [
      {
        id: 1,
        school: 'Stanford University',
        degree: 'MS Computer Science',
        startDate: '2018-01',
        endDate: '2020-05',
        location: 'Stanford, CA'
      }
    ]
  })

  const [newSkill, setNewSkill] = useState('')
  const [activeTab, setActiveTab] = useState('basic')

  const handleInputChange = (field: string, value: string) => {
    setProfileData(prev => ({ ...prev, [field]: value }))
  }

  const handleAddSkill = () => {
    if (newSkill.trim() && !profileData.skills.includes(newSkill.trim())) {
      setProfileData(prev => ({
        ...prev,
        skills: [...prev.skills, newSkill.trim()]
      }))
      setNewSkill('')
    }
  }

  const handleRemoveSkill = (skillToRemove: string) => {
    setProfileData(prev => ({
      ...prev,
      skills: prev.skills.filter(skill => skill !== skillToRemove)
    }))
  }

  const handleAddExperience = () => {
    const newExp = {
      id: Date.now(),
      company: '',
      title: '',
      startDate: '',
      endDate: '',
      current: false,
      location: '',
      description: ''
    }
    setProfileData(prev => ({
      ...prev,
      experience: [...prev.experience, newExp]
    }))
  }

  const handleUpdateExperience = (id: number, field: string, value: any) => {
    setProfileData(prev => ({
      ...prev,
      experience: prev.experience.map(exp =>
        exp.id === id ? { ...exp, [field]: value } : exp
      )
    }))
  }

  const handleRemoveExperience = (id: number) => {
    setProfileData(prev => ({
      ...prev,
      experience: prev.experience.filter(exp => exp.id !== id)
    }))
  }

  const handleImageUpload = (type: 'profile' | 'cover') => {
    // Simulate image upload with mock URLs
    const mockImages = {
      profile: [
        'https://images.unsplash.com/photo-1560250097-0b93528c311a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBoZWFkc2hvdHxlbnwxfHx8fDE3NTcxMTM0OTZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
        'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080',
        'https://images.unsplash.com/photo-1494790108755-2616b29256a4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080'
      ],
      cover: [
        'https://images.unsplash.com/photo-1557804506-669a67965ba0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080',
        'https://images.unsplash.com/photo-1519389950473-47ba0277781c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080',
        'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080'
      ]
    }
    
    const randomImage = mockImages[type][Math.floor(Math.random() * mockImages[type].length)]
    
    if (type === 'profile') {
      setProfileData(prev => ({ ...prev, profileImage: randomImage }))
      toast.success('Profile image updated!')
    } else {
      setProfileData(prev => ({ ...prev, coverImage: randomImage }))
      toast.success('Cover image updated!')
    }
  }

  const handleSave = () => {
    onSave(profileData)
    toast.success('Profile updated successfully!')
    onClose()
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto glass-elevated">
        <DialogHeader>
          <DialogTitle className="text-2xl gradient-text">Edit Profile</DialogTitle>
        </DialogHeader>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-4 glass-card border-0">
            <TabsTrigger value="basic">Basic Info</TabsTrigger>
            <TabsTrigger value="skills">Skills</TabsTrigger>
            <TabsTrigger value="experience">Experience</TabsTrigger>
            <TabsTrigger value="images">Images</TabsTrigger>
          </TabsList>

          <TabsContent value="basic" className="space-y-6">
            <Card className="glass-card p-6">
              <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <User className="w-5 h-5" />
                Personal Information
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Full Name</Label>
                  <Input
                    id="name"
                    value={profileData.name}
                    onChange={(e) => handleInputChange('name', e.target.value)}
                    className="glass-card border-0"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="title">Professional Title</Label>
                  <Input
                    id="title"
                    value={profileData.title}
                    onChange={(e) => handleInputChange('title', e.target.value)}
                    className="glass-card border-0"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="company">Company</Label>
                  <Input
                    id="company"
                    value={profileData.company}
                    onChange={(e) => handleInputChange('company', e.target.value)}
                    className="glass-card border-0"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="location">Location</Label>
                  <Input
                    id="location"
                    value={profileData.location}
                    onChange={(e) => handleInputChange('location', e.target.value)}
                    className="glass-card border-0"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    value={profileData.email}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                    className="glass-card border-0"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone</Label>
                  <Input
                    id="phone"
                    value={profileData.phone}
                    onChange={(e) => handleInputChange('phone', e.target.value)}
                    className="glass-card border-0"
                  />
                </div>
              </div>
              <div className="space-y-2 mt-4">
                <Label htmlFor="website">Website/LinkedIn</Label>
                <Input
                  id="website"
                  value={profileData.website}
                  onChange={(e) => handleInputChange('website', e.target.value)}
                  className="glass-card border-0"
                />
              </div>
              <div className="space-y-2 mt-4">
                <Label htmlFor="about">About Me</Label>
                <Textarea
                  id="about"
                  value={profileData.about}
                  onChange={(e) => handleInputChange('about', e.target.value)}
                  rows={4}
                  className="glass-card border-0"
                />
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="skills" className="space-y-6">
            <Card className="glass-card p-6">
              <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <Award className="w-5 h-5" />
                Skills & Expertise
              </h3>
              <div className="space-y-4">
                <div className="flex gap-2">
                  <Input
                    placeholder="Add a skill..."
                    value={newSkill}
                    onChange={(e) => setNewSkill(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleAddSkill()}
                    className="glass-card border-0"
                  />
                  <Button onClick={handleAddSkill} className="gradient-primary">
                    <Plus className="w-4 h-4" />
                  </Button>
                </div>
                <div className="flex flex-wrap gap-3">
                  {profileData.skills.map((skill, index) => (
                    <motion.div
                      key={skill}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="flex items-center gap-2"
                    >
                      <Badge className="px-3 py-2 glass-card hover-lift">
                        {skill}
                        <button
                          onClick={() => handleRemoveSkill(skill)}
                          className="ml-2 hover:text-red-500 transition-colors"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </Badge>
                    </motion.div>
                  ))}
                </div>
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="experience" className="space-y-6">
            <Card className="glass-card p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold flex items-center gap-2">
                  <Building className="w-5 h-5" />
                  Work Experience
                </h3>
                <Button onClick={handleAddExperience} className="gradient-primary">
                  <Plus className="w-4 h-4 mr-2" />
                  Add Experience
                </Button>
              </div>
              <div className="space-y-6">
                {profileData.experience.map((exp, index) => (
                  <Card key={exp.id} className="glass-card p-4">
                    <div className="flex items-start justify-between mb-4">
                      <h4 className="font-semibold">Experience #{index + 1}</h4>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleRemoveExperience(exp.id)}
                        className="hover:text-red-500"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label>Job Title</Label>
                        <Input
                          value={exp.title}
                          onChange={(e) => handleUpdateExperience(exp.id, 'title', e.target.value)}
                          className="glass-card border-0"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label>Company</Label>
                        <Input
                          value={exp.company}
                          onChange={(e) => handleUpdateExperience(exp.id, 'company', e.target.value)}
                          className="glass-card border-0"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label>Start Date</Label>
                        <Input
                          type="month"
                          value={exp.startDate}
                          onChange={(e) => handleUpdateExperience(exp.id, 'startDate', e.target.value)}
                          className="glass-card border-0"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label>End Date</Label>
                        <Input
                          type="month"
                          value={exp.endDate}
                          disabled={exp.current}
                          onChange={(e) => handleUpdateExperience(exp.id, 'endDate', e.target.value)}
                          className="glass-card border-0"
                        />
                      </div>
                      <div className="md:col-span-2 space-y-2">
                        <Label>Location</Label>
                        <Input
                          value={exp.location}
                          onChange={(e) => handleUpdateExperience(exp.id, 'location', e.target.value)}
                          className="glass-card border-0"
                        />
                      </div>
                      <div className="md:col-span-2 space-y-2">
                        <Label>Description</Label>
                        <Textarea
                          value={exp.description}
                          onChange={(e) => handleUpdateExperience(exp.id, 'description', e.target.value)}
                          rows={3}
                          className="glass-card border-0"
                        />
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="images" className="space-y-6">
            <Card className="glass-card p-6">
              <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <Camera className="w-5 h-5" />
                Profile Images
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <Label>Profile Picture</Label>
                  <div className="flex flex-col items-center space-y-4">
                    <Avatar className="w-32 h-32">
                      <AvatarImage src={profileData.profileImage} />
                      <AvatarFallback className="gradient-primary text-white text-3xl">
                        {profileData.name?.charAt(0) || 'U'}
                      </AvatarFallback>
                    </Avatar>
                    <Button 
                      onClick={() => handleImageUpload('profile')} 
                      className="gradient-primary hover-lift"
                    >
                      <Upload className="w-4 h-4 mr-2" />
                      Update Profile Picture
                    </Button>
                  </div>
                </div>
                <div className="space-y-4">
                  <Label>Cover Photo</Label>
                  <div className="space-y-4">
                    <div className="h-32 rounded-lg bg-gradient-to-br from-blue-400 via-purple-500 to-pink-500 relative overflow-hidden">
                      {profileData.coverImage && (
                        <img 
                          src={profileData.coverImage} 
                          alt="Cover" 
                          className="w-full h-full object-cover"
                        />
                      )}
                    </div>
                    <Button 
                      onClick={() => handleImageUpload('cover')} 
                      className="gradient-primary hover-lift w-full"
                    >
                      <Upload className="w-4 h-4 mr-2" />
                      Update Cover Photo
                    </Button>
                  </div>
                </div>
              </div>
            </Card>
          </TabsContent>
        </Tabs>

        <div className="flex justify-end gap-4 mt-6 pt-6 border-t border-border">
          <Button variant="outline" onClick={onClose} className="glass-card border-0">
            Cancel
          </Button>
          <Button onClick={handleSave} className="gradient-primary hover-lift">
            <Save className="w-4 h-4 mr-2" />
            Save Changes
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}