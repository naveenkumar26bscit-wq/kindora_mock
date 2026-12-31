import { BookOpen, HeartHandshake, Target, Users } from 'lucide-react'
import type { QuickActionIconName, QuickActionItem } from '../types'

const ICON_MAP = {
  heartHandshake: HeartHandshake,
  users: Users,
  target: Target,
  bookOpen: BookOpen,
} satisfies Record<QuickActionIconName, typeof HeartHandshake>

interface ActionCardProps {
  item: QuickActionItem
  onPress: (item: QuickActionItem) => void
}

export function ActionCard({ item, onPress }: ActionCardProps) {
  const Icon = ICON_MAP[item.icon]

  return (
    <button type="button" className="kd-card" onClick={() => onPress(item)}>
      <span className="kd-card-icon" aria-hidden="true">
        <Icon size={22} strokeWidth={2} />
      </span>
      <span className="kd-card-title">{item.title}</span>
      <span className="kd-card-sub">{item.sub}</span>
    </button>
  )
}
