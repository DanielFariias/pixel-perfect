import { OUTPUT_IMAGE_MIME_TYPES, type OutputImageMimeType } from '@/lib/image/types'

const extensionByMimeType: Record<OutputImageMimeType, string> = {
  'image/jpeg': 'jpg',
  'image/png': 'png',
  'image/webp': 'webp',
  'image/avif': 'avif',
}

let cachedSupportMap: Partial<Record<OutputImageMimeType, boolean>> | null = null

function canEncodeToMimeType(mimeType: OutputImageMimeType): boolean {
  const canvas = document.createElement('canvas')
  const dataUrl = canvas.toDataURL(mimeType, 0.8)
  return dataUrl.startsWith(`data:${mimeType}`)
}

export function getOutputSupportMap() {
  if (cachedSupportMap) {
    return cachedSupportMap
  }

  const supportMap: Partial<Record<OutputImageMimeType, boolean>> = {}
  for (const mimeType of OUTPUT_IMAGE_MIME_TYPES) {
    supportMap[mimeType] = canEncodeToMimeType(mimeType)
  }

  cachedSupportMap = supportMap
  return supportMap
}

export function resolveOutputMimeType(preferredMimeType: OutputImageMimeType): {
  mimeType: OutputImageMimeType
  fallbackUsed: boolean
} {
  const supportMap = getOutputSupportMap()
  if (supportMap[preferredMimeType]) {
    return { mimeType: preferredMimeType, fallbackUsed: false }
  }

  if (supportMap['image/webp']) {
    return { mimeType: 'image/webp', fallbackUsed: true }
  }

  return { mimeType: 'image/png', fallbackUsed: true }
}

export function getFileExtensionForMimeType(mimeType: OutputImageMimeType): string {
  return extensionByMimeType[mimeType]
}

