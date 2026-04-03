import { createClient } from '@supabase/supabase-js'

// Check for environment variables
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY

// Only initialize Supabase if credentials exist
const supabase = supabaseUrl && supabaseKey 
  ? createClient(supabaseUrl, supabaseKey)
  : null

export async function GET(request) {
  // Return empty response if Supabase not configured
  if (!supabase) {
    return Response.json({ 
      listings: [], 
      error: 'Supabase not configured',
      message: 'Add NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY to environment variables'
    }, { status: 200 })
  }

  try {
    const { data: listings, error } = await supabase
      .from('listings')
      .select('*')
      .order('created_at', { ascending: false })

    if (error) throw error

    return Response.json({ listings, success: true })
  } catch (error) {
    return Response.json({ 
      error: error.message,
      listings: [] 
    }, { status: 500 })
  }
}

export async function POST(request) {
  // Return error if Supabase not configured
  if (!supabase) {
    return Response.json({ 
      error: 'Supabase not configured',
      message: 'Add NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY to environment variables'
    }, { status: 500 })
  }

  try {
    const body = await request.json()
    const { data, error } = await supabase
      .from('listings')
      .insert([body])
      .select()

    if (error) throw error

    return Response.json({ listing: data[0], success: true })
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 })
  }
}
