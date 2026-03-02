'use client'

import { useState } from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { FiSearch, FiChevronDown, FiChevronUp, FiMail, FiPhone, FiCalendar, FiMapPin, FiDollarSign, FiClock, FiUsers } from 'react-icons/fi'

interface Lead {
  id: number
  name: string
  phone: string
  email: string
  projectType: string
  projectScope: string
  budgetRange: string
  timeline: string
  referralSource: string
  status: string
  dateAdded: string
  callSummary: string
}

const MOCK_LEADS: Lead[] = [
  {
    id: 1, name: 'Sarah Johnson', phone: '(555) 234-5678', email: 'sarah.j@email.com',
    projectType: 'Interior', projectScope: 'Living Room & Kitchen - approx. 800 sq ft, walls and ceiling',
    budgetRange: '$3,000-$5,000', timeline: 'Next 2 weeks', referralSource: 'Google Search',
    status: 'New', dateAdded: 'Mar 2, 2026',
    callSummary: 'Interested in repainting her main living areas. Prefers neutral tones with an accent wall in the living room. Mentioned minor drywall repair needed near kitchen window.'
  },
  {
    id: 2, name: 'Mike Chen', phone: '(555) 345-6789', email: 'mike.chen@email.com',
    projectType: 'Exterior', projectScope: 'Full house exterior - 2-story colonial, approx. 2,400 sq ft',
    budgetRange: '$5,000-$8,000', timeline: 'Within a month', referralSource: 'Neighbor Referral',
    status: 'Booked', dateAdded: 'Mar 1, 2026',
    callSummary: 'Neighbor recommended our services. House needs full exterior repaint including trim and shutters. Current paint is peeling in several areas. Scheduled estimate for Mar 3.'
  },
  {
    id: 3, name: 'Lisa Rodriguez', phone: '(555) 456-7890', email: 'lisa.r@email.com',
    projectType: 'Interior', projectScope: 'Cabinet Refinishing - full kitchen, 28 cabinet doors, oak to white',
    budgetRange: '$2,000-$3,000', timeline: 'Flexible', referralSource: 'Yard Sign',
    status: 'Contacted', dateAdded: 'Feb 28, 2026',
    callSummary: 'Wants kitchen cabinets refinished from natural oak to a white/cream finish. Considering soft-close hinge upgrade as well. Sent follow-up email with portfolio examples.'
  },
  {
    id: 4, name: 'James Wilson', phone: '(555) 567-8901', email: 'jwilson@email.com',
    projectType: 'Interior', projectScope: 'Master Bedroom & Bathroom - accent walls, 450 sq ft total',
    budgetRange: '$1,500-$2,500', timeline: 'Next 2 weeks', referralSource: 'Yelp Review',
    status: 'New', dateAdded: 'Feb 28, 2026',
    callSummary: 'Planning bedroom refresh with dark accent wall behind headboard. Bathroom needs moisture-resistant paint. Interested in Benjamin Moore colors.'
  },
  {
    id: 5, name: 'Emily Davis', phone: '(555) 678-9012', email: 'emily.d@email.com',
    projectType: 'Exterior', projectScope: 'Deck Staining - 400 sq ft composite deck with railings',
    budgetRange: '$800-$1,200', timeline: 'Before summer', referralSource: 'Google Search',
    status: 'Booked', dateAdded: 'Feb 27, 2026',
    callSummary: 'Composite deck needs cleaning and staining before summer season. Also interested in staining the pergola attached to deck. Estimate scheduled for Mar 4.'
  },
  {
    id: 6, name: 'Robert Kim', phone: '(555) 789-0123', email: 'rkim@email.com',
    projectType: 'Interior', projectScope: 'Garage Floor Epoxy Coating - 2-car garage, 400 sq ft',
    budgetRange: '$1,200-$1,800', timeline: 'Within a month', referralSource: 'Facebook Ad',
    status: 'Contacted', dateAdded: 'Feb 26, 2026',
    callSummary: 'Interested in epoxy floor coating for 2-car garage. Wants flake finish in gray tones. Floor has some minor cracks that need filling. Sent estimate via email.'
  },
]

function getStatusBadge(status: string) {
  switch (status) {
    case 'New': return 'bg-blue-100 text-blue-800 border-blue-200'
    case 'Contacted': return 'bg-amber-100 text-amber-800 border-amber-200'
    case 'Booked': return 'bg-green-100 text-green-800 border-green-200'
    case 'Converted': return 'bg-purple-100 text-purple-800 border-purple-200'
    default: return 'bg-muted text-muted-foreground'
  }
}

function getTypeBadge(type: string) {
  return type === 'Interior'
    ? 'bg-indigo-100 text-indigo-800 border-indigo-200'
    : 'bg-orange-100 text-orange-800 border-orange-200'
}

interface LeadsSectionProps {
  showSample: boolean
}

