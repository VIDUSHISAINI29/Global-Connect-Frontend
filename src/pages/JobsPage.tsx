import React, { useState } from 'react'
import { Search, MapPin, Briefcase, Clock, Bookmark, ExternalLink, Filter, Star, TrendingUp, Building2, DollarSign } from 'lucide-react'
import { Card, CardContent, CardHeader } from '../components/ui/card'
import { Button } from '../components/ui/button'
import { Input } from '../components/ui/input'
import { Badge } from '../components/ui/badge'
import { Separator } from '../components/ui/separator'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select'
import { JobApplicationModal } from '../components/jobs/JobApplicationModal'
import { useAppSelector } from '../hooks/redux'
import { toast } from 'sonner@2.0.3'

interface Job {
  id: string
  title: string
  company: string
  location: string
  type: 'Full-time' | 'Part-time' | 'Contract' | 'Remote'
  salary: string
  postedTime: string
  description: string
  requirements: string[]
  companyLogo: string
  saved: boolean
  featured?: boolean
  urgent?: boolean
  remote?: boolean
  benefits?: string[]
  companySize?: string
  industry?: string
}

const mockJobs: Job[] = [
  {
    id: '1',
    title: 'Senior Frontend Developer',
    company: 'TechCorp Inc.',
    location: 'San Francisco, CA',
    type: 'Full-time',
    salary: '$120k - $160k',
    postedTime: '2 days ago',
    description: 'Join our dynamic team to build cutting-edge web applications using React, TypeScript, and modern development practices.',
    requirements: ['React', 'TypeScript', 'GraphQL', '5+ years experience'],
    companyLogo: '',
    saved: false,
    featured: true,
    benefits: ['Health Insurance', '401k', 'Remote Work', 'Flexible Hours'],
    companySize: '500-1000',
    industry: 'Technology'
  },
  {
    id: '2',
    title: 'Product Manager',
    company: 'StartupXYZ',
    location: 'Remote',
    type: 'Remote',
    salary: '$100k - $140k',
    postedTime: '1 week ago',
    description: 'Lead product strategy and development for our innovative SaaS platform. Work closely with engineering and design teams.',
    requirements: ['Product Strategy', 'Agile', 'Analytics', '3+ years experience'],
    companyLogo: '',
    saved: true,
    remote: true,
    benefits: ['Equity', 'Unlimited PTO', 'Learning Budget'],
    companySize: '50-100',
    industry: 'SaaS'
  },
  {
    id: '3',
    title: 'UX Designer',
    company: 'DesignStudio',
    location: 'New York, NY',
    type: 'Full-time',
    salary: '$90k - $120k',
    postedTime: '3 days ago',
    description: 'Create intuitive and beautiful user experiences for web and mobile applications. Collaborate with cross-functional teams.',
    requirements: ['Figma', 'User Research', 'Prototyping', '4+ years experience'],
    companyLogo: '',
    saved: false,
    benefits: ['Creative Freedom', 'Design Tools Budget', 'Conference Attendance'],
    companySize: '10-50',
    industry: 'Design'
  },
  {
    id: '4',
    title: 'DevOps Engineer',
    company: 'CloudTech Solutions',
    location: 'Austin, TX',
    type: 'Full-time',
    salary: '$110k - $150k',
    postedTime: '1 day ago',
    description: 'Build and maintain scalable cloud infrastructure. Work with containerization, CI/CD pipelines, and monitoring systems.',
    requirements: ['AWS', 'Docker', 'Kubernetes', 'Terraform', '4+ years experience'],
    companyLogo: '',
    saved: false,
    urgent: true,
    benefits: ['Stock Options', 'Health Insurance', 'Gym Membership'],
    companySize: '200-500',
    industry: 'Cloud Computing'
  },
  {
    id: '5',
    title: 'Data Scientist',
    company: 'AI Innovations',
    location: 'Seattle, WA',
    type: 'Full-time',
    salary: '$130k - $180k',
    postedTime: '4 days ago',
    description: 'Develop machine learning models and extract insights from large datasets. Work on cutting-edge AI projects.',
    requirements: ['Python', 'Machine Learning', 'SQL', 'Statistics', '3+ years experience'],
    companyLogo: '',
    saved: false,
    featured: true,
    benefits: ['Research Time', 'Conference Budget', 'Top-tier Hardware'],
    companySize: '100-200',
    industry: 'Artificial Intelligence'
  },
  {
    id: '6',
    title: 'Mobile App Developer',
    company: 'AppCraft Studios',
    location: 'Remote',
    type: 'Contract',
    salary: '$80k - $120k',
    postedTime: '5 days ago',
    description: 'Develop native iOS and Android applications with focus on performance and user experience.',
    requirements: ['React Native', 'iOS', 'Android', 'API Integration', '3+ years experience'],
    companyLogo: '',
    saved: true,
    remote: true,
    benefits: ['Flexible Schedule', 'Project Bonuses', 'Equipment Provided'],
    companySize: '20-50',
    industry: 'Mobile Apps'
  }
]

