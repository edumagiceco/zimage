import { useState } from 'react'
import { motion } from 'framer-motion'
import { Sparkles, Settings2, ChevronDown, Wand2 } from 'lucide-react'

interface PromptInputProps {
  onSubmit: (prompt: string, options: GenerationOptions) => void
  isLoading: boolean
}

const SAMPLE_PROMPTS = [
  {
    title: "사이버펑크 도시",
    prompt: "밤의 미래 사이버펑크 도시 풍경, 젖은 거리에 반사되는 네온 불빛, 하늘을 나는 자동차, 홀로그램 광고가 있는 거대한 마천루, 영화적 조명, 8k, 초고해상도",
    emoji: "🌃"
  },
  {
    title: "판타지 드래곤",
    prompt: "석양 무렵 산 정상에 앉아있는 위엄있는 드래곤, 무지개빛으로 빛나는 비늘, 활짝 펼쳐진 날개, 판타지 아트 스타일, 극적인 조명, 매우 상세함",
    emoji: "🐉"
  },
  {
    title: "우주 탐험가",
    prompt: "깊은 우주에 떠있는 우주비행사, 배경에 선명한 성운, 멀리 보이는 지구, 사실적, 영화적 구도, 볼류메트릭 조명",
    emoji: "🚀"
  },
  {
    title: "마법의 숲",
    prompt: "빛나는 버섯과 요정 불빛이 있는 마법의 숲, 꼬인 뿌리를 가진 고대 나무들, 안개 낀 분위기, 판타지 아트, 신비로운 조명, 스튜디오 지브리 스타일",
    emoji: "🌲"
  },
  {
    title: "스팀펑크 로봇",
    prompt: "황동 기어와 구리 파이프로 된 스팀펑크 기계 로봇, 빅토리아 시대 스타일, 정교한 디테일, 따뜻한 조명, 산업적 배경, 아트스테이션 품질",
    emoji: "🤖"
  },
  {
    title: "바다 일몰",
    prompt: "극적인 구름이 있는 황홀한 바다 일몰, 골든아워 조명, 바위 해안에 부딪히는 파도, 선명한 주황색과 보라색 하늘, 풍경 사진 스타일",
    emoji: "🌅"
  },
]

export interface GenerationOptions {
  width: number
  height: number
  steps: number
}

const SIZE_OPTIONS = [
  { label: '512x512', width: 512, height: 512 },
  { label: '768x768', width: 768, height: 768 },
  { label: '1024x1024', width: 1024, height: 1024 },
  { label: '1024x768', width: 1024, height: 768 },
  { label: '768x1024', width: 768, height: 1024 },
]

