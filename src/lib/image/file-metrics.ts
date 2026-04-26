export const MB_IN_BYTES = 1024 * 1024

export function formatBytes(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes < 0) return '0 B'
  if (bytes < 1024) return `${bytes} B`
  if (bytes < MB_IN_BYTES) return `${(bytes / 1024).toFixed(1)} KB`
  return `${(bytes / MB_IN_BYTES).toFixed(2)} MB`
}

export function calculateMegapixels(width: number, height: number): number {
  return Number(((width * height) / 1_000_000).toFixed(2))
}

export function calculateSavings(originalBytes: number, optimizedBytes: number) {
  const savedBytes = Math.max(originalBytes - optimizedBytes, 0)
  const savedPercent = originalBytes > 0 ? Number(((savedBytes / originalBytes) * 100).toFixed(2)) : 0

  return {
    originalBytes,
    optimizedBytes,
    savedBytes,
    savedPercent,
  }
}
