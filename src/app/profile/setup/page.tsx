'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'

export default function ProfileSetup() {
  const [loading, setLoading] = useState(true)
  const [fullName, setFullName] = useState('')
  const [mobile, setMobile] = useState('')
  const [address, setAddress] = useState('')
  const supabase = createClient()
  const router = useRouter()

  useEffect(() => {
    const checkUser = async () => {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) {
        router.push('/')
        return
      }

      const { data: profile } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', user.id)
        .single()

      if (profile) {
        setFullName(profile.full_name || '')
        setMobile(profile.mobile || '')
        setAddress(profile.address || '')
      }
      setLoading(false)
    }

    checkUser()
  }, [supabase, router])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    const { data: { user } } = await supabase.auth.getUser()

    if (!user) return

    const { error } = await supabase
      .from('profiles')
      .upsert({
        id: user.id,
        full_name: fullName,
        mobile: mobile,
        address: address,
        updated_at: new Date().toISOString(),
      })

    if (error) {
      alert(error.message)
      setLoading(false)
    } else {
      router.push('/')
    }
  }

  if (loading) return <div className="container" style={{ padding: '4rem 0', textAlign: 'center' }}>Loading...</div>

  return (
    <div className="container" style={{ maxWidth: '500px', padding: '4rem 0' }}>
      <h1 style={{ marginBottom: '2rem', textAlign: 'center' }}>Complete Your Profile</h1>
      <form onSubmit={handleSubmit} className="card" style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <label>Full Name</label>
          <input 
            type="text" 
            value={fullName} 
            onChange={(e) => setFullName(e.target.value)} 
            required 
            placeholder="John Doe"
            style={{ padding: '0.75rem', borderRadius: 'var(--radius)', border: '1px solid var(--border)' }}
          />
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <label>Mobile Number</label>
          <input 
            type="tel" 
            value={mobile} 
            onChange={(e) => setMobile(e.target.value)} 
            required 
            placeholder="+91 9876543210"
            style={{ padding: '0.75rem', borderRadius: 'var(--radius)', border: '1px solid var(--border)' }}
          />
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <label>Address</label>
          <textarea 
            value={address} 
            onChange={(e) => setAddress(e.target.value)} 
            required 
            placeholder="Your full address"
            style={{ padding: '0.75rem', borderRadius: 'var(--radius)', border: '1px solid var(--border)', minHeight: '100px' }}
          />
        </div>
        <button type="submit" className="btn btn-primary" disabled={loading}>
          {loading ? 'Saving...' : 'Complete Registration'}
        </button>
      </form>
    </div>
  )
}
