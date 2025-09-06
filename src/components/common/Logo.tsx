import React from 'react'
import { motion } from 'motion/react'

interface LogoProps {
  variant?: 'default' | 'compact'
  className?: string
}

export function Logo({ variant = 'default', className = '' }: LogoProps) {
  return (
    <motion.div 
      className={`flex items-center space-x-3 ${className}`}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: "spring", stiffness: 400, damping: 15 }}
    >
      <div className="relative group">
        {/* Main logo background with enhanced gradient */}
        <motion.div 
          className="w-12 h-12 bg-gradient-to-br from-blue-500 via-blue-600 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg border border-white/20 backdrop-blur-sm"
          whileHover={{ rotate: [0, -5, 5, 0] }}
          transition={{ duration: 0.5 }}
        >
          <span className="text-white font-bold text-xl tracking-tight">GC</span>
          
          {/* Inner glow effect */}
          <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        </motion.div>
        
        {/* Status indicator with pulse animation */}
        <motion.div 
          className="absolute -top-1 -right-1 w-4 h-4 bg-gradient-to-br from-emerald-400 to-green-500 rounded-full border-2 border-white shadow-sm"
          animate={{ 
            scale: [1, 1.1, 1],
            boxShadow: [
              "0 0 0 0 rgba(34, 197, 94, 0.4)",
              "0 0 0 4px rgba(34, 197, 94, 0.1)",
              "0 0 0 0 rgba(34, 197, 94, 0)"
            ]
          }}
          transition={{ 
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        
        {/* Decorative particles */}
        <div className="absolute -top-2 -left-2 w-2 h-2 bg-blue-400/30 rounded-full animate-pulse" />
        <div className="absolute -bottom-1 -right-2 w-1.5 h-1.5 bg-purple-400/40 rounded-full animate-pulse delay-300" />
      </div>
      
      {variant === 'default' && (
        <motion.div 
          className="hidden sm:block"
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
        >
          <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 via-blue-700 to-purple-600 bg-clip-text text-transparent tracking-tight">
            Global Connect
          </h1>
          <div className="flex items-center space-x-2 -mt-1">
            <div className="h-px bg-gradient-to-r from-blue-400 to-purple-400 w-8" />
            <p className="text-xs text-muted-foreground font-medium tracking-wide uppercase">
              Professional Network
            </p>
          </div>
        </motion.div>
      )}
    </motion.div>
  )
}