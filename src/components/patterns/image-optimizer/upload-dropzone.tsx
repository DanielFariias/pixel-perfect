import { useRef, useState, type ChangeEvent, type DragEvent } from 'react'
import { ImagePlusIcon } from 'lucide-react'

import { Card, CardContent } from '@/components/ui/card'
import { cn } from '@/lib/utils'

type UploadDropzoneProps = {
  onFiles: (files: FileList | null) => Promise<void>
}

export function UploadDropzone({ onFiles }: UploadDropzoneProps) {
  const inputRef = useRef<HTMLInputElement | null>(null)
  const [isDragging, setIsDragging] = useState(false)

  async function handleChange(event: ChangeEvent<HTMLInputElement>) {
    await onFiles(event.target.files)
    event.target.value = ''
  }

  async function handleDrop(event: DragEvent<HTMLDivElement>) {
    event.preventDefault()
    setIsDragging(false)
    await onFiles(event.dataTransfer.files)
  }

  return (
    <Card
      className={cn(
        'border border-border/80 bg-card/90 transition-all',
        isDragging ? 'border-primary/50 shadow-lg shadow-primary/10' : null,
      )}
    >
      <CardContent
        className="flex cursor-pointer flex-col items-center gap-3 py-12 text-center"
        onClick={() => inputRef.current?.click()}
        onDragOver={(event) => {
          event.preventDefault()
          setIsDragging(true)
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
      >
        <div className="rounded-xl border border-border/70 bg-muted/40 p-3">
          <ImagePlusIcon className="size-5 text-primary" />
        </div>
        <div className="space-y-1">
          <p className="text-sm font-medium">Arraste imagens ou clique para selecionar</p>
          <p className="text-xs text-muted-foreground">
            Formatos: JPG, PNG, WebP, GIF, BMP, TIFF, SVG.
          </p>
        </div>
        <input
          ref={inputRef}
          className="hidden"
          multiple
          type="file"
          accept="image/jpeg,image/png,image/webp,image/gif,image/bmp,image/tiff,image/svg+xml"
          onChange={handleChange}
        />
      </CardContent>
    </Card>
  )
}
