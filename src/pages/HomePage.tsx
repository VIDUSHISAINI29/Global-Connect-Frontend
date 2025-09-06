import React from 'react'
import { Feed } from '../components/feed/Feed'
import { LeftSidebar } from '../components/sidebars/LeftSidebar'
import { RightSidebar } from '../components/sidebars/RightSidebar'

export function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Hero section with subtle pattern */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-blue-50/30 to-transparent" />
        <div className="absolute inset-0 bg-grid-pattern opacity-5" />
        
        <div className="container mx-auto px-4 py-8 relative z-10">
          <div className="flex gap-8">
            {/* Left Sidebar */}
            <aside className="hidden lg:block flex-shrink-0 w-80">
              <div className="sticky top-28">
                <LeftSidebar />
              </div>
            </aside>
            
            {/* Main Content */}
            <main className="flex-1 max-w-2xl mx-auto">
              <div className="space-y-6">
                <Feed />
              </div>
            </main>
            
            {/* Right Sidebar */}
            <aside className="hidden xl:block flex-shrink-0 w-80">
              <div className="sticky top-28">
                <RightSidebar />
              </div>
            </aside>
          </div>
        </div>

        {/* Decorative elements */}
        <div className="absolute top-20 left-10 w-64 h-64 bg-gradient-to-br from-blue-100/50 to-purple-100/50 rounded-full blur-3xl opacity-60 animate-pulse" />
        <div className="absolute bottom-20 right-10 w-48 h-48 bg-gradient-to-br from-indigo-100/50 to-pink-100/50 rounded-full blur-2xl opacity-60 animate-pulse delay-1000" />
      </div>
    </div>
  )
}