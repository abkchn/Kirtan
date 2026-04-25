'use client'

import React from 'react'
import { createClient } from '@/lib/supabase/client'
import { useRouter } from 'next/navigation'

interface Profile {
  id: string
  full_name: string | null
  mobile: string | null
  address: string | null
  role: string | null
  section: string | null
  updated_at: string
}

export default function UserList({ initialUsers }: { initialUsers: Profile[] }) {
  const [users, setUsers] = React.useState(initialUsers)
  const [updating, setUpdating] = React.useState<string | null>(null)
  const [mounted, setMounted] = React.useState(false)
  const supabase = createClient()
  const router = useRouter()

  React.useEffect(() => {
    setMounted(true)
  }, [])

  const handleRoleChange = async (userId: string, newRole: string) => {
    setUpdating(userId)
    const { error } = await supabase
      .from('profiles')
      .update({ role: newRole })
      .eq('id', userId)

    if (error) {
      alert(error.message)
    } else {
      setUsers(users.map(u => u.id === userId ? { ...u, role: newRole } : u))
      router.refresh()
    }
    setUpdating(null)
  }

  const handleSectionChange = async (userId: string, newSection: string | null) => {
    setUpdating(userId)
    const { error } = await supabase
      .from('profiles')
      .update({ section: newSection || null })
      .eq('id', userId)

    if (error) {
      alert(error.message)
    } else {
      setUsers(users.map(u => u.id === userId ? { ...u, section: newSection } : u))
      router.refresh()
    }
    setUpdating(null)
  }

  return (
    <div style={{ background: 'white', borderRadius: '8px', border: '1px solid #e0e0e0', overflow: 'hidden' }}>
      <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
        <thead style={{ background: '#f8f9fa', borderBottom: '1px solid #e0e0e0' }}>
          <tr>
            <th style={{ padding: '1rem', fontSize: '0.85rem', color: '#5f6368', fontWeight: 600 }}>USER</th>
            <th style={{ padding: '1rem', fontSize: '0.85rem', color: '#5f6368', fontWeight: 600 }}>CONTACT</th>
            <th style={{ padding: '1rem', fontSize: '0.85rem', color: '#5f6368', fontWeight: 600 }}>ROLE</th>
            <th style={{ padding: '1rem', fontSize: '0.85rem', color: '#5f6368', fontWeight: 600 }}>SECTION</th>
            <th style={{ padding: '1rem', fontSize: '0.85rem', color: '#5f6368', fontWeight: 600 }}>LAST ACTIVE</th>
            <th style={{ padding: '1rem', fontSize: '0.85rem', color: '#5f6368', fontWeight: 600 }}>ACTIONS</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr key={user.id} style={{ borderBottom: '1px solid #f1f3f4', transition: 'background 0.2s' }} className="user-row">
              <td style={{ padding: '1rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <div style={{ 
                    width: '32px', 
                    height: '32px', 
                    borderRadius: '50%', 
                    background: user.role === 'superadmin' ? '#EA4335' : user.role === 'admin' ? '#FBBC05' : '#34A853',
                    color: 'white',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '0.9rem',
                    fontWeight: 600
                  }}>
                    {(user.full_name || 'A')[0]}
                  </div>
                  <span style={{ fontWeight: 500, color: '#202124' }}>{user.full_name || 'Anonymous'}</span>
                </div>
              </td>
              <td style={{ padding: '1rem', fontSize: '0.9rem', color: '#5f6368' }}>
                {user.mobile || 'N/A'}
              </td>
              <td style={{ padding: '1rem' }}>
                <select 
                  value={user.role || 'user'} 
                  onChange={(e) => handleRoleChange(user.id, e.target.value)}
                  disabled={updating === user.id}
                  style={{ 
                    padding: '0.4rem 0.6rem', 
                    borderRadius: '4px', 
                    border: '1px solid #dadce0',
                    fontSize: '0.85rem',
                    background: updating === user.id ? '#f1f3f4' : 'white',
                    cursor: 'pointer'
                  }}
                >
                  <option value="user">User</option>
                  <option value="admin">Admin</option>
                  <option value="superadmin">Superadmin</option>
                </select>
              </td>
              <td style={{ padding: '1rem' }}>
                <select 
                  value={user.section || ''} 
                  onChange={(e) => handleSectionChange(user.id, e.target.value)}
                  disabled={updating === user.id || user.role === 'user'}
                  style={{ 
                    padding: '0.4rem 0.6rem', 
                    borderRadius: '4px', 
                    border: '1px solid #dadce0',
                    fontSize: '0.85rem',
                    background: (updating === user.id || user.role === 'user') ? '#f1f3f4' : 'white',
                    cursor: user.role === 'user' ? 'not-allowed' : 'pointer'
                  }}
                >
                  <option value="">None</option>
                  <option value="BIAC">BIAC</option>
                  <option value="Daily sankirtan">Daily sankirtan</option>
                  <option value="Daily mridanga">Daily mridanga</option>
                  <option value="Ekadashi kirtan">Ekadashi kirtan</option>
                  <option value="Outreach sankirtan">Outreach sankirtan</option>
                </select>
              </td>
              <td style={{ padding: '1rem', fontSize: '0.85rem', color: '#888' }}>
                {mounted ? new Date(user.updated_at).toLocaleDateString() : ''}
              </td>
              <td style={{ padding: '1rem' }}>
                <button style={{ 
                  background: 'none', 
                  border: 'none', 
                  color: '#1a73e8', 
                  fontSize: '0.85rem', 
                  fontWeight: 500, 
                  cursor: 'pointer' 
                }}>
                  Details
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <style jsx>{`
        .user-row:hover {
          background-color: #f8f9fa;
        }
      `}</style>
    </div>
  )
}
