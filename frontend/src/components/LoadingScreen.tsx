import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Sparkles, Wand2, Palette, Lightbulb } from 'lucide-react'

interface LoadingScreenProps {
  prompt: string
}

const TIPS = [
  { icon: Lightbulb, text: "Z-Image는 단 8단계 추론으로 초고속 생성이 가능합니다" },
  { icon: Sparkles, text: "60억 파라미터 모델이 1초 이내에 고품질 결과를 제공합니다" },
  { icon: Palette, text: "프롬프트에 더 많은 세부사항을 추가하면 더 좋은 결과를 얻을 수 있습니다" },
  { icon: Wand2, text: "영어 프롬프트가 더 일관된 결과를 만들어냅니다" },
  { icon: Lightbulb, text: "Z-Image는 16GB VRAM의 일반 GPU에서도 효율적으로 작동합니다" },
  { icon: Sparkles, text: "S3-DiT 아키텍처가 단일 스트림 확산을 가능하게 합니다" },
]

const LOADING_MESSAGES = [
  "캔버스 준비 중...",
  "색상 혼합 중...",
  "상상을 그림으로 표현 중...",
  "마무리 작업 중...",
  "거의 완료...",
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
          <span>생성 중...</span>
          <span>{Math.round(progress)}%</span>
        </div>
      </div>

      {/* Prompt Preview */}
      <div className="w-full max-w-md mb-8 p-4 glass rounded-xl">
        <p className="text-sm text-white/60 mb-1">입력한 프롬프트:</p>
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
