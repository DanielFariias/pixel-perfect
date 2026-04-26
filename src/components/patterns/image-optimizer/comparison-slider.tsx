import { useMemo, useState } from 'react'

type ComparisonSliderProps = {
  beforeSrc: string
  afterSrc: string
  beforeAlt: string
  afterAlt: string
}

export function ComparisonSlider({ beforeSrc, afterSrc, beforeAlt, afterAlt }: ComparisonSliderProps) {
  const [position, setPosition] = useState(50)
  const clipPath = useMemo(() => `inset(0 ${100 - position}% 0 0)`, [position])

  return (
    <div className="space-y-3">
      <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-border/70 bg-muted/30">
        <img src={beforeSrc} alt={beforeAlt} className="absolute inset-0 h-full w-full object-contain" />
        <img
          src={afterSrc}
          alt={afterAlt}
          className="absolute inset-0 h-full w-full object-contain"
          style={{ clipPath }}
        />
        <div className="pointer-events-none absolute inset-y-0 z-10" style={{ left: `${position}%` }}>
          <div className="-ml-px h-full w-0.5 bg-primary/80" />
        </div>
      </div>
      <input
        type="range"
        min={0}
        max={100}
        value={position}
        onChange={(event) => setPosition(Number(event.target.value))}
        className="h-2 w-full cursor-pointer accent-primary"
        aria-label="Comparação antes e depois"
      />
    </div>
  )
}
