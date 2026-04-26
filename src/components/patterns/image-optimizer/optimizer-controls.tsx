import type { OptimizationConfig, OutputImageMimeType } from '@/lib/image/types'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select } from '@/components/ui/select'
import { Switch } from '@/components/ui/switch'

type OptimizerControlsProps = {
  config: OptimizationConfig
  onConfigChange: (patch: Partial<OptimizationConfig>) => void
  onOutputChange: (mimeType: OutputImageMimeType) => void
}

export function OptimizerControls({ config, onConfigChange, onOutputChange }: OptimizerControlsProps) {
  return (
    <section className="grid gap-4 rounded-xl border border-border/70 bg-card/90 p-4">
      <div className="grid gap-1.5">
        <Label htmlFor="quality">Qualidade ({config.quality}%)</Label>
        <Input
          id="quality"
          type="range"
          min={0}
          max={100}
          value={config.quality}
          onChange={(event) => onConfigChange({ quality: Number(event.target.value) })}
        />
      </div>

      <div className="grid gap-1.5">
        <Label htmlFor="output">Formato de saída</Label>
        <Select
          id="output"
          value={config.outputMimeType}
          onChange={(event) => onOutputChange(event.target.value as OutputImageMimeType)}
        >
          <option value="image/jpeg">JPG</option>
          <option value="image/png">PNG</option>
          <option value="image/webp">WebP</option>
          <option value="image/avif">AVIF</option>
        </Select>
      </div>

      <div className="grid gap-2 rounded-lg border border-border/60 bg-muted/20 p-3">
        <div className="flex items-center justify-between">
          <Label htmlFor="resize-mode">Modo de redimensionamento</Label>
          <Select
            id="resize-mode"
            value={config.resizeMode}
            className="max-w-36"
            onChange={(event) =>
              onConfigChange({ resizeMode: event.target.value as OptimizationConfig['resizeMode'] })
            }
          >
            <option value="scale">Escala</option>
            <option value="dimensions">Dimensões</option>
          </Select>
        </div>

        {config.resizeMode === 'scale' ? (
          <div className="grid gap-1.5">
            <Label htmlFor="scale">Escala ({config.scalePercent}%)</Label>
            <Input
              id="scale"
              type="range"
              min={1}
              max={200}
              value={config.scalePercent}
              onChange={(event) => onConfigChange({ scalePercent: Number(event.target.value) })}
            />
          </div>
        ) : (
          <div className="grid gap-2 sm:grid-cols-2">
            <div className="grid gap-1.5">
              <Label htmlFor="width">Largura</Label>
              <Input
                id="width"
                type="number"
                min={1}
                value={config.width ?? ''}
                onChange={(event) =>
                  onConfigChange({ width: event.target.value ? Number(event.target.value) : null })
                }
              />
            </div>
            <div className="grid gap-1.5">
              <Label htmlFor="height">Altura</Label>
              <Input
                id="height"
                type="number"
                min={1}
                value={config.height ?? ''}
                onChange={(event) =>
                  onConfigChange({ height: event.target.value ? Number(event.target.value) : null })
                }
              />
            </div>
          </div>
        )}

        <div className="flex items-center justify-between rounded-md border border-border/60 bg-background/40 px-2.5 py-2">
          <p className="text-sm">Manter proporção</p>
          <Switch checked={config.keepAspectRatio} onCheckedChange={(checked) => onConfigChange({ keepAspectRatio: checked })} />
        </div>
      </div>
    </section>
  )
}
