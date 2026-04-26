import { create } from 'zustand'

import { processImage } from '@/lib/image/image-processor'
import type {
  BatchItemState,
  InputImage,
  OptimizationConfig,
  OutputImageMimeType,
  ProcessedImage,
  ScreenMode,
} from '@/lib/image/types'

const DEFAULT_CONFIG: OptimizationConfig = {
  quality: 80,
  outputMimeType: 'image/webp',
  resizeMode: 'scale',
  width: null,
  height: null,
  scalePercent: 100,
  keepAspectRatio: true,
  removeMetadata: true,
}

type ImageOptimizerStore = {
  mode: ScreenMode
  config: OptimizationConfig
  inputImages: InputImage[]
  selectedImageId: string | null
  processedById: Record<string, ProcessedImage>
  batchItems: BatchItemState[]
  progressPercent: number
  warnings: string[]
  isBatchDownloading: boolean
  setMode: (mode: ScreenMode) => void
  addInputImages: (images: InputImage[]) => void
  selectImage: (imageId: string) => void
  updateConfig: (patch: Partial<OptimizationConfig>) => void
  setOutputMimeType: (mimeType: OutputImageMimeType) => void
  processSelectedImage: () => Promise<void>
  processBatch: () => Promise<void>
  setIsBatchDownloading: (next: boolean) => void
  clearAll: () => void
}

function toBatchItems(images: InputImage[]): BatchItemState[] {
  return images.map((image) => ({
    imageId: image.id,
    status: 'idle',
    error: null,
  }))
}

function revokeProcessedUrls(processedById: Record<string, ProcessedImage>) {
  for (const item of Object.values(processedById)) {
    URL.revokeObjectURL(item.objectUrl)
  }
}

export const useImageOptimizerStore = create<ImageOptimizerStore>((set, get) => ({
  mode: 'idle',
  config: DEFAULT_CONFIG,
  inputImages: [],
  selectedImageId: null,
  processedById: {},
  batchItems: [],
  progressPercent: 0,
  warnings: [],
  isBatchDownloading: false,
  setMode: (mode) => set({ mode }),
  addInputImages: (images) =>
    set((state) => {
      const nextInputImages = [...state.inputImages, ...images]
      return {
        mode: nextInputImages.length > 1 ? 'batch' : 'single',
        inputImages: nextInputImages,
        selectedImageId: state.selectedImageId ?? nextInputImages[0]?.id ?? null,
        batchItems: toBatchItems(nextInputImages),
      }
    }),
  selectImage: (imageId) => set({ selectedImageId: imageId, mode: 'single' }),
  updateConfig: (patch) => set((state) => ({ config: { ...state.config, ...patch } })),
  setOutputMimeType: (mimeType) =>
    set((state) => ({
      config: {
        ...state.config,
        outputMimeType: mimeType,
      },
    })),
  processSelectedImage: async () => {
    const state = get()
    const selectedImage = state.inputImages.find((image) => image.id === state.selectedImageId)
    if (!selectedImage) return

    set({ mode: 'processing', warnings: [] })
    try {
      const result = await processImage(selectedImage, get().config)
      set((current) => {
        const previous = current.processedById[selectedImage.id]
        if (previous) {
          URL.revokeObjectURL(previous.objectUrl)
        }

        return {
          mode: 'done',
          processedById: {
            ...current.processedById,
            [selectedImage.id]: result.processed,
          },
          warnings: result.warnings,
        }
      })
    } catch (error) {
      set({
        mode: 'error',
        warnings: [error instanceof Error ? error.message : 'Erro ao processar imagem'],
      })
    }
  },
  processBatch: async () => {
    const state = get()
    const total = state.inputImages.length
    if (!total) return

    set({
      mode: 'processing',
      progressPercent: 0,
      warnings: [],
      batchItems: state.inputImages.map((item) => ({ imageId: item.id, status: 'idle', error: null })),
    })

    for (let index = 0; index < total; index += 1) {
      const input = get().inputImages[index]
      if (!input) continue

      set((current) => ({
        batchItems: current.batchItems.map((item) =>
          item.imageId === input.id ? { ...item, status: 'processing', error: null } : item,
        ),
      }))

      try {
        const result = await processImage(input, get().config)
        set((current) => {
          const previous = current.processedById[input.id]
          if (previous) {
            URL.revokeObjectURL(previous.objectUrl)
          }

          return {
            processedById: { ...current.processedById, [input.id]: result.processed },
            warnings: [...current.warnings, ...result.warnings],
            batchItems: current.batchItems.map((item) =>
              item.imageId === input.id ? { ...item, status: 'done' } : item,
            ),
            progressPercent: Number((((index + 1) / total) * 100).toFixed(2)),
          }
        })
      } catch (error) {
        set((current) => ({
          batchItems: current.batchItems.map((item) =>
            item.imageId === input.id
              ? {
                  ...item,
                  status: 'error',
                  error: error instanceof Error ? error.message : 'Erro desconhecido',
                }
              : item,
          ),
          progressPercent: Number((((index + 1) / total) * 100).toFixed(2)),
        }))
      }
    }

    set({ mode: 'done' })
  },
  setIsBatchDownloading: (next) => set({ isBatchDownloading: next }),
  clearAll: () =>
    set((state) => {
      revokeProcessedUrls(state.processedById)
      for (const input of state.inputImages) {
        URL.revokeObjectURL(input.sourceUrl)
      }

      return {
        mode: 'idle',
        config: DEFAULT_CONFIG,
        inputImages: [],
        selectedImageId: null,
        processedById: {},
        batchItems: [],
        progressPercent: 0,
        warnings: [],
        isBatchDownloading: false,
      }
    }),
}))