export default function LeadsSection({ showSample }: LeadsSectionProps) {
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [typeFilter, setTypeFilter] = useState('all')
  const [expandedId, setExpandedId] = useState<number | null>(null)

  const leads = showSample ? MOCK_LEADS : []

  const filtered = leads.filter((lead) => {
    const matchSearch = lead.name.toLowerCase().includes(search.toLowerCase()) || lead.email.toLowerCase().includes(search.toLowerCase())
    const matchStatus = statusFilter === 'all' || lead.status === statusFilter
    const matchType = typeFilter === 'all' || lead.projectType === typeFilter
    return matchSearch && matchStatus && matchType
  })

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-serif text-2xl font-bold tracking-wide text-foreground">Leads</h2>
        <p className="text-sm text-muted-foreground font-sans leading-relaxed">Manage inquiries captured by the AI receptionist</p>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search by name or email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-10 font-sans"
          />
        </div>
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-[160px] font-sans">
            <SelectValue placeholder="Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Status</SelectItem>
            <SelectItem value="New">New</SelectItem>
            <SelectItem value="Contacted">Contacted</SelectItem>
            <SelectItem value="Booked">Booked</SelectItem>
            <SelectItem value="Converted">Converted</SelectItem>
          </SelectContent>
        </Select>
        <Select value={typeFilter} onValueChange={setTypeFilter}>
          <SelectTrigger className="w-[160px] font-sans">
            <SelectValue placeholder="Type" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Types</SelectItem>
            <SelectItem value="Interior">Interior</SelectItem>
            <SelectItem value="Exterior">Exterior</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {filtered.length === 0 ? (
        <Card className="shadow-sm border-border">
          <CardContent className="py-12 text-center">
            <FiUsers className="w-10 h-10 text-muted-foreground mx-auto mb-3" />
            <p className="text-sm text-muted-foreground font-sans">
              {showSample ? 'No leads match your filters.' : 'No leads yet. Enable Sample Data on the Dashboard to see examples, or start a voice call to capture new leads.'}
            </p>
          </CardContent>
        </Card>
      ) : (
        <ScrollArea className="h-[calc(100vh-240px)]">
          <div className="space-y-3 pr-2">
            {filtered.map((lead) => (
              <Card key={lead.id} className="shadow-sm border-border overflow-hidden">
                <CardContent className="p-0">
                  <button
                    className="w-full p-4 text-left"
                    onClick={() => setExpandedId(expandedId === lead.id ? null : lead.id)}
                  >
                    <div className="flex items-start justify-between">
                      <div className="space-y-1.5">
                        <div className="flex items-center gap-2">
                          <p className="text-sm font-medium font-sans text-foreground">{lead.name}</p>
                          <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium border ${getStatusBadge(lead.status)}`}>{lead.status}</span>
                          <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium border ${getTypeBadge(lead.projectType)}`}>{lead.projectType}</span>
                        </div>
                        <p className="text-xs text-muted-foreground font-sans">{lead.projectScope}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-muted-foreground">{lead.dateAdded}</span>
                        {expandedId === lead.id ? <FiChevronUp className="w-4 h-4 text-muted-foreground" /> : <FiChevronDown className="w-4 h-4 text-muted-foreground" />}
                      </div>
                    </div>
                  </button>

                  {expandedId === lead.id && (
                    <div className="px-4 pb-4 space-y-4 border-t border-border/50 pt-4">
                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                        <div className="flex items-center gap-2">
                          <FiPhone className="w-3.5 h-3.5 text-muted-foreground flex-shrink-0" />
                          <span className="text-sm font-sans text-foreground">{lead.phone}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <FiMail className="w-3.5 h-3.5 text-muted-foreground flex-shrink-0" />
                          <span className="text-sm font-sans text-foreground truncate">{lead.email}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <FiDollarSign className="w-3.5 h-3.5 text-muted-foreground flex-shrink-0" />
                          <span className="text-sm font-sans text-foreground">{lead.budgetRange}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <FiClock className="w-3.5 h-3.5 text-muted-foreground flex-shrink-0" />
                          <span className="text-sm font-sans text-foreground">{lead.timeline}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <FiMapPin className="w-3.5 h-3.5 text-muted-foreground flex-shrink-0" />
                          <span className="text-sm font-sans text-foreground">{lead.referralSource}</span>
                        </div>
                      </div>

                      <div className="space-y-1.5">
                        <p className="text-xs text-muted-foreground font-sans uppercase tracking-wider font-medium">Call Summary</p>
                        <p className="text-sm font-sans text-foreground leading-relaxed bg-background p-3 rounded-lg">{lead.callSummary}</p>
                      </div>

                      <div className="flex gap-2">
                        <Button variant="secondary" size="sm" className="font-sans text-xs">Mark Contacted</Button>
                        <Button variant="secondary" size="sm" className="font-sans text-xs">
                          <FiCalendar className="w-3.5 h-3.5 mr-1" />
                          Schedule Follow-up
                        </Button>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </ScrollArea>
      )}
    </div>
  )
}
