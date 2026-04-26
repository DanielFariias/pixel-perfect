import { createContext, useContext, useMemo, useState, type ComponentProps, type ReactNode } from 'react'

import { cn } from '@/lib/utils'

type TabsContextType = {
  value: string
  onValueChange: (next: string) => void
}

const TabsContext = createContext<TabsContextType | null>(null)

type TabsProps = {
  value?: string
  defaultValue: string
  onValueChange?: (next: string) => void
  children: ReactNode
  className?: string
}

function Tabs({ value, defaultValue, onValueChange, children, className }: TabsProps) {
  const [internalValue, setInternalValue] = useState(defaultValue)
  const resolvedValue = value ?? internalValue

  const context = useMemo(
    () => ({
      value: resolvedValue,
      onValueChange: (next: string) => {
        if (value === undefined) setInternalValue(next)
        onValueChange?.(next)
      },
    }),
    [onValueChange, resolvedValue, value],
  )

  return (
    <TabsContext.Provider value={context}>
      <div className={cn('flex flex-col gap-4', className)}>{children}</div>
    </TabsContext.Provider>
  )
}

function TabsList({ className, ...props }: ComponentProps<'div'>) {
  return (
    <div
      data-slot="tabs-list"
      className={cn(
        'inline-flex w-fit items-center gap-1 rounded-lg border border-border/70 bg-muted/40 p-1',
        className,
      )}
      {...props}
    />
  )
}

type TabsTriggerProps = ComponentProps<'button'> & { value: string }

function TabsTrigger({ value, className, ...props }: TabsTriggerProps) {
  const ctx = useContext(TabsContext)
  if (!ctx) throw new Error('TabsTrigger must be used inside <Tabs>.')
  const active = ctx.value === value

  return (
    <button
      type="button"
      data-slot="tabs-trigger"
      data-state={active ? 'active' : 'inactive'}
      className={cn(
        'rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors',
        active
          ? 'bg-card text-foreground ring-1 ring-border/70'
          : 'text-muted-foreground hover:text-foreground',
        className,
      )}
      onClick={() => ctx.onValueChange(value)}
      {...props}
    />
  )
}

type TabsContentProps = ComponentProps<'div'> & { value: string }

function TabsContent({ value, className, ...props }: TabsContentProps) {
  const ctx = useContext(TabsContext)
  if (!ctx) throw new Error('TabsContent must be used inside <Tabs>.')
  if (ctx.value !== value) return null
  return <div data-slot="tabs-content" className={cn('outline-none', className)} {...props} />
}

export { Tabs, TabsContent, TabsList, TabsTrigger }
