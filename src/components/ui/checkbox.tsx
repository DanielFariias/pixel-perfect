import type { ComponentProps } from 'react'
import { CheckIcon } from 'lucide-react'

import { cn } from '@/lib/utils'

type CheckboxProps = Omit<ComponentProps<'input'>, 'type'> & {
  containerClassName?: string
}

function Checkbox({ className, containerClassName, ...props }: CheckboxProps) {
  return (
    <label className={cn('inline-flex items-center gap-2', containerClassName)}>
      <span className="relative inline-flex">
        <input
          type="checkbox"
          data-slot="checkbox"
          className={cn(
            'peer size-4 appearance-none rounded-[5px] border border-input bg-transparent transition-colors outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 checked:border-primary checked:bg-primary disabled:cursor-not-allowed disabled:opacity-50',
            className,
          )}
          {...props}
        />
        <CheckIcon className="pointer-events-none absolute inset-0 m-auto hidden size-3 text-primary-foreground peer-checked:block" />
      </span>
    </label>
  )
}

export { Checkbox }
