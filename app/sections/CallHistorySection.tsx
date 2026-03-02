'use client'

import { useState } from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { ScrollArea } from '@/components/ui/scroll-area'
import { FiClock, FiChevronDown, FiChevronUp, FiPhone } from 'react-icons/fi'

interface CallEntry {
  id: number
  callerName: string
  date: string
  time: string
  duration: string
  outcome: string
  transcript: string[]
}

const MOCK_CALLS: CallEntry[] = [
  {
    id: 1, callerName: 'Sarah Johnson', date: 'Mar 2, 2026', time: '2:15 PM', duration: '4:32',
    outcome: 'Appointment Booked',
    transcript: [
      'Agent: Thank you for calling PaintPro! How can I help you today?',
      'Caller: Hi, I am looking to get my living room and kitchen repainted.',
      'Agent: Great choice! I would love to help you with that. Can I get your name?',
      'Caller: Sarah Johnson.',
      'Agent: Thank you, Sarah. Could you tell me a bit about the space? How many rooms and approximate square footage?',
      'Caller: The living room is about 500 square feet and the kitchen is about 300. So 800 total.',
      'Agent: Perfect. And do you have a timeline in mind?',
      'Caller: Ideally within the next two weeks.',
      'Agent: I have an opening for an estimate on March 5th at 9:30 AM. Would that work?',
      'Caller: That sounds perfect!',
    ]
  },
  {
    id: 2, callerName: 'Mike Chen', date: 'Mar 1, 2026', time: '10:45 AM', duration: '6:18',
    outcome: 'Appointment Booked',
    transcript: [
      'Agent: PaintPro, this is your AI receptionist. How may I assist you?',
      'Caller: My neighbor had you guys do their house and it looked amazing. I need my exterior done.',
      'Agent: Thank you! We love referrals. What is your name?',
      'Caller: Mike Chen.',
      'Agent: Mike, can you describe your home and what you are looking for?',
      'Caller: It is a 2-story colonial. The paint is peeling in a few spots, needs a complete redo.',
      'Agent: Understood. I have March 3rd at 10 AM available for an estimate. Shall I book that?',
      'Caller: Yes, please.',
    ]
  },
  {
    id: 3, callerName: 'Lisa Rodriguez', date: 'Feb 28, 2026', time: '3:30 PM', duration: '5:05',
    outcome: 'Info Request',
    transcript: [
      'Agent: Hello, thank you for calling PaintPro! How can I help?',
      'Caller: I am interested in getting my kitchen cabinets refinished.',
      'Agent: Absolutely! Cabinet refinishing is one of our specialties. What is your name?',
      'Caller: Lisa Rodriguez.',
      'Agent: Lisa, can you tell me about the cabinets? Material, number of doors, and the finish you are looking for?',
      'Caller: They are oak, 28 doors total, and I want to go from natural to white.',
      'Agent: That will be a beautiful transformation. Can I schedule an in-home estimate?',
      'Caller: I am not ready to commit yet. Can you send me some portfolio examples first?',
      'Agent: Of course! I will have our team send those to your email right away.',
    ]
  },
  {
    id: 4, callerName: 'Unknown Caller', date: 'Feb 28, 2026', time: '12:10 PM', duration: '0:00',
    outcome: 'Missed',
    transcript: ['Call was not answered. Voicemail left.']
  },
  {
    id: 5, callerName: 'James Wilson', date: 'Feb 28, 2026', time: '9:20 AM', duration: '3:45',
    outcome: 'Info Request',
    transcript: [
      'Agent: Good morning! You have reached PaintPro. How can I assist you?',
      'Caller: Hi, I want to repaint my master bedroom and bathroom.',
      'Agent: I would be happy to help! Could I get your name?',
      'Caller: James Wilson.',
      'Agent: James, tell me more about what you are envisioning.',
      'Caller: I want a dark accent wall behind the headboard and moisture-resistant paint in the bathroom.',
      'Agent: Great choices. Do you have a budget range in mind?',
      'Caller: Between 1,500 and 2,500 dollars.',
    ]
  },
  {
    id: 6, callerName: 'Emily Davis', date: 'Feb 27, 2026', time: '4:00 PM', duration: '3:12',
    outcome: 'Appointment Booked',
    transcript: [
      'Agent: PaintPro, how can I help you today?',
      'Caller: I need my deck stained before summer.',
      'Agent: Deck staining is a great way to protect and beautify your outdoor space! Your name?',
      'Caller: Emily Davis.',
      'Agent: Emily, can you describe the deck?',
      'Caller: It is a 400 square foot composite deck with railings.',
      'Agent: I can book an estimate for March 4th at 2 PM. Does that work?',
      'Caller: Perfect, thank you!',
    ]
  },
  {
    id: 7, callerName: 'Robert Kim', date: 'Feb 26, 2026', time: '11:30 AM', duration: '4:50',
    outcome: 'Info Request',
    transcript: [
      'Agent: Thank you for calling PaintPro!',
      'Caller: I am looking into epoxy floor coating for my garage.',
      'Agent: Epoxy floors are fantastic for garages. What is your name?',
      'Caller: Robert Kim.',
      'Agent: Robert, how large is the garage?',
      'Caller: Standard 2-car garage, about 400 square feet. There are some cracks that need fixing.',
      'Agent: We can definitely handle that. Our team will assess the repairs during the estimate.',
    ]
  },
  {
    id: 8, callerName: 'Unknown Caller', date: 'Feb 25, 2026', time: '8:45 AM', duration: '0:00',
    outcome: 'Missed',
    transcript: ['Call was not answered. No voicemail left.']
  },
  {
    id: 9, callerName: 'Anna Thompson', date: 'Feb 25, 2026', time: '1:15 PM', duration: '2:58',
    outcome: 'Appointment Booked',
    transcript: [
      'Agent: Hello, PaintPro here! How may I help you?',
      'Caller: We are expecting a baby and need the nursery painted.',
      'Agent: Congratulations! We would love to help. Your name?',
      'Caller: Anna Thompson.',
      'Agent: What are you thinking for colors and is there a timeline?',
      'Caller: Soft green and white. We need it done within 3 weeks.',
      'Agent: I have March 7th at 1 PM for an estimate. Would that work?',
      'Caller: Yes, that is great!',
    ]
  },
  {
    id: 10, callerName: 'David Martinez', date: 'Feb 24, 2026', time: '10:00 AM', duration: '5:22',
    outcome: 'Info Request',
    transcript: [
      'Agent: PaintPro, this is your AI receptionist speaking. How can I assist you?',
      'Caller: I manage a small office building and we need the common areas repainted.',
      'Agent: Commercial painting is one of our services! Can I get your name?',
      'Caller: David Martinez.',
      'Agent: David, how large is the space?',
      'Caller: About 3,000 square feet of hallways, lobbies, and a conference room.',
      'Agent: That is a nice project. Would you like to schedule a walk-through?',
      'Caller: Let me check with my property owner first and call back.',
    ]
  },
]

