'use client'

import Link from 'next/link'
import { createClient } from '@/lib/supabase/client'
import { useEffect, useState } from 'react'
import { User } from '@supabase/supabase-js'
import { useRouter } from 'next/navigation'
export default function Navbar() {
  const [user, setUser] = useState<User | null>(null)
  const [role, setRole] = useState<string | null>(null)
  const [name, setName] = useState<string | null>(null)
  const supabase = createClient()
  const router = useRouter()

  useEffect(() => {
    const getUserData = async () => {
      const { data: { user } } = await supabase.auth.getUser()
      setUser(user)
      
      if (user) {
        const { data: profile } = await supabase
          .from('profiles')
          .select('role, full_name')
          .eq('id', user.id)
          .single()
        setRole(profile?.role || 'user')
        setName(profile?.full_name || null)
      }
    }
    getUserData()

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null)
      if (session?.user) {
        setRole(session.user.app_metadata?.role || 'user') // This might not be synced yet, better to fetch
      } else {
        setRole(null)
      }
    })

    return () => subscription.unsubscribe()
  }, [supabase])

  const handleLogin = async () => {
    await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: `${window.location.origin}/auth/callback`,
      },
    })
  }

  const handleLogout = async () => {
    await supabase.auth.signOut()
    setRole(null)
    router.push('/')
  }

  return (
    <nav className="navbar">
      <div className="container" style={{ display: 'flex', justifyContent: 'space-between', width: '100%', alignItems: 'center' }}>
        <Link href="/" style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--primary)' }}>
          KIRTAN
        </Link>
        <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
          <Link href="/">Home</Link>
          <Link href="/invite" style={{ color: 'var(--primary)', fontWeight: 600 }}>Invite Us</Link>
          {user && (role === 'superadmin' || role === 'admin') && (
             <Link href="/admin" style={{ color: '#4285F4', fontWeight: 600 }}>
               {name || (role === 'superadmin' ? 'Superadmin' : 'Admin')}
             </Link>
          )}
          {user ? (
            <>
              {role === 'user' && <Link href="/profile/setup">Profile</Link>}
              <button onClick={handleLogout} className="btn btn-outline">Logout</button>
            </>
          ) : (
            <button onClick={handleLogin} className="btn btn-primary">Login</button>
          )}
        </div>
      </div>
    </nav>
  )
}
