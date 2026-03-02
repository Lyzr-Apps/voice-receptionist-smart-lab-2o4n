'use client'

import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Switch } from '@/components/ui/switch'
import { Label } from '@/components/ui/label'
import { ScrollArea } from '@/components/ui/scroll-area'
import { FiPhone, FiUserPlus, FiCalendar, FiPhoneMissed } from 'react-icons/fi'

const MOCK_STATS = [
  { label: 'Calls Today', value: 12, icon: FiPhone, change: '+3 from yesterday' },
  { label: 'New Leads', value: 5, icon: FiUserPlus, change: '+2 from yesterday' },
  { label: 'Appointments Booked', value: 3, icon: FiCalendar, change: '1 pending' },
  { label: 'Missed Calls', value: 1, icon: FiPhoneMissed, change: 'Callback scheduled' },
]

const MOCK_LEADS = [
  { id: 1, name: 'Sarah Johnson', projectType: 'Interior - Living Room & Kitchen', status: 'New', date: 'Mar 2, 2026' },
  { id: 2, name: 'Mike Chen', projectType: 'Exterior - Full House', status: 'Booked', date: 'Mar 1, 2026' },
  { id: 3, name: 'Lisa Rodriguez', projectType: 'Cabinet Refinishing', status: 'Contacted', date: 'Feb 28, 2026' },
  { id: 4, name: 'James Wilson', projectType: 'Interior - Master Bedroom', status: 'New', date: 'Feb 28, 2026' },
  { id: 5, name: 'Emily Davis', projectType: 'Exterior - Deck Staining', status: 'Booked', date: 'Feb 27, 2026' },
]

const MOCK_APPOINTMENTS = [
  { id: 1, name: 'Mike Chen', date: 'Mar 3, 2026', time: '10:00 AM', project: 'Exterior - Full House' },
  { id: 2, name: 'Emily Davis', date: 'Mar 4, 2026', time: '2:00 PM', project: 'Deck Staining' },
  { id: 3, name: 'Sarah Johnson', date: 'Mar 5, 2026', time: '9:30 AM', project: 'Interior Painting' },
  { id: 4, name: 'Robert Kim', date: 'Mar 6, 2026', time: '11:00 AM', project: 'Garage Floor Coating' },
  { id: 5, name: 'Anna Thompson', date: 'Mar 7, 2026', time: '1:00 PM', project: 'Nursery Painting' },
]

function getStatusColor(status: string) {
  switch (status) {
    case 'New': return 'bg-blue-100 text-blue-800 border-blue-200'
    case 'Contacted': return 'bg-amber-100 text-amber-800 border-amber-200'
    case 'Booked': return 'bg-green-100 text-green-800 border-green-200'
    case 'Converted': return 'bg-purple-100 text-purple-800 border-purple-200'
    default: return 'bg-muted text-muted-foreground'
  }
}

interface DashboardSectionProps {
  showSample: boolean
  onToggleSample: (val: boolean) => void
}

export default function DashboardSection({ showSample, onToggleSample }: DashboardSectionProps) {
  const [aiActive, setAiActive] = useState(true)

  const stats = showSample ? MOCK_STATS : MOCK_STATS.map(s => ({ ...s, value: 0, change: 'No data yet' }))
  const leads = showSample ? MOCK_LEADS : []
  const appointments = showSample ? MOCK_APPOINTMENTS : []

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-serif text-2xl font-bold tracking-wide text-foreground">Dashboard</h2>
          <p className="text-sm text-muted-foreground font-sans leading-relaxed">Overview of your AI receptionist activity</p>
        </div>
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2">
            <Label htmlFor="sample-toggle" className="text-sm text-muted-foreground font-sans">Sample Data</Label>
            <Switch id="sample-toggle" checked={showSample} onCheckedChange={onToggleSample} />
          </div>
          <div className="flex items-center gap-2">
            <Label htmlFor="ai-toggle" className="text-sm text-muted-foreground font-sans">AI Active</Label>
            <Switch id="ai-toggle" checked={aiActive} onCheckedChange={setAiActive} />
            <span className={`inline-flex h-2 w-2 rounded-full ${aiActive ? 'bg-green-500' : 'bg-red-400'}`} />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, i) => {
          const Icon = stat.icon
          return (
            <Card key={i} className="shadow-sm border-border">
              <CardContent className="p-5">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground font-sans tracking-wide">{stat.label}</p>
                    <p className="font-serif text-3xl font-bold text-foreground mt-1">{stat.value}</p>
                    <p className="text-xs text-muted-foreground mt-1 font-sans">{stat.change}</p>
                  </div>
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Icon className="w-5 h-5 text-primary" />
                  </div>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="shadow-sm border-border">
          <CardHeader className="pb-3">
            <CardTitle className="font-serif text-lg tracking-wide">Recent Leads</CardTitle>
          </CardHeader>
          <CardContent>
            {leads.length === 0 ? (
              <div className="text-center py-8">
                <FiUserPlus className="w-8 h-8 text-muted-foreground mx-auto mb-2" />
                <p className="text-sm text-muted-foreground font-sans">No leads yet. Enable Sample Data to see examples.</p>
              </div>
            ) : (
              <ScrollArea className="h-[300px]">
                <div className="space-y-3">
                  {leads.map((lead) => (
                    <div key={lead.id} className="flex items-center justify-between p-3 rounded-lg bg-background border border-border/50">
                      <div className="space-y-1">
                        <p className="text-sm font-medium font-sans text-foreground">{lead.name}</p>
                        <p className="text-xs text-muted-foreground font-sans">{lead.projectType}</p>
                      </div>
                      <div className="flex flex-col items-end gap-1">
                        <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium border ${getStatusColor(lead.status)}`}>{lead.status}</span>
                        <span className="text-xs text-muted-foreground">{lead.date}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </ScrollArea>
            )}
          </CardContent>
        </Card>

        <Card className="shadow-sm border-border">
          <CardHeader className="pb-3">
            <CardTitle className="font-serif text-lg tracking-wide">Upcoming Appointments</CardTitle>
          </CardHeader>
          <CardContent>
            {appointments.length === 0 ? (
              <div className="text-center py-8">
                <FiCalendar className="w-8 h-8 text-muted-foreground mx-auto mb-2" />
                <p className="text-sm text-muted-foreground font-sans">No appointments scheduled. Enable Sample Data to see examples.</p>
              </div>
            ) : (
              <ScrollArea className="h-[300px]">
                <div className="space-y-3">
                  {appointments.map((appt) => (
                    <div key={appt.id} className="flex items-center gap-4 p-3 rounded-lg bg-background border border-border/50">
                      <div className="w-12 h-12 rounded-lg bg-accent/10 flex flex-col items-center justify-center flex-shrink-0">
                        <span className="text-xs font-medium text-accent">{appt.date.split(',')[0].split(' ')[0]}</span>
                        <span className="text-sm font-bold text-accent">{appt.date.split(',')[0].split(' ')[1]}</span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium font-sans text-foreground">{appt.name}</p>
                        <p className="text-xs text-muted-foreground font-sans">{appt.project}</p>
                      </div>
                      <span className="text-xs text-muted-foreground font-sans whitespace-nowrap">{appt.time}</span>
                    </div>
                  ))}
                </div>
              </ScrollArea>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
