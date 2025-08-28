'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'

interface LoadingSpinnerProps {
  isLoading: boolean
}

export default function LoadingSpinner({ isLoading }: LoadingSpinnerProps) {
  if (!isLoading) return null

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center"
      style={{
        background: 'linear-gradient(135deg, #f0fdf4 0%, #dbeafe 50%, #faf5ff 100%)'
      }}
    >
      <div className="absolute inset-0 opacity-30">
        <Image
          src="/loading-bg.png"
          alt=""
          fill
          className="object-cover"
          priority
        />
      </div>
      
      <div className="relative z-10 text-center">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "linear"
          }}
          className="w-16 h-16 mx-auto mb-4 border-4 border-green-200 border-t-green-500 rounded-full"
        />
        
        <motion.h3
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-xl font-semibold text-gray-800 mb-2"
        >
          FastingPro загружается
        </motion.h3>
        
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="text-gray-600"
        >
          Подготавливаем ваш путь к здоровью...
        </motion.p>
      </div>
    </motion.div>
  )
}