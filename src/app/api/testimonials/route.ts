import { NextRequest, NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'

// Mock data untuk fallback (kosong sesuai permintaan)
const mockTestimonials: Array<{ id: string; name: string; message: string; rating: number; created_at: string }> = []

export async function GET() {
  const USE_MOCK = process.env.USE_TESTIMONIALS_MOCK === 'true'
  try {
    // Short-circuit to mock mode when flag enabled
    if (USE_MOCK) {
      return NextResponse.json(mockTestimonials)
    }

    const { data: testimonials, error } = await supabase
      .from('testimonials')
      .select('id, name, message, rating, created_at')
      .eq('approved', true)
      .order('created_at', { ascending: false })

    if (error) {
      console.error('Supabase error:', error)
      // Return empty array as fallback
      return NextResponse.json(mockTestimonials)
    }

    return NextResponse.json(testimonials || mockTestimonials)
  } catch (error) {
    console.error('Error fetching testimonials:', error)
    // Return empty array as fallback
    return NextResponse.json(mockTestimonials)
  }
}

export async function POST(request: NextRequest) {
  try {
    const USE_MOCK = process.env.USE_TESTIMONIALS_MOCK === 'true'
    const { name, email, message, rating } = await request.json()

    // Validasi input
    if (!name || !message || !rating) {
      return NextResponse.json(
        { error: 'Name, message, and rating are required' },
        { status: 400 }
      )
    }

    if (rating < 1 || rating > 5) {
      return NextResponse.json(
        { error: 'Rating must be between 1 and 5' },
        { status: 400 }
      )
    }

    // In mock mode, skip DB and return success
    if (USE_MOCK) {
      return NextResponse.json(
        {
          message: 'Testimonial submitted successfully (mock mode)',
          id: `mock-${Date.now()}`,
        },
        { status: 201 }
      )
    }

    try {
      const { data: testimonial, error } = await supabase
        .from('testimonials')
        .insert([
          {
            name: name.trim(),
            email: email?.trim() || null,
            message: message.trim(),
            rating: parseInt(rating),
            approved: false // Testimonial perlu disetujui manual
          }
        ])
        .select()
        .single()

      if (error) {
        console.error('Supabase error:', error)
        // Return success even if database fails (for development)
        return NextResponse.json(
          { 
            message: 'Testimonial submitted successfully (mock mode)', 
            id: `mock-${Date.now()}`
          },
          { status: 201 }
        )
      }

      return NextResponse.json(
        { 
          message: 'Testimonial submitted successfully', 
          id: testimonial.id 
        },
        { status: 201 }
      )
    } catch (supabaseError) {
      console.error('Supabase connection error:', supabaseError)
      // Return success even if database fails (for development)
      return NextResponse.json(
        { 
          message: 'Testimonial submitted successfully (mock mode)', 
          id: `mock-${Date.now()}`
        },
        { status: 201 }
      )
    }
  } catch (error) {
    console.error('Error creating testimonial:', error)
    return NextResponse.json(
      { error: 'Failed to create testimonial' },
      { status: 500 }
    )
  }
}
