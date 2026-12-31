import type { ReactNode } from 'react'

interface InfoPanelProps {
  title: string
  description: string
  children?: ReactNode
}

export function InfoPanel({ title, description, children }: InfoPanelProps) {
  return (
    <section className="kd-panel">
      <h2>{title}</h2>
      <p>{description}</p>
      {children}
    </section>
  )
}
