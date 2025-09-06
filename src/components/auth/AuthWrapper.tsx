import React, { useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { LoginPage } from './LoginPage'
import { RegisterPage } from './RegisterPage'

interface AuthWrapperProps {
  onAuthSuccess: () => void
}

export function AuthWrapper({ onAuthSuccess }: AuthWrapperProps) {
  const [isLogin, setIsLogin] = useState(true)

  return (
    <AnimatePresence mode="wait">
      {isLogin ? (
        <motion.div
          key="login"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 20 }}
          transition={{ duration: 0.3 }}
        >
          <LoginPage
            onSwitchToRegister={() => setIsLogin(false)}
            onLoginSuccess={onAuthSuccess}
          />
        </motion.div>
      ) : (
        <motion.div
          key="register"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.3 }}
        >
          <RegisterPage
            onSwitchToLogin={() => setIsLogin(true)}
            onRegisterSuccess={onAuthSuccess}
          />
        </motion.div>
      )}
    </AnimatePresence>
  )
}