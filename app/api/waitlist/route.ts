import { NextResponse } from 'next/server'
import { supabaseAdmin } from '@/lib/supabase'

interface WaitlistRequestBody {
  email?: string
  answers?: Record<string, string>
}

export async function POST(request: Request) {
  const body = (await request.json()) as WaitlistRequestBody
  const email = body.email?.trim().toLowerCase()
  const answers = body.answers ?? {}

  if (!email) {
    return NextResponse.json({ error: 'Email is required' }, { status: 400 })
  }

  try {
    const { error } = await supabaseAdmin.from('waitlist_signups').insert({ email, answers })

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 })
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unable to save waitlist submission'
    return NextResponse.json({ error: message }, { status: 500 })
  }
}
