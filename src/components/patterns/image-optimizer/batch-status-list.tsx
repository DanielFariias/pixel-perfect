import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import type { BatchItemState, InputImage } from '@/lib/image/types'

type BatchStatusListProps = {
  items: BatchItemState[]
  images: InputImage[]
  progressPercent: number
}

function labelForStatus(status: BatchItemState['status']) {
  if (status === 'done') return <Badge variant="success">Concluido</Badge>
  if (status === 'processing') return <Badge variant="warning">Processando</Badge>
  if (status === 'error') return <Badge variant="destructive">Erro</Badge>
  return <Badge variant="muted">Aguardando</Badge>
}

export function BatchStatusList({ items, images, progressPercent }: BatchStatusListProps) {
  return (
    <Card className="border-border/70 bg-card/90">
      <CardHeader>
        <CardTitle className="text-base">Fila de processamento</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-1">
          <div className="h-2 overflow-hidden rounded-full bg-muted/40">
            <div
              className="h-full rounded-full bg-primary transition-all"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
          <p className="text-xs text-muted-foreground">Progresso total: {progressPercent.toFixed(0)}%</p>
        </div>
        <ul className="space-y-2">
          {items.map((item) => {
            const imageName = images.find((image) => image.id === item.imageId)?.fileName ?? item.imageId

            return (
              <li
                key={item.imageId}
                className="flex items-center justify-between gap-2 rounded-md border border-border/60 bg-background/30 px-2.5 py-2"
              >
                <span className="truncate text-sm">{imageName}</span>
                {labelForStatus(item.status)}
              </li>
            )
          })}
        </ul>
      </CardContent>
    </Card>
  )
}
