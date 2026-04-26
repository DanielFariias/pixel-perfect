import { beforeEach, describe, expect, it, vi } from 'vitest'

import { useImageOptimizerStore } from '@/store/image-optimizer-store'

const processImageMock = vi.fn()

vi.mock('@/lib/image/image-processor', () => ({
  processImage: (...args: unknown[]) => processImageMock(...args),
}))

describe('image-optimizer-store', () => {
  beforeEach(() => {
    useImageOptimizerStore.setState({
      mode: 'idle',
      config: {
        quality: 80,
        outputMimeType: 'image/webp',
        resizeMode: 'scale',
        width: null,
        height: null,
        scalePercent: 100,
        keepAspectRatio: true,
        removeMetadata: true,
      },
      inputImages: [],
      selectedImageId: null,
      processedById: {},
      batchItems: [],
      progressPercent: 0,
      warnings: [],
      isBatchDownloading: false,
    })
    processImageMock.mockReset()
  })

  it('adds input images and sets mode to batch when needed', () => {
    const imageA = {
      id: 'a',
      file: new File(['a'], 'a.jpg', { type: 'image/jpeg' }),
      fileName: 'a.jpg',
      originalMimeType: 'image/jpeg',
      originalBytes: 1,
      width: 100,
      height: 100,
      megapixels: 0.01,
      sourceUrl: 'blob:a',
    }
    const imageB = { ...imageA, id: 'b', fileName: 'b.jpg', sourceUrl: 'blob:b' }

    useImageOptimizerStore.getState().addInputImages([imageA, imageB])
    const state = useImageOptimizerStore.getState()

    expect(state.inputImages).toHaveLength(2)
    expect(state.mode).toBe('batch')
    expect(state.selectedImageId).toBe('a')
  })

  it('processes selected image and stores result', async () => {
    const image = {
      id: 'a',
      file: new File(['a'], 'a.jpg', { type: 'image/jpeg' }),
      fileName: 'a.jpg',
      originalMimeType: 'image/jpeg',
      originalBytes: 1000,
      width: 100,
      height: 100,
      megapixels: 0.01,
      sourceUrl: 'blob:a',
    }

    useImageOptimizerStore.getState().addInputImages([image])

    processImageMock.mockResolvedValue({
      processed: {
        id: 'a',
        fileName: 'a.jpg',
        outputMimeType: 'image/webp',
        outputExtension: 'webp',
        blob: new Blob(['x'], { type: 'image/webp' }),
        objectUrl: 'blob:processed',
        width: 100,
        height: 100,
        stats: {
          originalBytes: 1000,
          optimizedBytes: 100,
          savedBytes: 900,
          savedPercent: 90,
        },
      },
      warnings: [],
    })

    await useImageOptimizerStore.getState().processSelectedImage()

    const state = useImageOptimizerStore.getState()
    expect(state.mode).toBe('done')
    expect(state.processedById.a).toBeDefined()
  })
})
