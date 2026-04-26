import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { formatBytes } from '@/lib/image/file-metrics'
import type { InputImage, ProcessedImage } from '@/lib/image/types'
import { ComparisonSlider } from '@/components/patterns/image-optimizer/comparison-slider'

type EditorLayoutProps = {
  selectedImage: InputImage
  selectedProcessed: ProcessedImage | null
}

export function EditorLayout({ selectedImage, selectedProcessed }: EditorLayoutProps) {
  return (
    <Card className="border-border/70 bg-card/90">
      <CardHeader>
        <CardTitle className="text-base">{selectedImage.fileName}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {selectedProcessed ? (
          <ComparisonSlider
            beforeSrc={selectedImage.sourceUrl}
            afterSrc={selectedProcessed.objectUrl}
            beforeAlt={`Original ${selectedImage.fileName}`}
            afterAlt={`Otimizada ${selectedImage.fileName}`}
          />
        ) : (
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="space-y-2">
              <p className="text-xs tracking-[0.16em] text-muted-foreground uppercase">Original</p>
              <div className="aspect-[4/3] overflow-hidden rounded-xl border border-border/70 bg-muted/30">
                <img
                  src={selectedImage.sourceUrl}
                  alt={`Original ${selectedImage.fileName}`}
                  className="h-full w-full object-contain"
                />
              </div>
            </div>
            <div className="space-y-2">
              <p className="text-xs tracking-[0.16em] text-muted-foreground uppercase">Otimizada</p>
              <div className="flex aspect-[4/3] items-center justify-center rounded-xl border border-dashed border-border/70 bg-muted/20 px-4 text-center text-xs text-muted-foreground">
                Processar para gerar preview.
              </div>
            </div>
          </div>
        )}

        <div className="grid gap-2 rounded-lg border border-border/70 bg-background/40 p-3 sm:grid-cols-3">
          <div>
            <p className="text-xs text-muted-foreground">Original</p>
            <p className="font-mono text-sm">{formatBytes(selectedImage.originalBytes)}</p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Otimizada</p>
            <p className="font-mono text-sm">
              {selectedProcessed ? formatBytes(selectedProcessed.stats.optimizedBytes) : '-'}
            </p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Economia</p>
            <p className="font-mono text-sm text-primary">
              {selectedProcessed ? `${selectedProcessed.stats.savedPercent.toFixed(1)}%` : '-'}
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
