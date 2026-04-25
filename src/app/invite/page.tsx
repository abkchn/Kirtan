import Navbar from '@/components/Navbar'
import InviteForm from '@/components/InviteForm'

export default function InvitePage() {
  return (
    <main style={{ background: '#f8f9fa', minHeight: '100vh' }}>
      <Navbar />
      <div style={{ padding: '2rem 0' }}>
        <InviteForm />
      </div>
      
      <footer style={{ padding: '4rem 0', background: '#fff', borderTop: '1px solid #e0e0e0', textAlign: 'center' }}>
        <div className="container">
          <p style={{ color: '#5f6368' }}>© 2026 Kirtan Community. All rights reserved.</p>
        </div>
      </footer>
    </main>
  )
}
