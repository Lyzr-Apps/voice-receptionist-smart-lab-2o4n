'use client'

import { useState, useRef, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { ScrollArea } from '@/components/ui/scroll-area'
import { FiPhone, FiPhoneOff, FiMic, FiMicOff, FiUser } from 'react-icons/fi'

const AGENT_ID = '69a505891a2be4c2656037f3'

interface TranscriptEntry {
  role: 'user' | 'agent'
  text: string
}

export default function VoiceCallSection() {
  const [callStatus, setCallStatus] = useState<'idle' | 'connecting' | 'active' | 'ended'>('idle')
  const [transcript, setTranscript] = useState<TranscriptEntry[]>([])
  const [isThinking, setIsThinking] = useState(false)
  const [duration, setDuration] = useState(0)
  const [isMuted, setIsMuted] = useState(false)
  const [statusMessage, setStatusMessage] = useState('')

  const wsRef = useRef<WebSocket | null>(null)
  const audioContextRef = useRef<AudioContext | null>(null)
  const streamRef = useRef<MediaStream | null>(null)
  const processorRef = useRef<ScriptProcessorNode | null>(null)
  const nextPlayTimeRef = useRef(0)
  const sampleRateRef = useRef(24000)
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null)
  const isMutedRef = useRef(false)
  const transcriptEndRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    isMutedRef.current = isMuted
  }, [isMuted])

  useEffect(() => {
    transcriptEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [transcript, isThinking])

  useEffect(() => {
    return () => { cleanup() }
  }, [])

  const formatDuration = (secs: number) => {
    const m = Math.floor(secs / 60).toString().padStart(2, '0')
    const s = (secs % 60).toString().padStart(2, '0')
    return `${m}:${s}`
  }

  const startCall = async () => {
    setCallStatus('connecting')
    setTranscript([])
    setDuration(0)
    setStatusMessage('Connecting to AI receptionist...')

    try {
      const res = await fetch('https://voice-sip.studio.lyzr.ai/session/start', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ agentId: AGENT_ID })
      })
      const data = await res.json()
      sampleRateRef.current = data.audioConfig?.sampleRate || 24000

      const ws = new WebSocket(data.wsUrl)
      wsRef.current = ws

      const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      streamRef.current = stream

      const audioContext = new AudioContext({ sampleRate: sampleRateRef.current })
      audioContextRef.current = audioContext
      const source = audioContext.createMediaStreamSource(stream)
      const processor = audioContext.createScriptProcessor(4096, 1, 1)
      processorRef.current = processor

      const silentGain = audioContext.createGain()
      silentGain.gain.value = 0
      silentGain.connect(audioContext.destination)
      source.connect(processor)
      processor.connect(silentGain)

      processor.onaudioprocess = (e) => {
        if (ws.readyState !== WebSocket.OPEN || isMutedRef.current) return
        const inputData = e.inputBuffer.getChannelData(0)
        const pcm16 = new Int16Array(inputData.length)
        for (let i = 0; i < inputData.length; i++) {
          pcm16[i] = Math.max(-32768, Math.min(32767, Math.floor(inputData[i] * 32768)))
        }
        const base64 = btoa(String.fromCharCode(...new Uint8Array(pcm16.buffer)))
        ws.send(JSON.stringify({
          type: 'audio',
          audio: base64,
          sampleRate: sampleRateRef.current
        }))
      }

      ws.onopen = () => {
        setCallStatus('active')
        setStatusMessage('')
        timerRef.current = setInterval(() => setDuration(d => d + 1), 1000)
      }

      ws.onmessage = (event) => {
        try {
          const msg = JSON.parse(event.data)

          if (msg.type === 'audio' && msg.audio) {
            const binaryStr = atob(msg.audio)
            const bytes = new Uint8Array(binaryStr.length)
            for (let i = 0; i < binaryStr.length; i++) bytes[i] = binaryStr.charCodeAt(i)
            const pcm16 = new Int16Array(bytes.buffer)
            const float32 = new Float32Array(pcm16.length)
            for (let i = 0; i < pcm16.length; i++) float32[i] = pcm16[i] / 32768

            if (audioContextRef.current) {
              const buffer = audioContextRef.current.createBuffer(1, float32.length, sampleRateRef.current)
              buffer.getChannelData(0).set(float32)
              const sourceNode = audioContextRef.current.createBufferSource()
              sourceNode.buffer = buffer
              sourceNode.connect(audioContextRef.current.destination)

              const now = audioContextRef.current.currentTime
              const startTime = Math.max(now, nextPlayTimeRef.current)
              sourceNode.start(startTime)
              nextPlayTimeRef.current = startTime + buffer.duration
            }
          }

          if (msg.type === 'transcript') {
            setIsThinking(false)
            const text = msg.text || msg.content || ''
            if (text.trim()) {
              setTranscript(prev => [...prev, {
                role: msg.role === 'user' ? 'user' : 'agent',
                text
              }])
            }
          }

          if (msg.type === 'thinking') {
            setIsThinking(true)
          }

          if (msg.type === 'clear') {
            setIsThinking(false)
          }

          if (msg.type === 'error') {
            console.error('Voice error:', msg)
            setStatusMessage('An error occurred during the call.')
          }
        } catch {
          // ignore parse errors
        }
      }

      ws.onerror = () => {
        setCallStatus('ended')
        setStatusMessage('Connection error. Please try again.')
        cleanup()
      }

      ws.onclose = () => {
        if (callStatus !== 'ended') {
          setCallStatus('ended')
        }
        cleanup()
      }
    } catch (err) {
      console.error('Failed to start call:', err)
      setCallStatus('idle')
      setStatusMessage('Failed to connect. Please check your microphone permissions.')
    }
  }

  const endCall = () => {
    cleanup()
    setCallStatus('ended')
    setStatusMessage('Call ended.')
  }

  const cleanup = () => {
    if (timerRef.current) { clearInterval(timerRef.current); timerRef.current = null }
    if (wsRef.current) { wsRef.current.close(); wsRef.current = null }
    if (processorRef.current) { processorRef.current.disconnect(); processorRef.current = null }
    if (streamRef.current) { streamRef.current.getTracks().forEach(t => t.stop()); streamRef.current = null }
    if (audioContextRef.current) { audioContextRef.current.close(); audioContextRef.current = null }
    nextPlayTimeRef.current = 0
  }

  const toggleMute = () => {
    setIsMuted(prev => !prev)
  }

  const statusConfig = {
    idle: { label: 'Ready', color: 'bg-muted text-muted-foreground' },
    connecting: { label: 'Connecting...', color: 'bg-amber-100 text-amber-800' },
    active: { label: 'In Call', color: 'bg-green-100 text-green-800' },
    ended: { label: 'Call Ended', color: 'bg-secondary text-secondary-foreground' },
  }

  return (
    <div className="space-y-6 max-w-3xl mx-auto">
      <div>
        <h2 className="font-serif text-2xl font-bold tracking-wide text-foreground">Voice Call</h2>
        <p className="text-sm text-muted-foreground font-sans leading-relaxed">Speak with the AI receptionist to simulate a customer call</p>
      </div>

      <Card className="shadow-md border-border">
        <CardContent className="p-8">
          <div className="flex flex-col items-center space-y-6">
            <Badge className={`text-sm px-4 py-1 ${statusConfig[callStatus].color}`}>{statusConfig[callStatus].label}</Badge>

            {(callStatus === 'active' || callStatus === 'connecting') && (
              <p className="font-serif text-3xl font-bold text-foreground tracking-wide">{formatDuration(duration)}</p>
            )}

            {callStatus === 'active' && (
              <div className="flex items-end gap-1 h-10">
                {[1, 2, 3, 4, 5, 6, 7].map((i) => (
                  <div
                    key={i}
                    className="w-1.5 bg-primary rounded-full animate-pulse"
                    style={{
                      height: `${12 + Math.random() * 24}px`,
                      animationDelay: `${i * 0.15}s`,
                      animationDuration: `${0.6 + Math.random() * 0.6}s`
                    }}
                  />
                ))}
              </div>
            )}

            <div className="flex items-center gap-4">
              {callStatus === 'idle' || callStatus === 'ended' ? (
                <Button
                  onClick={startCall}
                  size="lg"
                  className="rounded-full w-20 h-20 bg-green-600 hover:bg-green-700 text-white shadow-lg hover:shadow-xl transition-all duration-300"
                >
                  <FiPhone className="w-8 h-8" />
                </Button>
              ) : (
                <>
                  <Button
                    onClick={toggleMute}
                    size="lg"
                    variant={isMuted ? 'destructive' : 'secondary'}
                    className="rounded-full w-14 h-14"
                  >
                    {isMuted ? <FiMicOff className="w-5 h-5" /> : <FiMic className="w-5 h-5" />}
                  </Button>
                  <Button
                    onClick={endCall}
                    size="lg"
                    className="rounded-full w-20 h-20 bg-red-600 hover:bg-red-700 text-white shadow-lg hover:shadow-xl transition-all duration-300"
                  >
                    <FiPhoneOff className="w-8 h-8" />
                  </Button>
                </>
              )}
            </div>

            {callStatus === 'idle' && (
              <p className="text-sm text-muted-foreground font-sans text-center max-w-sm">Press the call button to start a conversation with the AI receptionist. It will greet you and collect project details.</p>
            )}

            {statusMessage && (
              <p className="text-sm text-muted-foreground font-sans">{statusMessage}</p>
            )}
          </div>
        </CardContent>
      </Card>

      <Card className="shadow-sm border-border">
        <CardHeader className="pb-3">
          <CardTitle className="font-serif text-lg tracking-wide">Live Transcript</CardTitle>
        </CardHeader>
        <CardContent>
          <ScrollArea className="h-[320px]">
            {transcript.length === 0 && !isThinking ? (
              <div className="text-center py-12">
                <FiPhone className="w-8 h-8 text-muted-foreground mx-auto mb-2" />
                <p className="text-sm text-muted-foreground font-sans">Transcript will appear here during the call.</p>
              </div>
            ) : (
              <div className="space-y-3 pr-4">
                {transcript.map((entry, i) => (
                  <div key={i} className={`flex ${entry.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                    <div className={`flex items-start gap-2 max-w-[80%] ${entry.role === 'user' ? 'flex-row-reverse' : ''}`}>
                      <div className={`w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 ${entry.role === 'user' ? 'bg-primary text-primary-foreground' : 'bg-accent text-accent-foreground'}`}>
                        {entry.role === 'user' ? <FiUser className="w-3.5 h-3.5" /> : <FiPhone className="w-3.5 h-3.5" />}
                      </div>
                      <div className={`px-4 py-2.5 rounded-lg text-sm font-sans leading-relaxed ${entry.role === 'user' ? 'bg-primary text-primary-foreground' : 'bg-card border border-border text-foreground'}`}>
                        {entry.text}
                      </div>
                    </div>
                  </div>
                ))}
                {isThinking && (
                  <div className="flex justify-start">
                    <div className="flex items-start gap-2">
                      <div className="w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 bg-accent text-accent-foreground">
                        <FiPhone className="w-3.5 h-3.5" />
                      </div>
                      <div className="px-4 py-2.5 rounded-lg bg-card border border-border">
                        <div className="flex gap-1">
                          <span className="w-2 h-2 rounded-full bg-muted-foreground animate-bounce" style={{ animationDelay: '0ms' }} />
                          <span className="w-2 h-2 rounded-full bg-muted-foreground animate-bounce" style={{ animationDelay: '150ms' }} />
                          <span className="w-2 h-2 rounded-full bg-muted-foreground animate-bounce" style={{ animationDelay: '300ms' }} />
                        </div>
                      </div>
                    </div>
                  </div>
                )}
                <div ref={transcriptEndRef} />
              </div>
            )}
          </ScrollArea>
        </CardContent>
      </Card>

      {callStatus === 'ended' && transcript.length > 0 && (
        <Card className="shadow-sm border-border">
          <CardHeader className="pb-3">
            <CardTitle className="font-serif text-lg tracking-wide">Call Summary</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <p className="text-xs text-muted-foreground font-sans uppercase tracking-wider">Duration</p>
                <p className="text-sm font-medium font-sans text-foreground">{formatDuration(duration)}</p>
              </div>
              <div className="space-y-1">
                <p className="text-xs text-muted-foreground font-sans uppercase tracking-wider">Messages</p>
                <p className="text-sm font-medium font-sans text-foreground">{transcript.length}</p>
              </div>
              <div className="space-y-1 col-span-2">
                <p className="text-xs text-muted-foreground font-sans uppercase tracking-wider">Status</p>
                <p className="text-sm font-medium font-sans text-foreground">Call completed. Lead details captured during conversation will be available in the Leads section.</p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
