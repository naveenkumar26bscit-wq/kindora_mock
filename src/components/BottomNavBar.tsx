import type { ComponentType } from 'react'
import { BarChart3, BookOpen, Home, Sparkles, User } from 'lucide-react'
import type { TabId } from '../types'

interface IconProps {
  size?: number
  strokeWidth?: number
}

interface NavItem {
  id: TabId
  label: string
  Icon: ComponentType<IconProps>
}

const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home', Icon: Home },
  { id: 'learn', label: 'Learn', Icon: BookOpen },
  { id: 'practice', label: 'Practice', Icon: Sparkles },
  { id: 'progress', label: 'Progress', Icon: BarChart3 },
  { id: 'profile', label: 'Profile', Icon: User },
]

interface BottomNavBarProps {
  activeTab: TabId
  onSelectTab: (tab: TabId) => void
}

export function BottomNavBar({ activeTab, onSelectTab }: BottomNavBarProps) {
  return (
    <nav className="kd-bottom-nav" aria-label="Primary navigation">
      {NAV_ITEMS.map(({ id, label, Icon }) => {
        const isActive = activeTab === id
        return (
          <button
            key={id}
            type="button"
            className={`kd-nav-item ${isActive ? 'is-active' : ''}`}
            aria-current={isActive ? 'page' : undefined}
            onClick={() => onSelectTab(id)}
          >
            <span className="kd-nav-pill" aria-hidden="true">
              <Icon size={20} strokeWidth={isActive ? 2.4 : 1.9} />
            </span>
            <span>{label}</span>
          </button>
        )
      })}
    </nav>
  )
}
