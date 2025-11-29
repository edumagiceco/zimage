import axios from 'axios'

const api = axios.create({
  baseURL: '/api',
  timeout: 120000, // 2 minutes timeout for image generation
})

export interface GenerateImageRequest {
  prompt: string
  width?: number
  height?: number
  num_inference_steps?: number
  guidance_scale?: number
  seed?: number | null
}

export interface GenerateImageResponse {
  success: boolean
  image_id: string
  image_base64: string
  seed: number
  generation_time_ms: number
  message?: string
}

export interface HealthResponse {
  status: string
  model_loaded: boolean
  model_name: string
}

export const generateImage = async (
  request: GenerateImageRequest
): Promise<GenerateImageResponse> => {
  const response = await api.post<GenerateImageResponse>('/generate', request)
  return response.data
}

export const checkHealth = async (): Promise<HealthResponse> => {
  const response = await api.get<HealthResponse>('/health')
  return response.data
}
