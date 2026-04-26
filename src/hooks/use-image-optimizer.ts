import { useMemo } from 'react'

import { downloadBlob, downloadSequentially, getDownloadName } from '@/lib/image/download'
import { parseInputFile } from '@/lib/image/image-processor'
import { INPUT_IMAGE_MIME_TYPES } from '@/lib/image/types'
import { useImageOptimizerStore } from '@/store/image-optimizer-store'

const ACCEPTED_TYPES = new Set<string>(INPUT_IMAGE_MIME_TYPES)

function createImageId(file: File): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID()
  }
  return `${file.name}-${Date.now()}-${Math.random().toString(16).slice(2)}`
}

export function useImageOptimizer() {
  const store = useImageOptimizerStore()

  const selectedImage = useMemo(
    () => store.inputImages.find((item) => item.id === store.selectedImageId) ?? null,
    [store.inputImages, store.selectedImageId],
  )

  const selectedProcessed = selectedImage ? store.processedById[selectedImage.id] ?? null : null
  const processedList = useMemo(() => Object.values(store.processedById), [store.processedById])

  async function handleFiles(fileList: FileList | null): Promise<void> {
    if (!fileList?.length) return
    const files = Array.from(fileList).filter((file) => ACCEPTED_TYPES.has(file.type))
    if (!files.length) return

    const parsed = await Promise.all(files.map((file) => parseInputFile(file, createImageId(file))))
    store.addInputImages(parsed)
  }

  async function downloadSelected(): Promise<void> {
    if (!selectedProcessed) return
    downloadBlob(selectedProcessed.blob, getDownloadName(selectedProcessed))
  }

  async function downloadAllProcessed(): Promise<void> {
    if (!processedList.length) return
    store.setIsBatchDownloading(true)
    try {
      await downloadSequentially(processedList)
    } finally {
      store.setIsBatchDownloading(false)
    }
  }

  return {
    ...store,
    selectedImage,
    selectedProcessed,
    processedList,
    handleFiles,
    downloadSelected,
    downloadAllProcessed,
  }
}
