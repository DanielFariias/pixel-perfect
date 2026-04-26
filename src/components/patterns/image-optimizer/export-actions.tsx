import { DownloadIcon, LoaderCircleIcon, PlayIcon } from 'lucide-react'

import { Button } from '@/components/ui/button'

type ExportActionsProps = {
  hasSelectedResult: boolean
  hasBatchResults: boolean
  isProcessing: boolean
  isBatchDownloading: boolean
  onProcessSelected: () => Promise<void>
  onProcessBatch: () => Promise<void>
  onDownloadSelected: () => Promise<void>
  onDownloadAll: () => Promise<void>
}

export function ExportActions({
  hasSelectedResult,
  hasBatchResults,
  isProcessing,
  isBatchDownloading,
  onProcessSelected,
  onProcessBatch,
  onDownloadSelected,
  onDownloadAll,
}: ExportActionsProps) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Button disabled={isProcessing} onClick={() => void onProcessSelected()}>
        <PlayIcon className="size-4" />
        Processar atual
      </Button>
      <Button variant="outline" disabled={isProcessing} onClick={() => void onProcessBatch()}>
        <PlayIcon className="size-4" />
        Processar lote
      </Button>
      <Button variant="secondary" disabled={!hasSelectedResult} onClick={() => void onDownloadSelected()}>
        <DownloadIcon className="size-4" />
        Baixar imagem
      </Button>
      <Button variant="secondary" disabled={!hasBatchResults || isBatchDownloading} onClick={() => void onDownloadAll()}>
        {isBatchDownloading ? <LoaderCircleIcon className="size-4 animate-spin" /> : <DownloadIcon className="size-4" />}
        Baixar todas
      </Button>
    </div>
  )
}
