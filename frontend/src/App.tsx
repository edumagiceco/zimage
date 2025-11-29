import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Zap, Github } from 'lucide-react'
import { PromptInput, LoadingScreen, ImageDisplay, GenerationOptions } from './components'
import { useImageGeneration } from './hooks/useImageGeneration'

interface GeneratedImage {
  imageBase64: string
  seed: number
  generationTimeMs: number
  prompt: string
}

function App() {
  const [currentPrompt, setCurrentPrompt] = useState('')
  const [currentOptions, setCurrentOptions] = useState<GenerationOptions | null>(null)
  const [generatedImage, setGeneratedImage] = useState<GeneratedImage | null>(null)

  const { mutate: generateImage, isPending: isLoading, error } = useImageGeneration()

  const handleSubmit = (prompt: string, options: GenerationOptions) => {
    setCurrentPrompt(prompt)
    setCurrentOptions(options)
    setGeneratedImage(null)

    generateImage(
      {
        prompt,
        width: options.width,
        height: options.height,
        num_inference_steps: options.steps,
      },
      {
        onSuccess: (data) => {
          setGeneratedImage({
            imageBase64: data.image_base64,
            seed: data.seed,
            generationTimeMs: data.generation_time_ms,
            prompt,
          })
        },
      }
    )
  }

  const handleRegenerate = () => {
    if (currentPrompt && currentOptions) {
      handleSubmit(currentPrompt, currentOptions)
    }
  }

  const handleNewImage = () => {
    setGeneratedImage(null)
    setCurrentPrompt('')
  }

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="py-6 px-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-3"
          >
            <div className="p-2 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl">
              <Zap className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold gradient-text">Z-Image Studio</h1>
              <p className="text-xs text-white/40">Powered by Z-Image Turbo</p>
            </div>
          </motion.div>

          <motion.a
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            href="https://github.com/Tongyi-MAI/Z-Image"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-4 py-2 bg-white/5 hover:bg-white/10
                     rounded-lg text-white/60 hover:text-white/80 transition-colors"
          >
            <Github className="w-4 h-4" />
            <span className="text-sm hidden sm:inline">GitHub</span>
          </motion.a>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex flex-col items-center justify-center px-4 py-8">
        <AnimatePresence mode="wait">
          {!isLoading && !generatedImage && (
            <motion.div
              key="input"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="w-full"
            >
              {/* Hero Text */}
              <div className="text-center mb-10">
                <motion.h2
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-4xl sm:text-5xl font-bold mb-4"
                >
                  <span className="gradient-text">Create Amazing Images</span>
                </motion.h2>
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                  className="text-white/60 text-lg"
                >
                  Transform your ideas into stunning visuals with AI
                </motion.p>
              </div>

              <PromptInput onSubmit={handleSubmit} isLoading={isLoading} />

              {/* Error Message */}
              {error && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-4 p-4 bg-red-500/10 border border-red-500/20 rounded-xl text-center"
                >
                  <p className="text-red-400">
                    {error.message || 'Failed to generate image. Please try again.'}
                  </p>
                </motion.div>
              )}
            </motion.div>
          )}

          {isLoading && (
            <motion.div
              key="loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="w-full"
            >
              <LoadingScreen prompt={currentPrompt} />
            </motion.div>
          )}

          {generatedImage && !isLoading && (
            <motion.div
              key="result"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="w-full"
            >
              <ImageDisplay
                imageBase64={generatedImage.imageBase64}
                seed={generatedImage.seed}
                generationTimeMs={generatedImage.generationTimeMs}
                prompt={generatedImage.prompt}
                onRegenerate={handleRegenerate}
              />

              {/* Create New Button */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="mt-8 text-center"
              >
                <button
                  onClick={handleNewImage}
                  className="text-white/60 hover:text-white/80 transition-colors underline underline-offset-4"
                >
                  Create a new image
                </button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="py-4 px-4 text-center text-white/30 text-sm">
        <p>Built with Z-Image Turbo - Sub-second AI image generation</p>
      </footer>
    </div>
  )
}

export default App
