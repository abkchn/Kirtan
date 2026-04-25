'use client'

import React from 'react'
import UserList from './UserList'
import InvitationList from './InvitationList'

interface AdminDashboardClientProps {
  profile: any
  allUsers: any[]
  allInvitations: any[]
}

export default function AdminDashboardClient({ profile, allUsers, allInvitations }: AdminDashboardClientProps) {
  const [activeSection, setActiveSection] = React.useState('invitations')
  
  const isSuperadmin = profile.role === 'superadmin'
  const isOutreachAdmin = profile.role === 'admin' && profile.section === 'Outreach sankirtan'
  const canManageInvitations = isSuperadmin || isOutreachAdmin

  // Determine initial section if they can't see invitations
  React.useEffect(() => {
    if (!canManageInvitations) {
      setActiveSection('home')
    }
  }, [canManageInvitations])

  const renderSection = () => {
    switch (activeSection) {
      case 'invitations':
        return (
          <>
            <header style={{ marginBottom: '2rem' }}>
              <h1 style={{ fontSize: '1.5rem', fontWeight: 700, color: '#202124' }}>Event Invitations</h1>
              <p style={{ color: '#5f6368', fontSize: '0.9rem' }}>Department: Outreach Sankirtan Management</p>
            </header>
            <InvitationList initialInvitations={allInvitations || []} />
          </>
        )
      case 'users':
        return isSuperadmin ? (
          <>
            <header style={{ marginBottom: '2rem' }}>
              <h1 style={{ fontSize: '1.5rem', fontWeight: 700, color: '#202124' }}>User Directory</h1>
              <p style={{ color: '#5f6368', fontSize: '0.9rem' }}>Manage system roles and department assignments.</p>
            </header>
            <UserList initialUsers={allUsers || []} />
          </>
        ) : null
      case 'home':
      default:
        return (
          <div className="card" style={{ padding: '5rem', textAlign: 'center', background: 'white', borderRadius: '15px' }}>
            <h2 style={{ fontSize: '2.5rem', marginBottom: '1.5rem' }}>Welcome, {profile.full_name}</h2>
            <p style={{ color: '#5f6368', fontSize: '1.2rem', lineHeight: '1.6' }}>
              We are very grateful for your services in the <strong style={{ color: 'var(--primary)' }}>{profile.section || 'Core'}</strong> department. 
              🙏
            </p>
          </div>
        )
    }
  }

  return (
    <div style={{ display: 'flex', maxWidth: '1600px', margin: '0 auto' }}>
      {/* Sidebar */}
      <aside style={{ 
        width: '260px', 
        background: 'white', 
        height: 'calc(100vh - 80px)', 
        position: 'sticky', 
        top: '80px',
        borderRight: '1px solid #e0e0e0',
        padding: '1.5rem 0'
      }}>
        <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column' }}>
          <li 
            onClick={() => setActiveSection('home')}
            className={activeSection === 'home' ? 'active-menu' : 'admin-menu-item'}
            style={{ padding: '0.75rem 1.5rem', cursor: 'pointer', fontSize: '0.9rem', fontWeight: activeSection === 'home' ? 600 : 400 }}
          >
             Dashboard Home
          </li>
          {canManageInvitations && (
            <li 
              onClick={() => setActiveSection('invitations')}
              className={activeSection === 'invitations' ? 'active-menu' : 'admin-menu-item'}
              style={{ padding: '0.75rem 1.5rem', cursor: 'pointer', fontSize: '0.9rem', fontWeight: activeSection === 'invitations' ? 600 : 400 }}
            >
               Event Invitations
            </li>
          )}
          {isSuperadmin && (
            <li 
              onClick={() => setActiveSection('users')}
              className={activeSection === 'users' ? 'active-menu' : 'admin-menu-item'}
              style={{ padding: '0.75rem 1.5rem', cursor: 'pointer', fontSize: '0.9rem', fontWeight: activeSection === 'users' ? 600 : 400 }}
            >
               User Management
            </li>
          )}
        </ul>
        
        <div style={{ marginTop: 'auto', padding: '1.5rem', borderTop: '1px solid #eee', fontSize: '0.8rem', color: '#999' }}>
           Logged as: {profile.role}
        </div>
      </aside>

      {/* Content Area */}
      <div style={{ flex: 1, padding: '2rem 3rem' }}>
        {isSuperadmin && activeSection === 'home' && (
          <div style={{ marginBottom: '3rem', background: 'linear-gradient(135deg, #4285F4, #1a73e8)', borderRadius: '12px', padding: '2rem', color: 'white' }}>
            <h2 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '0.5rem' }}>Superadmin Quick Report</h2>
            <div style={{ display: 'flex', gap: '3rem', marginTop: '1.5rem' }}>
              <div>
                <p style={{ opacity: 0.8, fontSize: '0.9rem' }}>Total Invitations</p>
                <p style={{ fontSize: '2rem', fontWeight: 800 }}>{allInvitations?.length || 0}</p>
              </div>
              <div>
                <p style={{ opacity: 0.8, fontSize: '0.9rem' }}>New Requests</p>
                <p style={{ fontSize: '2rem', fontWeight: 800 }}>{allInvitations?.filter(i => i.status === 'pending').length || 0}</p>
              </div>
              <div>
                <p style={{ opacity: 0.8, fontSize: '0.9rem' }}>Active Users</p>
                <p style={{ fontSize: '2rem', fontWeight: 800 }}>{allUsers?.length || 0}</p>
              </div>
            </div>
          </div>
        )}

        <section>
          {renderSection()}
        </section>
      </div>

      <style jsx>{`
        .active-menu {
          background: #e8f0fe;
          color: #1a73e8;
          border-left: 4px solid #1a73e8;
        }
        .admin-menu-item:hover {
          background: #f8f9fa;
        }
      `}</style>
    </div>
  )
}
