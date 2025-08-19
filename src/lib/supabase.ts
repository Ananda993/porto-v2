import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || ''
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || ''

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

export type Testimonial = {
  id: string
  name: string
  email?: string | null
  message: string
  rating: number
  approved: boolean
  created_at: string
  updated_at: string
}
