import type { ReactNode } from 'react'

import { cn } from '@/lib/utils'

type PageShellProps = {
  children: ReactNode
  className?: string
}

export function PageShell({ children, className }: PageShellProps) {
  return (
    <main
      className={cn(
        'mx-auto flex min-h-dvh w-full max-w-6xl flex-col gap-8 px-4 py-8 pb-28 sm:px-6 sm:py-10 sm:pb-32 lg:gap-10',
        className,
      )}
    >
      {children}
    </main>
  )
}
