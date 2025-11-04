import React from 'react'
import { motion } from 'framer-motion'
import LoginForm from './components/LoginForm'
import ImageCarousel from './components/ImageCarousel'

function App() {
  return (
    <div className="w-full min-h-screen bg-gradient-to-br from-emerald-50 via-amber-50 to-white flex flex-col overflow-hidden animate-fade-in">
      {/* Professional mobile-first container */}
      <div className="w-full mx-auto flex flex-col items-center justify-start min-h-screen max-w-md relative">
        {/* Image Carousel Section - Elegant Top Banner */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="w-full relative"
        >
          <ImageCarousel />
        </motion.div>

        {/* Login Form Section - Elegantly positioned below */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.15 }}
          className="w-full flex-1 px-5 pb-8 -mt-10 z-10"
        >
          <LoginForm />
        </motion.div>
      </div>
    </div>
  )
}

export default App