export default function PromptInput({ onSubmit, isLoading }: PromptInputProps) {
  const [prompt, setPrompt] = useState('')
  const [showOptions, setShowOptions] = useState(false)
  const [selectedSize, setSelectedSize] = useState(SIZE_OPTIONS[2])
  const [steps, setSteps] = useState(8)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (prompt.trim() && !isLoading) {
      onSubmit(prompt.trim(), {
        width: selectedSize.width,
        height: selectedSize.height,
        steps,
      })
    }
  }

  const handleSampleClick = (samplePrompt: string) => {
    setPrompt(samplePrompt)
  }

  const handleSampleGenerate = (samplePrompt: string) => {
    if (!isLoading) {
      onSubmit(samplePrompt, {
        width: selectedSize.width,
        height: selectedSize.height,
        steps,
      })
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="w-full max-w-3xl mx-auto"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Prompt Input */}
        <div className="relative">
          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="만들고 싶은 이미지를 설명해주세요..."
            disabled={isLoading}
            rows={3}
            className="w-full px-5 py-4 bg-white/5 border border-white/10 rounded-2xl
                     text-white placeholder-white/40 resize-none
                     focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500/50
                     disabled:opacity-50 disabled:cursor-not-allowed
                     transition-all duration-200"
          />
          <div className="absolute right-3 bottom-3 text-xs text-white/30">
            {prompt.length}/2000
          </div>
        </div>

        {/* Options Toggle */}
        <div className="flex items-center justify-between">
          <button
            type="button"
            onClick={() => setShowOptions(!showOptions)}
            className="flex items-center gap-2 text-sm text-white/60 hover:text-white/80 transition-colors"
          >
            <Settings2 className="w-4 h-4" />
            옵션
            <ChevronDown
              className={`w-4 h-4 transition-transform ${showOptions ? 'rotate-180' : ''}`}
            />
          </button>

          {/* Generate Button */}
          <motion.button
            type="submit"
            disabled={!prompt.trim() || isLoading}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="flex items-center gap-2 px-6 py-3
                     bg-gradient-to-r from-purple-600 to-pink-600
                     hover:from-purple-500 hover:to-pink-500
                     rounded-xl font-medium text-white
                     disabled:opacity-50 disabled:cursor-not-allowed
                     transition-all duration-200 shadow-lg shadow-purple-500/25"
          >
            <Sparkles className="w-5 h-5" />
            생성하기
          </motion.button>
        </div>

        {/* Options Panel */}
        {showOptions && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="glass rounded-xl p-4 space-y-4"
          >
            {/* Size Selection */}
            <div>
              <label className="block text-sm text-white/60 mb-2">이미지 크기</label>
              <div className="flex flex-wrap gap-2">
                {SIZE_OPTIONS.map((size) => (
                  <button
                    key={size.label}
                    type="button"
                    onClick={() => setSelectedSize(size)}
                    className={`px-3 py-1.5 rounded-lg text-sm transition-all
                      ${
                        selectedSize.label === size.label
                          ? 'bg-purple-600 text-white'
                          : 'bg-white/5 text-white/60 hover:bg-white/10 hover:text-white/80'
                      }`}
                  >
                    {size.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Steps Slider */}
            <div>
              <label className="block text-sm text-white/60 mb-2">
                추론 단계: {steps}
              </label>
              <input
                type="range"
                min="4"
                max="20"
                value={steps}
                onChange={(e) => setSteps(Number(e.target.value))}
                className="w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer
                         [&::-webkit-slider-thumb]:appearance-none
                         [&::-webkit-slider-thumb]:w-4
                         [&::-webkit-slider-thumb]:h-4
                         [&::-webkit-slider-thumb]:bg-purple-500
                         [&::-webkit-slider-thumb]:rounded-full
                         [&::-webkit-slider-thumb]:cursor-pointer"
              />
              <div className="flex justify-between text-xs text-white/40 mt-1">
                <span>빠름</span>
                <span>고품질</span>
              </div>
            </div>
          </motion.div>
        )}
      </form>

      {/* Sample Prompts Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="mt-8"
      >
        <div className="flex items-center gap-2 mb-4">
          <Wand2 className="w-4 h-4 text-purple-400" />
          <span className="text-sm text-white/60">샘플 프롬프트 사용해보기</span>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {SAMPLE_PROMPTS.map((sample, index) => (
            <motion.div
              key={sample.title}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * index }}
              className="group relative"
            >
              <button
                type="button"
                onClick={() => handleSampleClick(sample.prompt)}
                onDoubleClick={() => handleSampleGenerate(sample.prompt)}
                disabled={isLoading}
                className="w-full p-3 bg-white/5 hover:bg-white/10 border border-white/10
                         hover:border-purple-500/50 rounded-xl text-left
                         transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-lg">{sample.emoji}</span>
                  <span className="text-sm font-medium text-white/80 group-hover:text-white">
                    {sample.title}
                  </span>
                </div>
                <p className="text-xs text-white/40 line-clamp-2 group-hover:text-white/60">
                  {sample.prompt}
                </p>
              </button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => handleSampleGenerate(sample.prompt)}
                disabled={isLoading}
                className="absolute top-2 right-2 p-1.5 bg-purple-600 hover:bg-purple-500
                         rounded-lg opacity-0 group-hover:opacity-100 transition-all duration-200
                         disabled:opacity-50 disabled:cursor-not-allowed"
                title="이 이미지 생성하기"
              >
                <Sparkles className="w-3 h-3 text-white" />
              </motion.button>
            </motion.div>
          ))}
        </div>
        <p className="text-xs text-white/30 mt-3 text-center">
          클릭하여 프롬프트 복사 • 더블클릭 또는 ✨ 클릭으로 생성
        </p>
      </motion.div>
    </motion.div>
  )
}
