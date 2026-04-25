import Navbar from '@/components/Navbar'
import { createClient } from '@/lib/supabase/server'

export default async function Home() {
  const supabase = await createClient()
  
  // Fetch activities from Supabase
  const { data: activities } = await supabase
    .from('activities')
    .select('*')
    .order('created_at', { ascending: false })

  // Fallback mock data if table is empty
  const mockActivities = [
    {
      id: '1',
      title: 'Maha Mantra Kirtan',
      description: 'Experience deep meditation with the Maha Mantra. Chanted by world-renowned singers.',
      image_url: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&q=80',
      location: 'Vrindavan Hall',
      date: '2026-05-10'
    },
    {
      id: '2',
      title: 'Evening Chanting Session',
      description: 'A peaceful evening of soulful kirtan and community gathering.',
      image_url: 'https://images.unsplash.com/photo-1528605248644-14dd04cb220d?auto=format&fit=crop&q=80',
      location: 'Mayapur Temple',
      date: '2026-05-12'
    }
  ]

  const displayActivities = activities && activities.length > 0 ? activities : mockActivities

  return (
    <main>
      <Navbar />
      
      <section className="hero">
        <div className="container">
          <h1>Experience the Soul of Kirtan</h1>
          <p style={{ fontSize: '1.25rem', color: '#666', marginBottom: '2rem' }}>
            Join our community in the divine sound of sacred chanting and spiritual activities.
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
            <button className="btn btn-primary">Upcoming Events</button>
            <button className="btn btn-outline">Learn More</button>
          </div>
        </div>
      </section>

      <section style={{ padding: '4rem 0' }}>
        <div className="container">
          <h2 style={{ fontSize: '2.5rem', marginBottom: '3rem', textAlign: 'center' }}>Our Activities</h2>
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', 
            gap: '2.5rem' 
          }}>
            {displayActivities.map((activity) => (
              <div key={activity.id} className="card">
                <div style={{ height: '220px', overflow: 'hidden' }}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img 
                    src={activity.image_url || '/placeholder.jpg'} 
                    alt={activity.title} 
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                </div>
                <div style={{ padding: '1.5rem' }}>
                  <h3 style={{ fontSize: '1.5rem', marginBottom: '0.75rem', color: 'var(--primary)' }}>{activity.title}</h3>
                  <p style={{ color: '#666', marginBottom: '1.5rem', minHeight: '80px' }}>{activity.description}</p>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.9rem', color: '#888' }}>
                    <span>📍 {activity.location}</span>
                    <span>📅 {new Date(activity.date).toLocaleDateString()}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ padding: '6rem 0', background: 'linear-gradient(135deg, var(--primary), var(--primary-dark))', color: '#fff', textAlign: 'center' }}>
        <div className="container">
          <h2 style={{ fontSize: '2.5rem', fontWeight: 800, marginBottom: '1.5rem' }}>Want to host a Kirtan?</h2>
          <p style={{ fontSize: '1.25rem', marginBottom: '2.5rem', opacity: 0.9 }}>Invite our community to your home, office, or events for a soulful experience.</p>
          <a href="/invite" className="btn" style={{ background: 'white', color: 'var(--primary)', padding: '1rem 2.5rem', fontSize: '1.1rem' }}>
            Invite Us to Your Event
          </a>
        </div>
      </section>

      <footer style={{ padding: '4rem 0', background: 'var(--muted)', marginTop: '4rem' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <p>© 2026 Kirtan Community. All rights reserved.</p>
        </div>
      </footer>
    </main>
  )
}
