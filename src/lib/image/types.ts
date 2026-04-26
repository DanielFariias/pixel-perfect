export const INPUT_IMAGE_MIME_TYPES = [
  'image/jpeg',
  'image/png',
  'image/webp',
  'image/gif',
  'image/bmp',
  'image/tiff',
  'image/svg+xml',
] as const

export type InputImageMimeType = (typeof INPUT_IMAGE_MIME_TYPES)[number]

export const OUTPUT_IMAGE_MIME_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/avif'] as const

export type OutputImageMimeType = (typeof OUTPUT_IMAGE_MIME_TYPES)[number]

export type ScreenMode = 'idle' | 'single' | 'batch' | 'processing' | 'done' | 'error'

export type ResizeMode = 'dimensions' | 'scale'

export type OptimizationConfig = {
  quality: number
  outputMimeType: OutputImageMimeType
  resizeMode: ResizeMode
  width: number | null
  height: number | null
  scalePercent: number
  keepAspectRatio: boolean
  removeMetadata: boolean
}

export type OptimizationStats = {
  originalBytes: number
  optimizedBytes: number
  savedBytes: number
  savedPercent: number
}

export type InputImage = {
  id: string
  file: File
  fileName: string
  originalMimeType: string
  originalBytes: number
  width: number
  height: number
  megapixels: number
  sourceUrl: string
}

export type ProcessedImage = {
  id: string
  fileName: string
  outputMimeType: OutputImageMimeType
  outputExtension: string
  blob: Blob
  objectUrl: string
  width: number
  height: number
  stats: OptimizationStats
}

export type BatchItemStatus = 'idle' | 'processing' | 'done' | 'error'

export type BatchItemState = {
  imageId: string
  status: BatchItemStatus
  error: string | null
}

export type ProcessImageResult = {
  processed: ProcessedImage
  warnings: string[]
}