export function JobsPage() {
  const { user } = useAppSelector((state) => state.auth)
  const [jobs] = useState<Job[]>(mockJobs)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedJob, setSelectedJob] = useState<Job | null>(jobs[0])
  const [isApplicationModalOpen, setIsApplicationModalOpen] = useState(false)
  const [filterType, setFilterType] = useState('all')
  const [filterLocation, setFilterLocation] = useState('all')
  const [savedJobs, setSavedJobs] = useState<Set<string>>(new Set(['2', '6']))

  const filteredJobs = jobs.filter(job => {
    const matchesSearch = 
      job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      job.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
      job.location.toLowerCase().includes(searchTerm.toLowerCase())
    
    const matchesType = filterType === 'all' || 
      (filterType === 'remote' && job.remote) ||
      (filterType === 'featured' && job.featured) ||
      (filterType === 'urgent' && job.urgent) ||
      job.type.toLowerCase() === filterType.toLowerCase()
    
    const matchesLocation = filterLocation === 'all' || 
      job.location.toLowerCase().includes(filterLocation.toLowerCase())
    
    return matchesSearch && matchesType && matchesLocation
  })

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'Remote': return 'bg-green-100 text-green-800'
      case 'Full-time': return 'bg-blue-100 text-blue-800'
      case 'Part-time': return 'bg-purple-100 text-purple-800'
      case 'Contract': return 'bg-orange-100 text-orange-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const handleSaveJob = (jobId: string) => {
    setSavedJobs(prev => {
      const newSaved = new Set(prev)
      if (newSaved.has(jobId)) {
        newSaved.delete(jobId)
        toast.success('Job removed from saved!')
      } else {
        newSaved.add(jobId)
        toast.success('Job saved successfully!')
      }
      return newSaved
    })
  }

  const handleApplyToJob = () => {
    setIsApplicationModalOpen(true)
  }

  return (
    <div className="container mx-auto px-4 py-6">
      <div className="space-y-6">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 text-white">
          <h1 className="text-3xl font-bold mb-2">Find Your Dream Job</h1>
          <p className="text-blue-100">Discover opportunities that match your skills and aspirations</p>
          
          {/* Search Bar */}
          <div className="flex space-x-4 mt-6">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <Input
                type="text"
                placeholder="Search jobs, companies, or skills..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 bg-white/10 border-white/20 text-white placeholder:text-blue-100 focus:ring-white/50"
              />
            </div>
            <div className="flex space-x-2">
              <Select value={filterType} onValueChange={setFilterType}>
                <SelectTrigger className="w-36 bg-white/10 border-white/20 text-white">
                  <SelectValue placeholder="Job Type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Types</SelectItem>
                  <SelectItem value="full-time">Full-time</SelectItem>
                  <SelectItem value="part-time">Part-time</SelectItem>
                  <SelectItem value="contract">Contract</SelectItem>
                  <SelectItem value="remote">Remote</SelectItem>
                  <SelectItem value="featured">Featured</SelectItem>
                  <SelectItem value="urgent">Urgent</SelectItem>
                </SelectContent>
              </Select>
              <Select value={filterLocation} onValueChange={setFilterLocation}>
                <SelectTrigger className="w-36 bg-white/10 border-white/20 text-white">
                  <SelectValue placeholder="Location" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Locations</SelectItem>
                  <SelectItem value="san francisco">San Francisco</SelectItem>
                  <SelectItem value="new york">New York</SelectItem>
                  <SelectItem value="austin">Austin</SelectItem>
                  <SelectItem value="seattle">Seattle</SelectItem>
                  <SelectItem value="remote">Remote</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Job List */}
          <div className="lg:col-span-1">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <h2 className="font-semibold">Jobs ({filteredJobs.length})</h2>
                  <Button variant="ghost" size="sm">
                    <Filter className="w-4 h-4" />
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="p-0">
                <div className="space-y-0">
                  {filteredJobs.map((job, index) => (
                    <div key={job.id}>
                      <div
                        className={`p-4 cursor-pointer hover:bg-accent transition-colors ${
                          selectedJob?.id === job.id ? 'bg-accent border-r-2 border-blue-600' : ''
                        }`}
                        onClick={() => setSelectedJob(job)}
                      >
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <h3 className="font-medium text-sm">{job.title}</h3>
                              {job.featured && <Badge className="text-xs bg-yellow-100 text-yellow-800"><Star className="w-3 h-3 mr-1" />Featured</Badge>}
                              {job.urgent && <Badge className="text-xs bg-red-100 text-red-800">Urgent</Badge>}
                            </div>
                            <p className="text-sm text-muted-foreground">{job.company}</p>
                            <div className="flex items-center space-x-2 mt-2">
                              <MapPin className="w-3 h-3 text-muted-foreground" />
                              <span className="text-xs text-muted-foreground">{job.location}</span>
                              {job.remote && <Badge className="text-xs bg-green-100 text-green-800">Remote</Badge>}
                            </div>
                            <div className="flex items-center justify-between mt-2">
                              <Badge className={`text-xs ${getTypeColor(job.type)}`}>
                                {job.type}
                              </Badge>
                              <span className="text-xs text-muted-foreground">{job.postedTime}</span>
                            </div>
                          </div>
                          <Button 
                            variant="ghost" 
                            size="sm" 
                            className="p-1"
                            onClick={(e) => {
                              e.stopPropagation()
                              handleSaveJob(job.id)
                            }}
                          >
                            <Bookmark className={`w-4 h-4 ${savedJobs.has(job.id) ? 'fill-current text-blue-600' : ''}`} />
                          </Button>
                        </div>
                      </div>
                      {index < filteredJobs.length - 1 && <Separator />}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Job Details */}
          <div className="lg:col-span-2">
            {selectedJob && (
              <Card>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex space-x-4">
                      <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center">
                        <span className="text-white font-bold text-xl">
                          {selectedJob.company.charAt(0)}
                        </span>
                      </div>
                      <div>
                        <h1 className="text-2xl font-bold">{selectedJob.title}</h1>
                        <p className="text-lg text-muted-foreground">{selectedJob.company}</p>
                        <div className="flex items-center space-x-4 mt-2">
                          <div className="flex items-center space-x-1">
                            <MapPin className="w-4 h-4 text-muted-foreground" />
                            <span className="text-sm">{selectedJob.location}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <Briefcase className="w-4 h-4 text-muted-foreground" />
                            <span className="text-sm">{selectedJob.type}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <Clock className="w-4 h-4 text-muted-foreground" />
                            <span className="text-sm">{selectedJob.postedTime}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="flex space-x-2">
                      <Button 
                        variant="outline" 
                        onClick={(e) => {
                          e.stopPropagation()
                          handleSaveJob(selectedJob.id)
                        }}
                        className="glass-card border-0 hover-lift"
                      >
                        <Bookmark className={`w-4 h-4 mr-2 ${savedJobs.has(selectedJob.id) ? 'fill-current' : ''}`} />
                        {savedJobs.has(selectedJob.id) ? 'Saved' : 'Save'}
                      </Button>
                      <Button 
                        onClick={handleApplyToJob}
                        className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 hover-lift"
                      >
                        <ExternalLink className="w-4 h-4 mr-2" />
                        Apply Now
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="font-semibold">Salary Range</h3>
                      <span className="text-lg font-bold text-green-600">{selectedJob.salary}</span>
                    </div>
                  </div>

                  <Separator />

                  <div>
                    <h3 className="font-semibold mb-3">Job Description</h3>
                    <p className="text-muted-foreground leading-relaxed">{selectedJob.description}</p>
                  </div>

                  <div>
                    <h3 className="font-semibold mb-3">Requirements</h3>
                    <div className="flex flex-wrap gap-2">
                      {selectedJob.requirements.map((req, index) => (
                        <Badge key={index} variant="secondary" className="bg-blue-50 text-blue-700">
                          {req}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  {selectedJob.benefits && (
                    <div>
                      <h3 className="font-semibold mb-3">Benefits & Perks</h3>
                      <div className="flex flex-wrap gap-2">
                        {selectedJob.benefits.map((benefit, index) => (
                          <Badge key={index} variant="secondary" className="bg-green-50 text-green-700">
                            {benefit}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="glass-card p-6 rounded-xl">
                    <h3 className="font-semibold mb-4 flex items-center gap-2">
                      <Building2 className="w-5 h-5" />
                      About {selectedJob.company}
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                      {selectedJob.industry && (
                        <div className="text-center p-3 glass-card rounded-lg">
                          <div className="text-sm font-medium">Industry</div>
                          <div className="text-sm text-muted-foreground">{selectedJob.industry}</div>
                        </div>
                      )}
                      {selectedJob.companySize && (
                        <div className="text-center p-3 glass-card rounded-lg">
                          <div className="text-sm font-medium">Company Size</div>
                          <div className="text-sm text-muted-foreground">{selectedJob.companySize} employees</div>
                        </div>
                      )}
                      <div className="text-center p-3 glass-card rounded-lg">
                        <div className="text-sm font-medium">Growth</div>
                        <div className="text-sm text-green-600 flex items-center justify-center gap-1">
                          <TrendingUp className="w-3 h-3" />
                          Growing
                        </div>
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      A leading technology company focused on innovation and creating exceptional user experiences. 
                      Join our team of talented professionals and make a real impact in the industry.
                    </p>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </div>

        {/* Job Application Modal */}
        <JobApplicationModal
          isOpen={isApplicationModalOpen}
          onClose={() => setIsApplicationModalOpen(false)}
          job={selectedJob}
          user={user}
        />
      </div>
    </div>
  )
}