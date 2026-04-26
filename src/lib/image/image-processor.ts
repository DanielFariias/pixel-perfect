import { calculateMegapixels, calculateSavings } from '@/lib/image/file-metrics'
import { getFileExtensionForMimeType, resolveOutputMimeType } from '@/lib/image/format-support'
import type { InputImage, OptimizationConfig, OutputImageMimeType, ProcessImageResult } from '@/lib/image/types'

const LARGE_IMAGE_MEGAPIXELS_WARNING = 20

function clampQuality(quality: number): number {
  return Math.min(Math.max(quality, 0), 100) / 100
}

function safeDimension(value: number): number {
  return Math.max(1, Math.floor(value))
}

function getTargetSize(image: InputImage, config: OptimizationConfig): { width: number; height: number } {
  if (config.resizeMode === 'scale') {
    const scale = Math.max(config.scalePercent, 1) / 100
    return {
      width: safeDimension(image.width * scale),
      height: safeDimension(image.height * scale),
    }
  }

  const width = config.width
  const height = config.height

  if (width && height) {
    return {
      width: safeDimension(width),
      height: safeDimension(height),
    }
  }

  if (width && config.keepAspectRatio) {
    return {
      width: safeDimension(width),
      height: safeDimension((image.height / image.width) * width),
    }
  }

  if (height && config.keepAspectRatio) {
    return {
      width: safeDimension((image.width / image.height) * height),
      height: safeDimension(height),
    }
  }

  return {
    width: safeDimension(width ?? image.width),
    height: safeDimension(height ?? image.height),
  }
}

function decodeFile(file: File): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const sourceUrl = URL.createObjectURL(file)
    const image = new Image()

    image.onload = () => {
      URL.revokeObjectURL(sourceUrl)
      resolve(image)
    }

    image.onerror = () => {
      URL.revokeObjectURL(sourceUrl)
      reject(new Error('Falha ao decodificar imagem'))
    }

    image.src = sourceUrl
  })
}

function canvasToBlob(
  canvas: HTMLCanvasElement,
  mimeType: OutputImageMimeType,
  quality: number,
): Promise<Blob> {
  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (!blob) {
          reject(new Error('Falha ao gerar arquivo otimizado'))
          return
        }
        resolve(blob)
      },
      mimeType,
      quality,
    )
  })
}

export async function parseInputFile(file: File, id: string): Promise<InputImage> {
  const decoded = await decodeFile(file)
  const width = decoded.naturalWidth
  const height = decoded.naturalHeight

  return {
    id,
    file,
    fileName: file.name,
    originalMimeType: file.type || 'application/octet-stream',
    originalBytes: file.size,
    width,
    height,
    megapixels: calculateMegapixels(width, height),
    sourceUrl: URL.createObjectURL(file),
  }
}

export async function processImage(input: InputImage, config: OptimizationConfig): Promise<ProcessImageResult> {
  const decoded = await decodeFile(input.file)
  const targetSize = getTargetSize(input, config)
  const canvas = document.createElement('canvas')
  canvas.width = targetSize.width
  canvas.height = targetSize.height
  const context = canvas.getContext('2d')

  if (!context) {
    throw new Error('Canvas context indisponível')
  }

  context.drawImage(decoded, 0, 0, targetSize.width, targetSize.height)

  const warnings: string[] = []
  if (input.megapixels > LARGE_IMAGE_MEGAPIXELS_WARNING) {
    warnings.push('Imagem grande (>20MP), o processamento pode ficar mais lento.')
  }

  const { mimeType, fallbackUsed } = resolveOutputMimeType(config.outputMimeType)
  if (fallbackUsed) {
    warnings.push(`Formato ${config.outputMimeType} indisponível no navegador. Usando ${mimeType}.`)
  }

  const blob = await canvasToBlob(canvas, mimeType, clampQuality(config.quality))
  const optimizedUrl = URL.createObjectURL(blob)
  const outputExtension = getFileExtensionForMimeType(mimeType)

  return {
    processed: {
      id: input.id,
      fileName: input.fileName,
      outputMimeType: mimeType,
      outputExtension,
      blob,
      objectUrl: optimizedUrl,
      width: targetSize.width,
      height: targetSize.height,
      stats: calculateSavings(input.originalBytes, blob.size),
    },
    warnings,
  }
}