function getOutcomeStyle(outcome: string) {
  switch (outcome) {
    case 'Appointment Booked': return 'bg-green-100 text-green-800 border-green-200'
    case 'Info Request': return 'bg-blue-100 text-blue-800 border-blue-200'
    case 'Missed': return 'bg-red-100 text-red-800 border-red-200'
    default: return 'bg-muted text-muted-foreground'
  }
}

interface CallHistorySectionProps {
  showSample: boolean
}

export default function CallHistorySection({ showSample }: CallHistorySectionProps) {
  const [expandedId, setExpandedId] = useState<number | null>(null)
  const calls = showSample ? MOCK_CALLS : []

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-serif text-2xl font-bold tracking-wide text-foreground">Call History</h2>
        <p className="text-sm text-muted-foreground font-sans leading-relaxed">Review past calls handled by the AI receptionist</p>
      </div>

      {calls.length === 0 ? (
        <Card className="shadow-sm border-border">
          <CardContent className="py-12 text-center">
            <FiClock className="w-10 h-10 text-muted-foreground mx-auto mb-3" />
            <p className="text-sm text-muted-foreground font-sans">No call history yet. Enable Sample Data on the Dashboard to see examples.</p>
          </CardContent>
        </Card>
      ) : (
        <ScrollArea className="h-[calc(100vh-180px)]">
          <div className="space-y-2 pr-2">
            {calls.map((call) => (
              <Card key={call.id} className="shadow-sm border-border overflow-hidden">
                <CardContent className="p-0">
                  <button
                    className="w-full p-4 text-left"
                    onClick={() => setExpandedId(expandedId === call.id ? null : call.id)}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                          <FiPhone className="w-4 h-4 text-primary" />
                        </div>
                        <div className="space-y-0.5">
                          <p className="text-sm font-medium font-sans text-foreground">{call.callerName}</p>
                          <p className="text-xs text-muted-foreground font-sans">{call.date} at {call.time}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-xs text-muted-foreground font-sans">{call.duration}</span>
                        <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium border ${getOutcomeStyle(call.outcome)}`}>{call.outcome}</span>
                        {expandedId === call.id ? <FiChevronUp className="w-4 h-4 text-muted-foreground" /> : <FiChevronDown className="w-4 h-4 text-muted-foreground" />}
                      </div>
                    </div>
                  </button>

                  {expandedId === call.id && (
                    <div className="px-4 pb-4 border-t border-border/50 pt-3">
                      <p className="text-xs text-muted-foreground font-sans uppercase tracking-wider font-medium mb-2">Transcript</p>
                      <div className="space-y-2 bg-background p-3 rounded-lg">
                        {Array.isArray(call.transcript) && call.transcript.map((line, i) => (
                          <p key={i} className={`text-sm font-sans leading-relaxed ${line.startsWith('Agent:') ? 'text-primary' : line.startsWith('Caller:') ? 'text-foreground' : 'text-muted-foreground italic'}`}>
                            {line}
                          </p>
                        ))}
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
