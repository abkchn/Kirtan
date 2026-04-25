import { NextResponse } from 'next/server'
// The client you created from the server-side auth instructions
import { createClient } from '@/lib/supabase/server'

export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url)
  const code = searchParams.get('code')
  // if "next" is in search params, use it as the redirection URL
  const next = searchParams.get('next') ?? '/'

  if (code) {
    const supabase = await createClient()
    const { error } = await supabase.auth.exchangeCodeForSession(code)
    if (!error) {
      const { data: { user } } = await supabase.auth.getUser()
      
      // Check if profile exists
      const { data: profile } = await supabase
        .from('profiles')
        .select('full_name, mobile, address')
        .eq('id', user?.id)
        .single()

      // If missing compulsory fields, redirect to registration
      if (!profile?.full_name || !profile?.mobile || !profile?.address) {
        return NextResponse.redirect(`${origin}/profile/setup`)
      }

      return NextResponse.redirect(`${origin}${next}`)
    }
  }

  // return the user to an error page with instructions
  return NextResponse.redirect(`${origin}/auth/auth-code-error`)
}
