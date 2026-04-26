import { CheckCircle2Icon, ImageIcon } from 'lucide-react'

import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import type { BatchItemState, InputImage, ProcessedImage } from '@/lib/image/types'

type ImageGridProps = {
  images: InputImage[]
  selectedId: string | null
  batchItems: BatchItemState[]
  processedById: Record<string, ProcessedImage>
  onSelect: (imageId: string) => void
}

function getBatchStatus(batchItems: BatchItemState[], imageId: string): BatchItemState['status'] {
  return batchItems.find((item) => item.imageId === imageId)?.status ?? 'idle'
}

export function ImageGrid({ images, selectedId, batchItems, processedById, onSelect }: ImageGridProps) {
  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {images.map((image) => {
        const batchStatus = getBatchStatus(batchItems, image.id)
        const isSelected = selectedId === image.id
        const isProcessed = Boolean(processedById[image.id])

        return (
          <button
            key={image.id}
            type="button"
            className="text-left"
            onClick={() => onSelect(image.id)}
            aria-pressed={isSelected}
          >
            <article
              className={[
                'overflow-hidden rounded-xl border bg-card transition-all',
                isSelected ? 'border-primary/50 shadow-md shadow-primary/10' : 'border-border/80',
              ].join(' ')}
            >
              <div className="aspect-[4/3] bg-muted/30">
                <img src={image.sourceUrl} alt={image.fileName} className="h-full w-full object-cover" />
              </div>
              <div className="space-y-2 px-3 py-2">
                <p className="truncate text-sm font-medium">{image.fileName}</p>
                <div className="flex items-center gap-2">
                  {batchStatus === 'done' || isProcessed ? (
                    <Badge variant="success">
                      <CheckCircle2Icon className="mr-1 size-3" />
                      pronto
                    </Badge>
                  ) : (
                    <Badge variant="muted">
                      <ImageIcon className="mr-1 size-3" />
                      carregada
                    </Badge>
                  )}
                  <Button size="xs" variant="ghost" className="ml-auto">
                    editar
                  </Button>
                </div>
              </div>
            </article>
          </button>
        )
      })}
    </div>
  )
}
