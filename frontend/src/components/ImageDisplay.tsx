import { motion } from 'framer-motion'
import { Download, RefreshCw, Copy, Check, Clock, Sparkles } from 'lucide-react'
import { useState } from 'react'

interface ImageDisplayProps {
  imageBase64: string
  seed: number
  generationTimeMs: number
  prompt: string
  onRegenerate: () => void
}

export default function ImageDisplay({
  imageBase64,
  seed,
  generationTimeMs,
  prompt,
  onRegenerate,
}: ImageDisplayProps) {
  const [copied, setCopied] = useState(false)

  const handleDownload = () => {
    const link = document.createElement('a')
    link.href = imageBase64
    link.download = `zimage-${seed}.png`
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  const handleCopyPrompt = async () => {
    await navigator.clipboard.writeText(prompt)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      className="w-full max-w-3xl mx-auto"
    >
      {/* Image Container */}
      <div className="relative group">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="relative rounded-2xl overflow-hidden shadow-2xl shadow-purple-500/20"
        >
          <img
            src={imageBase64}
            alt={prompt}
            className="w-full h-auto"
          />

          {/* Overlay on hover */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent
                        opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <div className="absolute bottom-4 left-4 right-4">
              <p className="text-white text-sm line-clamp-2">{prompt}</p>
            </div>
          </div>
        </motion.div>

        {/* Success Badge */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="absolute -top-3 -right-3 flex items-center gap-1.5 px-3 py-1.5
                   bg-gradient-to-r from-green-500 to-emerald-500 rounded-full
                   shadow-lg shadow-green-500/30"
        >
          <Sparkles className="w-4 h-4 text-white" />
          <span className="text-sm font-medium text-white">Generated!</span>
        </motion.div>
      </div>

      {/* Info & Actions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="mt-6 space-y-4"
      >
        {/* Stats */}
        <div className="flex flex-wrap items-center justify-center gap-4 text-sm text-white/60">
          <div className="flex items-center gap-1.5">
            <Clock className="w-4 h-4" />
            <span>{(generationTimeMs / 1000).toFixed(2)}s</span>
          </div>
          <div className="w-px h-4 bg-white/20" />
          <div>
            Seed: <span className="text-white/80 font-mono">{seed}</span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-3">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleDownload}
            className="flex items-center gap-2 px-5 py-2.5
                     bg-white/10 hover:bg-white/15
                     rounded-xl text-white transition-colors"
          >
            <Download className="w-4 h-4" />
            Download
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleCopyPrompt}
            className="flex items-center gap-2 px-5 py-2.5
                     bg-white/10 hover:bg-white/15
                     rounded-xl text-white transition-colors"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4 text-green-400" />
                Copied!
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" />
                Copy Prompt
              </>
            )}
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={onRegenerate}
            className="flex items-center gap-2 px-5 py-2.5
                     bg-gradient-to-r from-purple-600 to-pink-600
                     hover:from-purple-500 hover:to-pink-500
                     rounded-xl text-white font-medium transition-all
                     shadow-lg shadow-purple-500/25"
          >
            <RefreshCw className="w-4 h-4" />
            Regenerate
          </motion.button>
        </div>
      </motion.div>
    </motion.div>
  )
}
