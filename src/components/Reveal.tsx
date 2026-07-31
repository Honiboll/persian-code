import type { CSSProperties, ElementType, ReactNode } from 'react'
import { useReveal } from '../hooks/useReveal'

type Props = {
  children: ReactNode
  className?: string
  as?: 'div' | 'section' | 'article' | 'li'
  delayMs?: number
}

export function Reveal({
  children,
  className = '',
  as: Tag = 'div',
  delayMs = 0,
}: Props) {
  const { ref, visible } = useReveal()
  const style: CSSProperties | undefined = delayMs
    ? { transitionDelay: `${delayMs}ms` }
    : undefined
  const Component = Tag as ElementType

  return (
    <Component
      ref={ref}
      className={`reveal ${visible ? 'is-visible' : ''} ${className}`.trim()}
      style={style}
    >
      {children}
    </Component>
  )
}
