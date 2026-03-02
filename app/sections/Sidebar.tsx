'use client'

import { FiHome, FiPhone, FiUsers, FiClock, FiSettings } from 'react-icons/fi'

interface SidebarProps {
  activeSection: string
  onNavigate: (section: string) => void
}

const navItems = [
  { id: 'dashboard', label: 'Dashboard', icon: FiHome },
  { id: 'voice-call', label: 'Voice Call', icon: FiPhone },
  { id: 'leads', label: 'Leads', icon: FiUsers },
  { id: 'call-history', label: 'Call History', icon: FiClock },
  { id: 'settings', label: 'Settings', icon: FiSettings },
]

export default function Sidebar({ activeSection, onNavigate }: SidebarProps) {
  return (
    <aside className="w-64 h-screen flex flex-col border-r border-sidebar-border bg-sidebar text-sidebar-foreground">
      <div className="p-6 border-b border-sidebar-border">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center">
            <FiPhone className="w-5 h-5 text-primary-foreground" />
          </div>
          <div>
            <h1 className="font-serif text-xl font-bold tracking-wide text-foreground">PaintPro</h1>
            <p className="text-xs text-muted-foreground tracking-wide">AI Receptionist</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 p-4 space-y-1">
        {navItems.map((item) => {
          const Icon = item.icon
          const isActive = activeSection === item.id
          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-sans tracking-wide transition-all duration-200 ${isActive ? 'bg-primary text-primary-foreground shadow-sm' : 'text-muted-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground'}`}
            >
              <Icon className="w-5 h-5 flex-shrink-0" />
              <span>{item.label}</span>
            </button>
          )
        })}
      </nav>

      <div className="p-4 border-t border-sidebar-border">
        <div className="flex items-center gap-3 px-4 py-3">
          <span className="relative flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
          </span>
          <div>
            <p className="text-xs font-sans font-medium text-foreground">AI Receptionist</p>
            <p className="text-xs text-muted-foreground">Active</p>
          </div>
        </div>
      </div>
    </aside>
  )
}
