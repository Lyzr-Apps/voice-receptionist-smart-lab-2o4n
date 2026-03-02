'use client'

import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Switch } from '@/components/ui/switch'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Checkbox } from '@/components/ui/checkbox'
import { Badge } from '@/components/ui/badge'
import { ScrollArea } from '@/components/ui/scroll-area'
import { FiSave, FiCheck } from 'react-icons/fi'

export default function SettingsSection() {
  const [companyName, setCompanyName] = useState('PaintPro Painting Services')
  const [areasServed, setAreasServed] = useState('Metro Area, Suburbs within 25 miles')
  const [operatingHours, setOperatingHours] = useState('Mon-Fri 8:00 AM - 6:00 PM, Sat 9:00 AM - 2:00 PM')
  const [greeting, setGreeting] = useState('Thank you for calling PaintPro Painting Services! I am your AI receptionist. How can I help you today?')
  const [tone, setTone] = useState('professional')
  const [emailAlerts, setEmailAlerts] = useState(true)
  const [smsAlerts, setSmsAlerts] = useState(false)
  const [savedStates, setSavedStates] = useState<Record<string, boolean>>({})

  const [services, setServices] = useState({
    interior: true,
    exterior: true,
    cabinets: true,
    deckStaining: true,
    commercialPainting: false,
    wallpaperRemoval: true,
    drywallRepair: true,
    colorConsulting: true,
    epoxyFlooring: false,
    pressureWashing: true,
  })

  const [timeSlots] = useState([
    { day: 'Monday', slots: ['9:00 AM', '11:00 AM', '2:00 PM', '4:00 PM'] },
    { day: 'Tuesday', slots: ['9:00 AM', '10:30 AM', '1:00 PM', '3:00 PM'] },
    { day: 'Wednesday', slots: ['9:00 AM', '11:00 AM', '2:00 PM'] },
    { day: 'Thursday', slots: ['10:00 AM', '1:00 PM', '3:30 PM'] },
    { day: 'Friday', slots: ['9:00 AM', '11:00 AM', '2:00 PM'] },
    { day: 'Saturday', slots: ['9:00 AM', '11:00 AM'] },
  ])

  const handleSave = (section: string) => {
    setSavedStates(prev => ({ ...prev, [section]: true }))
    setTimeout(() => {
      setSavedStates(prev => ({ ...prev, [section]: false }))
    }, 2000)
  }

  const toggleService = (key: string) => {
    setServices(prev => ({ ...prev, [key]: !prev[key as keyof typeof prev] }))
  }

  const serviceLabels: Record<string, string> = {
    interior: 'Interior Painting',
    exterior: 'Exterior Painting',
    cabinets: 'Cabinet Refinishing',
    deckStaining: 'Deck & Fence Staining',
    commercialPainting: 'Commercial Painting',
    wallpaperRemoval: 'Wallpaper Removal',
    drywallRepair: 'Drywall Repair',
    colorConsulting: 'Color Consulting',
    epoxyFlooring: 'Epoxy Flooring',
    pressureWashing: 'Pressure Washing',
  }

  return (
    <ScrollArea className="h-[calc(100vh-48px)]">
      <div className="space-y-6 max-w-2xl pr-4">
        <div>
          <h2 className="font-serif text-2xl font-bold tracking-wide text-foreground">Settings</h2>
          <p className="text-sm text-muted-foreground font-sans leading-relaxed">Configure your AI receptionist and business preferences</p>
        </div>

        <Card className="shadow-sm border-border">
          <CardHeader className="pb-3">
            <CardTitle className="font-serif text-lg tracking-wide">Business Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="company-name" className="text-sm font-sans">Company Name</Label>
              <Input
                id="company-name"
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
                className="font-sans"
              />
            </div>

            <div className="space-y-2">
              <Label className="text-sm font-sans">Services Offered</Label>
              <div className="grid grid-cols-2 gap-2">
                {Object.entries(serviceLabels).map(([key, label]) => (
                  <div key={key} className="flex items-center gap-2">
                    <Checkbox
                      id={`svc-${key}`}
                      checked={services[key as keyof typeof services]}
                      onCheckedChange={() => toggleService(key)}
                    />
                    <Label htmlFor={`svc-${key}`} className="text-sm font-sans text-foreground cursor-pointer">{label}</Label>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="areas" className="text-sm font-sans">Areas Served</Label>
              <Input
                id="areas"
                value={areasServed}
                onChange={(e) => setAreasServed(e.target.value)}
                className="font-sans"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="hours" className="text-sm font-sans">Operating Hours</Label>
              <Input
                id="hours"
                value={operatingHours}
                onChange={(e) => setOperatingHours(e.target.value)}
                className="font-sans"
              />
            </div>

            <Button onClick={() => handleSave('business')} className="font-sans">
              {savedStates['business'] ? <><FiCheck className="w-4 h-4 mr-2" /> Saved</> : <><FiSave className="w-4 h-4 mr-2" /> Save Business Info</>}
            </Button>
          </CardContent>
        </Card>

        <Card className="shadow-sm border-border">
          <CardHeader className="pb-3">
            <CardTitle className="font-serif text-lg tracking-wide">Agent Personality</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="greeting" className="text-sm font-sans">Greeting Message</Label>
              <Textarea
                id="greeting"
                value={greeting}
                onChange={(e) => setGreeting(e.target.value)}
                rows={3}
                className="font-sans leading-relaxed"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="tone" className="text-sm font-sans">Tone Preference</Label>
              <Select value={tone} onValueChange={setTone}>
                <SelectTrigger className="font-sans">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="professional">Professional</SelectItem>
                  <SelectItem value="friendly">Friendly</SelectItem>
                  <SelectItem value="casual">Casual</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <Button onClick={() => handleSave('personality')} className="font-sans">
              {savedStates['personality'] ? <><FiCheck className="w-4 h-4 mr-2" /> Saved</> : <><FiSave className="w-4 h-4 mr-2" /> Save Personality</>}
            </Button>
          </CardContent>
        </Card>

        <Card className="shadow-sm border-border">
          <CardHeader className="pb-3">
            <CardTitle className="font-serif text-lg tracking-wide">Calendar Settings</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-sans font-medium text-foreground">Google Calendar Sync</p>
                <p className="text-xs text-muted-foreground font-sans">Connected and syncing appointments</p>
              </div>
              <Badge className="bg-green-100 text-green-800 border-green-200">Connected</Badge>
            </div>

            <div className="space-y-3">
              <p className="text-sm font-sans font-medium text-foreground">Available Estimate Slots</p>
              {timeSlots.map((day) => (
                <div key={day.day} className="flex items-start gap-3">
                  <span className="text-sm font-sans text-muted-foreground w-24 flex-shrink-0 pt-0.5">{day.day}</span>
                  <div className="flex flex-wrap gap-1.5">
                    {Array.isArray(day.slots) && day.slots.map((slot) => (
                      <span key={slot} className="text-xs px-2 py-1 rounded-md bg-background border border-border font-sans">{slot}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <Button onClick={() => handleSave('calendar')} className="font-sans">
              {savedStates['calendar'] ? <><FiCheck className="w-4 h-4 mr-2" /> Saved</> : <><FiSave className="w-4 h-4 mr-2" /> Save Calendar</>}
            </Button>
          </CardContent>
        </Card>

        <Card className="shadow-sm border-border">
          <CardHeader className="pb-3">
            <CardTitle className="font-serif text-lg tracking-wide">Notification Preferences</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-sans font-medium text-foreground">Email Alerts</p>
                <p className="text-xs text-muted-foreground font-sans">Receive email when new leads are captured</p>
              </div>
              <Switch checked={emailAlerts} onCheckedChange={setEmailAlerts} />
            </div>

            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-sans font-medium text-foreground">SMS Alerts</p>
                <p className="text-xs text-muted-foreground font-sans">Receive text message for missed calls</p>
              </div>
              <Switch checked={smsAlerts} onCheckedChange={setSmsAlerts} />
            </div>

            <Button onClick={() => handleSave('notifications')} className="font-sans">
              {savedStates['notifications'] ? <><FiCheck className="w-4 h-4 mr-2" /> Saved</> : <><FiSave className="w-4 h-4 mr-2" /> Save Notifications</>}
            </Button>
          </CardContent>
        </Card>

        <div className="pb-6" />
      </div>
    </ScrollArea>
  )
}
