import type { ReactNode } from 'react'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { cn } from '@/lib/utils'

type DataCardProps = {
  label: string
  value: string
  hint?: string
  icon?: ReactNode
  className?: string
}

export function DataCard({ label, value, hint, icon, className }: DataCardProps) {
  return (
    <Card className={cn('border-border/80 bg-card/95', className)} size="sm">
      <CardHeader className="space-y-1">
        <div className="flex items-center justify-between gap-2">
          <CardTitle className="text-xs tracking-wide text-muted-foreground uppercase">{label}</CardTitle>
          {icon}
        </div>
      </CardHeader>
      <CardContent className="space-y-1">
        <p className="text-xl font-semibold tracking-tight text-foreground">{value}</p>
        {hint ? <p className="text-xs text-muted-foreground">{hint}</p> : null}
      </CardContent>
    </Card>
  )
}
