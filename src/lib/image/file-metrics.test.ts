import { describe, expect, it } from 'vitest'

import { calculateMegapixels, calculateSavings, formatBytes } from '@/lib/image/file-metrics'

describe('file-metrics', () => {
  it('formats bytes in human readable labels', () => {
    expect(formatBytes(512)).toBe('512 B')
    expect(formatBytes(2048)).toBe('2.0 KB')
    expect(formatBytes(2 * 1024 * 1024)).toBe('2.00 MB')
  })

  it('calculates megapixels and savings', () => {
    expect(calculateMegapixels(4000, 3000)).toBe(12)

    expect(calculateSavings(1_000_000, 250_000)).toEqual({
      originalBytes: 1_000_000,
      optimizedBytes: 250_000,
      savedBytes: 750_000,
      savedPercent: 75,
    })
  })
})
