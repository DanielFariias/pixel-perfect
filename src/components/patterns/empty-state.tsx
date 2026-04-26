import type { ReactNode } from 'react'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { cn } from '@/lib/utils'

type EmptyStateProps = {
  title: string
  description: string
  icon?: ReactNode
  action?: ReactNode
  className?: string
}

export function EmptyState({ title, description, icon, action, className }: EmptyStateProps) {
  return (
    <Card className={cn('border-border/80 bg-card/90 shadow-sm shadow-black/10', className)}>
      <CardHeader className="space-y-3">
        {icon ? (
          <div className="flex size-11 items-center justify-center rounded-lg border border-border/80 bg-muted/40 text-muted-foreground">
            {icon}
          </div>
        ) : null}
        <CardTitle className="text-lg">{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      {action ? <CardContent className="pt-0">{action}</CardContent> : null}
    </Card>
  )
}
