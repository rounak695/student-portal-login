import React, { useState } from 'react'
import { motion } from 'framer-motion'

const LoginForm = () => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    // Handle login logic here
    console.log('Login attempt:', { email, password })
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.3 }}
      className="w-full"
    >
      <div className="glass-effect rounded-t-3xl rounded-b-3xl p-8 shadow-2xl bg-white/98 backdrop-blur-xl border border-white/40">
        {/* Heading - Increased spacing for better visual hierarchy */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mb-12 mt-4"
        >
          <h1 className="text-3xl font-bold text-gray-900 mb-3 font-poppins bg-gradient-to-r from-student-green via-emerald-600 to-student-yellow bg-clip-text text-transparent">
            Welcome to the Student Portal
          </h1>
          <p className="text-gray-600 text-sm font-medium font-poppins">
            Sign in to access your account
          </p>
        </motion.div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Email Input */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.6 }}
          >
            <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2 font-poppins">
              Email Address
            </label>
            <div className="relative">
              <input
                type="email"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full px-4 py-3.5 rounded-xl border border-gray-300 focus:border-student-green focus:ring-2 focus:ring-student-green/10 outline-none transition-all duration-200 bg-gray-50 focus:bg-white text-gray-900 placeholder-gray-500 text-base shadow-sm font-poppins"
                placeholder="Enter your email address"
              />
            </div>
          </motion.div>

          {/* Password Input */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.7 }}
          >
            <label htmlFor="password" className="block text-sm font-semibold text-gray-700 mb-2 font-poppins">
              Password
            </label>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full px-4 py-3.5 rounded-xl border border-gray-300 focus:border-student-green focus:ring-2 focus:ring-student-green/10 outline-none transition-all duration-200 bg-gray-50 focus:bg-white text-gray-900 placeholder-gray-500 pr-12 text-base shadow-sm font-poppins"
                placeholder="Enter your password"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-student-green active:text-student-green transition-colors duration-200 p-1"
              >
                {showPassword ? (
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                  </svg>
                ) : (
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
                  </svg>
                )}
              </button>
            </div>
          </motion.div>

          {/* Login Button */}
          <motion.button
            type="submit"
            whileTap={{ scale: 0.99 }}
            className="w-full bg-gradient-to-r from-student-green via-emerald-600 to-student-green text-white font-semibold py-4 rounded-xl shadow-md hover:shadow-lg active:shadow-xl transition-all duration-200 relative overflow-hidden group text-base mt-2 font-poppins"
          >
            <span className="relative z-10 flex items-center justify-center gap-2">
              Sign In
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </span>
          </motion.button>

          {/* Forgot Password Link */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.8 }}
            className="text-center pt-2"
          >
            <a
              href="#"
              className="text-sm text-student-green font-medium hover:text-emerald-600 active:text-emerald-700 transition-colors duration-200 font-poppins"
            >
              Forgot Password?
            </a>
          </motion.div>

          {/* Divider */}
          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-200"></div>
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-white px-2 text-gray-500 font-poppins">Or</span>
            </div>
          </div>

          {/* Register Button - Secondary/Ghost Button */}
          <motion.button
            type="button"
            whileTap={{ scale: 0.99 }}
            className="w-full bg-transparent border-2 border-student-green/30 text-student-green font-medium py-3.5 rounded-xl hover:border-student-green/50 hover:bg-student-green/5 active:bg-student-green/10 transition-all duration-200 relative overflow-hidden group text-base font-poppins"
          >
            <span className="relative z-10 flex items-center justify-center gap-2">
              Create New Account
            </span>
          </motion.button>
        </form>
      </div>
    </motion.div>
  )
}

export default LoginForm

