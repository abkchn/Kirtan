import Navbar from '@/components/Navbar'
import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import AdminDashboardClient from './AdminDashboardClient'

export default async function AdminDashboard() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    redirect('/')
  }

  const { data: profile } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', user.id)
    .single()

  if (!profile || (profile.role !== 'admin' && profile.role !== 'superadmin')) {
    return (
      <div className="container" style={{ padding: '4rem 0', textAlign: 'center' }}>
        <h1>Access Denied</h1>
        <p>This panel is exclusively for <strong>Admins</strong>.</p>
      </div>
    )
  }

  // Fetch data on server
  const { data: allUsers } = await supabase
    .from('profiles')
    .select('*')
    .order('updated_at', { ascending: false })

  const { data: allInvitations } = await supabase
    .from('invitations')
    .select('*')
    .order('created_at', { ascending: false })

  return (
    <main style={{ background: '#f8f9fa', minHeight: '100vh' }}>
      <Navbar />
      <AdminDashboardClient 
        profile={profile} 
        allUsers={allUsers || []} 
        allInvitations={allInvitations || []} 
      />
    </main>
  )
}
