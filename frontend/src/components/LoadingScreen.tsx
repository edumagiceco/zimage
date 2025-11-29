import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Sparkles, Wand2, Palette, Lightbulb } from 'lucide-react'

interface LoadingScreenProps {
  prompt: string
}

const TIPS = [
  { icon: Lightbulb, text: "Z-Image uses only 8 inference steps for lightning-fast generation" },
  { icon: Sparkles, text: "The 6B parameter model delivers high-quality results in under a second" },
  { icon: Palette, text: "Try adding more details to your prompt for better results" },
  { icon: Wand2, text: "English prompts often produce more consistent results" },
  { icon: Lightbulb, text: "Z-Image runs efficiently on consumer GPUs with 16GB VRAM" },
  { icon: Sparkles, text: "The S3-DiT architecture enables single-stream diffusion" },
]

const LOADING_MESSAGES = [
  "Preparing the canvas...",
  "Mixing colors...",
  "Painting your imagination...",
  "Adding final touches...",
  "Almost there...",
]

export default function LoadingScreen({ prompt }: LoadingScreenProps) {
  const [tipIndex, setTipIndex] = useState(0)
  const [messageIndex, setMessageIndex] = useState(0)
  const [progress, setProgress] = useState(0)

  // Rotate tips every 4 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setTipIndex((prev) => (prev + 1) % TIPS.length)
    }, 4000)
    return () => clearInterval(interval)
  }, [])

  // Update loading message based on progress
  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        const next = prev + Math.random() * 15
        if (next >= 95) {
          clearInterval(interval)
          return 95
        }
        setMessageIndex(Math.min(Math.floor(next / 20), LOADING_MESSAGES.length - 1))
        return next
      })
    }, 500)
    return () => clearInterval(interval)
  }, [])

  const CurrentTipIcon = TIPS[tipIndex].icon

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="flex flex-col items-center justify-center py-12 px-4"
    >
      {/* Animated Loader */}
      <div className="relative mb-8">
        {/* Outer glow ring */}
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute inset-0 w-32 h-32 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 blur-xl"
        />

        {/* Main animated circle */}
        <div className="relative w-32 h-32">
          {/* Spinning gradient border */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
            className="absolute inset-0 rounded-full bg-gradient-to-r from-purple-500 via-pink-500 to-purple-500 p-1"
          >
            <div className="w-full h-full rounded-full bg-[#0f0f1a]" />
          </motion.div>

          {/* Center icon */}
          <div className="absolute inset-0 flex items-center justify-center">
            <motion.div
              animate={{
                scale: [1, 1.1, 1],
                rotate: [0, 10, -10, 0],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <Wand2 className="w-12 h-12 text-purple-400" />
            </motion.div>
          </div>

          {/* Floating particles */}
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={i}
              animate={{
                y: [-20, -40, -20],
                x: [0, (i % 2 === 0 ? 10 : -10), 0],
                opacity: [0, 1, 0],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                delay: i * 0.3,
                ease: "easeInOut",
              }}
              className="absolute"
              style={{
                left: `${50 + Math.cos((i / 6) * Math.PI * 2) * 40}%`,
                top: `${50 + Math.sin((i / 6) * Math.PI * 2) * 40}%`,
              }}
            >
              <Sparkles className="w-4 h-4 text-pink-400" />
            </motion.div>
          ))}
        </div>
      </div>

      {/* Loading Message */}
      <motion.h3
        key={messageIndex}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-xl font-medium text-white mb-4"
      >
        {LOADING_MESSAGES[messageIndex]}
      </motion.h3>

      {/* Progress Bar */}
      <div className="w-full max-w-md mb-6">
        <div className="h-2 bg-white/10 rounded-full overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.5 }}
            className="h-full bg-gradient-to-r from-purple-500 to-pink-500 rounded-full"
          />
        </div>
        <div className="flex justify-between mt-2 text-sm text-white/40">
          <span>Generating...</span>
          <span>{Math.round(progress)}%</span>
        </div>
      </div>

      {/* Prompt Preview */}
      <div className="w-full max-w-md mb-8 p-4 glass rounded-xl">
        <p className="text-sm text-white/60 mb-1">Your prompt:</p>
        <p className="text-white/80 line-clamp-2">{prompt}</p>
      </div>

      {/* Tips */}
      <motion.div
        key={tipIndex}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        className="flex items-center gap-3 px-6 py-4 bg-white/5 rounded-xl max-w-md"
      >
        <CurrentTipIcon className="w-5 h-5 text-purple-400 flex-shrink-0" />
        <p className="text-sm text-white/70">{TIPS[tipIndex].text}</p>
      </motion.div>
    </motion.div>
  )
}
