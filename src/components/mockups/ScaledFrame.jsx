import { useEffect, useRef, useState } from 'react'

/**
 * Scales a fixed Figma coordinate canvas proportionally to fill its responsive container.
 * Ensures zero overflow and exact visual geometry at every viewport width.
 */
export default function ScaledFrame({ width, height, className = '', children }) {
  const ref = useRef(null)
  const [scale, setScale] = useState(1)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const update = () => {
      const next = el.clientWidth / width
      if (next > 0) setScale(next)
    }
    update()
    const observer = new ResizeObserver(update)
    observer.observe(el)
    return () => observer.disconnect()
  }, [width])

  return (
    <div
      ref={ref}
      className={`relative w-full overflow-hidden ${className}`}
      style={{ aspectRatio: `${width} / ${height}` }}
    >
      <div
        className="origin-top-left"
        style={{
          width: `${width}px`,
          height: `${height}px`,
          transform: `scale(${scale})`,
        }}
      >
        {children}
      </div>
    </div>
  )
}

