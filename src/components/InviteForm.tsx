'use client'

import { useState, useEffect } from 'react'
import { createClient } from '@/lib/supabase/client'
import { User } from '@supabase/supabase-js'

export default function InviteForm() {
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [user, setUser] = useState<User | null>(null)
  const [formData, setFormData] = useState({
    guest_name: '',
    guest_contact: '',
    occasion: '',
    event_date: '',
    duration: '',
    location_type: 'Home',
    expected_guests: '',
    age_group: ''
  })

  const supabase = createClient()

  useEffect(() => {
    const checkUser = async () => {
      const { data: { user } } = await supabase.auth.getUser()
      setUser(user)
    }
    checkUser()
  }, [supabase])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    const payload = {
      user_id: user?.id || null,
      ...formData,
      expected_guests: parseInt(formData.expected_guests) || 0
    }

    const { error } = await supabase
      .from('invitations')
      .insert(payload)

    if (error) {
      alert(error.message)
    } else {
      setSuccess(true)
      setFormData({
        guest_name: '',
        guest_contact: '',
        occasion: '',
        event_date: '',
        duration: '',
        location_type: 'Home',
        expected_guests: '',
        age_group: ''
      })
    }
    setLoading(false)
  }

  if (success) {
    return (
      <div className="container" style={{ maxWidth: '800px', padding: '4rem 0' }}>
        <div className="card" style={{ padding: '3.5rem', textAlign: 'center', boxShadow: '0 10px 30px rgba(0,0,0,0.1)' }}>
          <div style={{ fontSize: '3rem', marginBottom: '1.5rem' }}>✨</div>
          <h3 style={{ color: '#34A853', fontSize: '1.8rem', fontWeight: 800, marginBottom: '1rem' }}>Invitation Received!</h3>
          <p style={{ color: '#5f6368', fontSize: '1.1rem' }}>Thank you for reaching out. Our committee will review your request and contact you shortly.</p>
          <button onClick={() => setSuccess(false)} className="btn btn-primary" style={{ marginTop: '2.5rem', padding: '0.75rem 2.5rem' }}>Send Another Invitation</button>
        </div>
      </div>
    )
  }

  return (
    <div id="invite-us" style={{ padding: '6rem 0', background: 'linear-gradient(180deg, #fff 0%, #f8f9fa 100%)' }}>
      <div className="container" style={{ maxWidth: '900px' }}>
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <span style={{ 
            background: 'rgba(255, 153, 51, 0.1)', 
            color: 'var(--primary)', 
            padding: '0.5rem 1rem', 
            borderRadius: '50px', 
            fontSize: '0.85rem', 
            fontWeight: 700,
            textTransform: 'uppercase',
            letterSpacing: '1px'
          }}>Direct Request</span>
          <h2 style={{ fontSize: '3rem', fontWeight: 900, marginTop: '1rem', color: '#202124' }}>Invite Us to Your Event</h2>
          <p style={{ color: '#5f6368', fontSize: '1.2rem', maxWidth: '600px', margin: '1rem auto 0' }}>Whether it&apos;s a birthday, home festival, or community gathering, we bring the divine sound to you.</p>
        </div>

        <form onSubmit={handleSubmit} className="card" style={{ 
          padding: '3.5rem', 
          display: 'grid', 
          gridTemplateColumns: 'repeat(2, 1fr)', 
          gap: '2rem',
          border: 'none',
          boxShadow: '0 20px 40px rgba(0,0,0,0.05)'
        }}>
          {!user && (
            <>
              <div style={{ gridColumn: 'span 1' }}>
                <label style={{ display: 'block', marginBottom: '0.75rem', fontWeight: 600, fontSize: '0.9rem' }}>Your Name</label>
                <input 
                  type="text" 
                  placeholder="Full Name"
                  value={formData.guest_name}
                  onChange={(e) => setFormData({...formData, guest_name: e.target.value})}
                  required
                  style={{ width: '100%', padding: '0.9rem', borderRadius: '10px', border: '1.5px solid #e0e0e0', outline: 'none' }}
                />
              </div>
              <div style={{ gridColumn: 'span 1' }}>
                <label style={{ display: 'block', marginBottom: '0.75rem', fontWeight: 600, fontSize: '0.9rem' }}>Contact Number / Email</label>
                <input 
                  type="text" 
                  placeholder="How can we reach you?"
                  value={formData.guest_contact}
                  onChange={(e) => setFormData({...formData, guest_contact: e.target.value})}
                  required
                  style={{ width: '100%', padding: '0.9rem', borderRadius: '10px', border: '1.5px solid #e0e0e0', outline: 'none' }}
                />
              </div>
            </>
          )}

          <div style={{ gridColumn: 'span 2' }}>
            <label style={{ display: 'block', marginBottom: '0.75rem', fontWeight: 600, fontSize: '0.9rem' }}>Describe the Occasion</label>
            <input 
              type="text" 
              placeholder="e.g. Navratri Celebration, House Warming, Family Kirtan"
              value={formData.occasion}
              onChange={(e) => setFormData({...formData, occasion: e.target.value})}
              required
              style={{ width: '100%', padding: '0.9rem', borderRadius: '10px', border: '1.5px solid #e0e0e0', outline: 'none' }}
            />
          </div>

          <div>
            <label style={{ display: 'block', marginBottom: '0.75rem', fontWeight: 600, fontSize: '0.9rem' }}>Date of Event</label>
            <input 
              type="date" 
              value={formData.event_date}
              onChange={(e) => setFormData({...formData, event_date: e.target.value})}
              required
              style={{ width: '100%', padding: '0.9rem', borderRadius: '10px', border: '1.5px solid #e0e0e0', outline: 'none' }}
            />
          </div>

          <div>
            <label style={{ display: 'block', marginBottom: '0.75rem', fontWeight: 600, fontSize: '0.9rem' }}>Program Duration</label>
            <input 
              type="text" 
              placeholder="e.g. 2.5 Hours"
              value={formData.duration}
              onChange={(e) => setFormData({...formData, duration: e.target.value})}
              required
              style={{ width: '100%', padding: '0.9rem', borderRadius: '10px', border: '1.5px solid #e0e0e0', outline: 'none' }}
            />
          </div>

          <div>
            <label style={{ display: 'block', marginBottom: '0.75rem', fontWeight: 600, fontSize: '0.9rem' }}>Where is the Event?</label>
            <select 
              value={formData.location_type}
              onChange={(e) => setFormData({...formData, location_type: e.target.value})}
              style={{ width: '100%', padding: '0.9rem', borderRadius: '10px', border: '1.5px solid #e0e0e0', outline: 'none', background: 'white' }}
            >
              <option value="Home">At Home</option>
              <option value="Club House">Club House</option>
              <option value="Auditorium">Auditorium</option>
            </select>
          </div>

          <div>
            <label style={{ display: 'block', marginBottom: '0.75rem', fontWeight: 600, fontSize: '0.9rem' }}>Expected Guests</label>
            <input 
              type="number" 
              placeholder="Approx count"
              value={formData.expected_guests}
              onChange={(e) => setFormData({...formData, expected_guests: e.target.value})}
              required
              style={{ width: '100%', padding: '0.9rem', borderRadius: '10px', border: '1.5px solid #e0e0e0', outline: 'none' }}
            />
          </div>

          <div style={{ gridColumn: 'span 2' }}>
            <label style={{ display: 'block', marginBottom: '0.75rem', fontWeight: 600, fontSize: '0.9rem' }}>Age Group of Guests</label>
            <input 
              type="text" 
              placeholder="e.g. Children, Youth, All ages"
              value={formData.age_group}
              onChange={(e) => setFormData({...formData, age_group: e.target.value})}
              required
              style={{ width: '100%', padding: '0.9rem', borderRadius: '10px', border: '1.5px solid #e0e0e0', outline: 'none' }}
            />
          </div>

          <div style={{ gridColumn: 'span 2', marginTop: '1.5rem' }}>
            <button type="submit" disabled={loading} className="btn btn-primary" style={{ width: '100%', padding: '1.1rem', fontSize: '1rem', borderRadius: '12px' }}>
              {loading ? 'Sending Request...' : 'Send Invitation Details'}
            </button>
            <p style={{ textAlign: 'center', fontSize: '0.8rem', color: '#999', marginTop: '1rem' }}>
              By submitting, you agree to our community contact guidelines.
            </p>
          </div>
        </form>
      </div>
    </div>
  )
}
