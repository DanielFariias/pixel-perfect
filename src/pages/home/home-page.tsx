import { AlertTriangleIcon } from 'lucide-react'

import { BatchStatusList } from '@/components/patterns/image-optimizer/batch-status-list'
import { EditorLayout } from '@/components/patterns/image-optimizer/editor-layout'
import { ExportActions } from '@/components/patterns/image-optimizer/export-actions'
import { ImageGrid } from '@/components/patterns/image-optimizer/image-grid'
import { OptimizerControls } from '@/components/patterns/image-optimizer/optimizer-controls'
import { UploadDropzone } from '@/components/patterns/image-optimizer/upload-dropzone'
import { PageHeader } from '@/components/patterns/page-header'
import { PageShell } from '@/components/patterns/page-shell'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { useImageOptimizer } from '@/hooks/use-image-optimizer'

export function HomePage() {
  const optimizer = useImageOptimizer()
  const hasBatch = optimizer.inputImages.length > 1

  return (
    <PageShell>
      <PageHeader
        title="PixelPerfect Image Optimizer"
        description="Compressao, redimensionamento e conversao 100% client-side com Canvas API."
        actions={
          <div className="flex items-center gap-2">
            <Badge variant={hasBatch ? 'warning' : 'muted'}>{hasBatch ? 'Modo batch' : 'Modo single'}</Badge>
            <Button variant="outline" onClick={optimizer.clearAll}>
              Limpar
            </Button>
          </div>
        }
      />
      <section className="grid gap-5">
        <UploadDropzone onFiles={optimizer.handleFiles} />

        {optimizer.inputImages.length > 0 ? (
          <>
            <ImageGrid
              images={optimizer.inputImages}
              selectedId={optimizer.selectedImageId}
              batchItems={optimizer.batchItems}
              processedById={optimizer.processedById}
              onSelect={optimizer.selectImage}
            />

            {optimizer.selectedImage ? (
              <div className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_340px]">
                <EditorLayout
                  selectedImage={optimizer.selectedImage}
                  selectedProcessed={optimizer.selectedProcessed}
                />
                <div className="space-y-4">
                  <OptimizerControls
                    config={optimizer.config}
                    onConfigChange={optimizer.updateConfig}
                    onOutputChange={optimizer.setOutputMimeType}
                  />
                  <ExportActions
                    hasSelectedResult={Boolean(optimizer.selectedProcessed)}
                    hasBatchResults={optimizer.processedList.length > 0}
                    isProcessing={optimizer.mode === 'processing'}
                    isBatchDownloading={optimizer.isBatchDownloading}
                    onProcessSelected={optimizer.processSelectedImage}
                    onProcessBatch={optimizer.processBatch}
                    onDownloadSelected={optimizer.downloadSelected}
                    onDownloadAll={optimizer.downloadAllProcessed}
                  />
                </div>
              </div>
            ) : null}

            {hasBatch ? (
              <BatchStatusList
                items={optimizer.batchItems}
                images={optimizer.inputImages}
                progressPercent={optimizer.progressPercent}
              />
            ) : null}

            {optimizer.warnings.length ? (
              <Card className="border-amber-500/30 bg-amber-500/5">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-base">
                    <AlertTriangleIcon className="size-4 text-amber-400" />
                    Avisos de processamento
                  </CardTitle>
                  <CardDescription>Reveja os pontos abaixo antes de exportar.</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="list-disc space-y-1 pl-5 text-sm text-amber-200">
                    {optimizer.warnings.map((warning) => (
                      <li key={warning}>{warning}</li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ) : null}
          </>
        ) : null}
      </section>
    </PageShell>
  )
}
