import { kindoraMark } from '../assets'

interface TopAppBarProps {
  title?: string
  streakCount: number
}

export function TopAppBar({ title = 'Kindora', streakCount }: TopAppBarProps) {
  return (
    <header className="kd-topbar">
      <div className="kd-brand">
        <img src={kindoraMark} alt="" className="kd-brand-badge" aria-hidden="true" />
        <h1 className="kd-brand-title">{title}</h1>
      </div>
      <span className="kd-status-chip" aria-label="Current kindness streak">
        {streakCount}d streak
      </span>
    </header>
  )
}
