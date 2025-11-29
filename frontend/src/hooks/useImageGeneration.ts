import { useMutation } from '@tanstack/react-query'
import { generateImage, GenerateImageRequest, GenerateImageResponse } from '../api/imageApi'

export const useImageGeneration = () => {
  return useMutation<GenerateImageResponse, Error, GenerateImageRequest>({
    mutationFn: generateImage,
  })
}
