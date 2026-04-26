import type { ProcessedImage } from '@/lib/image/types'

function normalizeName(fileName: string): string {
  const dotIndex = fileName.lastIndexOf('.')
  if (dotIndex <= 0) return fileName
  return fileName.slice(0, dotIndex)
}

export function getDownloadName(image: ProcessedImage): string {
  return `${normalizeName(image.fileName)}-optimized.${image.outputExtension}`
}

export function downloadBlob(blob: Blob, fileName: string): void {
  const url = URL.createObjectURL(blob)
  const anchor = document.createElement('a')
  anchor.href = url
  anchor.download = fileName
  anchor.click()
  URL.revokeObjectURL(url)
}

export async function downloadSequentially(images: ProcessedImage[], delayMs = 120): Promise<void> {
  for (const image of images) {
    downloadBlob(image.blob, getDownloadName(image))
    await new Promise((resolve) => {
      window.setTimeout(resolve, delayMs)
    })
  }
}
