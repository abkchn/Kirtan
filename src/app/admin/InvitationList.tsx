'use client'

import React from 'react'
import { createClient } from '@/lib/supabase/client'
import { useRouter } from 'next/navigation'

interface Invitation {
  id: string
  guest_name: string | null
  guest_contact: string | null
  occasion: string
  event_date: string
  duration: string
  location_type: string
  expected_guests: number
  status: string
  created_at: string
}

export default function InvitationList({ initialInvitations }: { initialInvitations: Invitation[] }) {
  const [invitations, setInvitations] = React.useState(initialInvitations)
  const [loading, setLoading] = React.useState<string | null>(null)
  const [mounted, setMounted] = React.useState(false)
  
  const supabase = createClient()
  const router = useRouter()

  React.useEffect(() => {
    setMounted(true)
  }, [])

  const handleStatusChange = async (id: string, newStatus: string) => {
    setLoading(id)
    const { error } = await supabase
      .from('invitations')
      .update({ status: newStatus })
      .eq('id', id)

    if (error) {
      alert(error.message)
    } else {
      setInvitations(invitations.map(i => i.id === id ? { ...i, status: newStatus } : i))
      router.refresh()
    }
    setLoading(null)
  }

  if (!mounted) return null

  return (
    <div style={{ display: 'grid', gap: '1rem' }}>
      {invitations.length === 0 ? (
        <div style={{ padding: '3rem', textAlign: 'center', background: 'white', borderRadius: '8px', border: '1px solid #e0e0e0' }}>
          <p style={{ color: '#999' }}>No invitations received yet.</p>
        </div>
      ) : (
        invitations.map((invite) => (
          <div key={invite.id} style={{ 
            background: 'white', 
            padding: '1.5rem', 
            borderRadius: '10px',
            border: '1px solid #e0e0e0',
            display: 'flex', 
            flexDirection: 'column',
            gap: '1.5rem',
            borderLeft: `5px solid ${
              invite.status === 'pending' ? '#FBBC05' : 
              invite.status === 'accepted' ? '#34A853' : '#EA4335'
            }`
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div>
                <span style={{ 
                  fontSize: '0.75rem', 
                  fontWeight: 700, 
                  color: '#1a73e8', 
                  textTransform: 'uppercase',
                  background: '#e8f0fe',
                  padding: '0.2rem 0.5rem',
                  borderRadius: '4px'
                }}>
                  {invite.occasion}
                </span>
                <h4 style={{ fontSize: '1.3rem', fontWeight: 700, marginTop: '0.75rem' }}>
                  {new Date(invite.event_date).toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
                </h4>
                <p style={{ color: '#5f6368', fontSize: '0.95rem', marginTop: '0.5rem' }}>
                  🕒 {invite.duration} • 📍 {invite.location_type} • 👥 {invite.expected_guests} Guests
                </p>
              </div>
              <div style={{ textAlign: 'right' }}>
                <span style={{ 
                  fontSize: '0.8rem', 
                  padding: '0.4rem 0.8rem', 
                  borderRadius: '20px', 
                  background: invite.status === 'pending' ? '#fff8e6' : invite.status === 'accepted' ? '#eafaf1' : '#fdecea',
                  color: invite.status === 'pending' ? '#f29900' : invite.status === 'accepted' ? '#188038' : '#d93025',
                  fontWeight: 700,
                  display: 'inline-block'
                }}>
                  {invite.status.toUpperCase()}
                </span>
                <p style={{ fontSize: '0.75rem', color: '#999', marginTop: '0.5rem' }}>
                  Received {new Date(invite.created_at).toLocaleDateString()}
                </p>
              </div>
            </div>

            <div style={{ padding: '1rem', background: '#f8f9fa', borderRadius: '8px', border: '1px solid #f1f3f4' }}>
              <p style={{ fontWeight: 600, fontSize: '0.9rem', marginBottom: '0.25rem' }}>Contact Information</p>
              <p style={{ color: '#5f6368', fontSize: '0.9rem' }}>
                <strong>Name:</strong> {invite.guest_name || 'Registered User'} • <strong>Contact:</strong> {invite.guest_contact || 'Via Account'}
              </p>
            </div>

            <div style={{ display: 'flex', gap: '1rem' }}>
              <button 
                onClick={() => handleStatusChange(invite.id, 'accepted')}
                disabled={loading === invite.id || invite.status === 'accepted'}
                style={{ 
                  flex: 1, 
                  padding: '0.75rem', 
                  background: invite.status === 'accepted' ? '#34A853' : 'white', 
                  color: invite.status === 'accepted' ? 'white' : '#34A853',
                  border: '1.5px solid #34A853',
                  borderRadius: '8px',
                  fontWeight: 600,
                  cursor: 'pointer',
                  opacity: loading === invite.id ? 0.7 : 1
                }}
              >
                {invite.status === 'accepted' ? '✓ Accepted' : 'Accept Invitation'}
              </button>
              <button 
                onClick={() => handleStatusChange(invite.id, 'rejected')}
                disabled={loading === invite.id || invite.status === 'rejected'}
                style={{ 
                  flex: 1, 
                  padding: '0.75rem', 
                  background: invite.status === 'rejected' ? '#EA4335' : 'white', 
                  color: invite.status === 'rejected' ? 'white' : '#EA4335',
                  border: '1.5px solid #EA4335',
                  borderRadius: '8px',
                  fontWeight: 600,
                  cursor: 'pointer',
                  opacity: loading === invite.id ? 0.7 : 1
                }}
              >
                {invite.status === 'rejected' ? '✕ Rejected' : 'Reject Invitation'}
              </button>
            </div>
          </div>
        ))
      )}
    </div>
  )
}
