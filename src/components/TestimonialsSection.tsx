'use client'

import { useState, useEffect } from 'react'
import { Star, Edit3, MessageSquare } from 'lucide-react'

interface Testimonial {
  id: string
  name: string
  message: string
  rating: number
  created_at: string
}

export default function TestimonialsSection() {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([])
  const [showForm, setShowForm] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
    rating: 5
  })

  // Simple local persistence to improve dev/mock experience
  const loadLocalTestimonials = (): Testimonial[] => {
    if (typeof window === 'undefined') return []
    try {
      const raw = localStorage.getItem('localTestimonials')
      if (!raw) return []
      const parsed = JSON.parse(raw) as Testimonial[]
      return Array.isArray(parsed) ? parsed : []
    } catch {
      return []
    }
  }

  const saveLocalTestimonial = (t: Testimonial) => {
    if (typeof window === 'undefined') return
    try {
      const current = loadLocalTestimonials()
      const next = [t, ...current.filter((x) => x.id !== t.id)]
      localStorage.setItem('localTestimonials', JSON.stringify(next))
    } catch {}
  }

  const removeLocalTestimonial = (id: string) => {
    if (typeof window === 'undefined') return
    try {
      const current = loadLocalTestimonials()
      localStorage.setItem('localTestimonials', JSON.stringify(current.filter((x) => x.id !== id)))
    } catch {}
  }

  // Fetch testimonials
  useEffect(() => {
    fetchTestimonials()
  }, [])

  const fetchTestimonials = async () => {
    try {
      const response = await fetch('/api/testimonials')
      if (response.ok) {
  const data: Testimonial[] = await response.json()
  // Merge with any locally stored testimonials (for mock/dev refresh)
  const local = loadLocalTestimonials()
  const byId = new Map<string, Testimonial>()
  ;[...local, ...data].forEach((t) => byId.set(t.id, t))
  const merged = Array.from(byId.values()).sort((a, b) => (a.created_at < b.created_at ? 1 : -1))
  setTestimonials(merged)
      }
    } catch (error) {
      console.error('Error fetching testimonials:', error)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      // Optimistic UI: add the new testimonial immediately
      const tempId = `temp-${Date.now()}`
      const optimisticItem: Testimonial = {
        id: tempId,
        name: formData.name.trim(),
        message: formData.message.trim(),
        rating: formData.rating,
        created_at: new Date().toISOString(),
      }

      // Add to the top and close the form right away
      setTestimonials((prev) => [optimisticItem, ...prev])
      setShowForm(false)
      // Persist locally so refresh in mock/dev keeps the item
      saveLocalTestimonial(optimisticItem)

      const response = await fetch('/api/testimonials', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })

      if (response.ok) {
        const res = await response.json().catch(() => null)
        const newId = res?.id || tempId
        // Replace temp id with server id
        setTestimonials((prev) => prev.map((t) => (t.id === tempId ? { ...t, id: newId } : t)))
        // Sync local storage id as well
        removeLocalTestimonial(tempId)
        saveLocalTestimonial({ ...optimisticItem, id: newId })
        setFormData({ name: '', email: '', message: '', rating: 5 })
        alert('Testimoni berhasil dikirim!')
      } else {
        // Revert optimistic item on failure
        setTestimonials((prev) => prev.filter((t) => t.id !== tempId))
        removeLocalTestimonial(tempId)
        let msg = 'Gagal mengirim testimoni. Silakan coba lagi.'
        try {
          const err = await response.json()
          if (err?.error) msg = err.error
        } catch {}
        alert(msg)
      }
    } catch (error) {
      console.error('Error submitting testimonial:', error)
      // Revert optimistic item on error
      setTestimonials((prev) => prev.filter((t) => !t.id.startsWith('temp-')))
      // Clean up local persisted temp as well
      try {
        const locals = loadLocalTestimonials()
        locals.filter((t) => t.id.startsWith('temp-')).forEach((t) => removeLocalTestimonial(t.id))
      } catch {}
      alert('Terjadi kesalahan. Silakan coba lagi.')
    } finally {
      setIsSubmitting(false)
    }
  }

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        size={16}
        className={i < rating ? 'text-yellow-400 fill-current' : 'text-gray-400'}
      />
    ))
  }

  return (
    <section id="testimonials" className="py-20 relative">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 flex items-center justify-center gap-3">
            <Star className="text-yellow-400" size={48} />
            <span className="gradient-text">Testimonials</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-8">
            Apa kata mereka tentang layanan saya
          </p>
          
          <button
            onClick={() => setShowForm(!showForm)}
            className="px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white font-medium rounded-full hover:from-blue-600 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 flex items-center gap-2 mx-auto"
          >
            <Edit3 size={18} />
            Berikan Testimoni
          </button>
        </div>

        {/* Testimonial Form */}
        {showForm && (
          <div className="max-w-2xl mx-auto mb-16">
            <div className="glass-effect p-8 rounded-xl">
              <h3 className="text-2xl font-bold mb-6 text-center text-white">
                Berikan Testimoni Anda
              </h3>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-gray-300 mb-2">Nama *</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 bg-gray-800/50 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-blue-500 transition-colors duration-300"
                    placeholder="Masukkan nama Anda"
                  />
                </div>

                <div>
                  <label className="block text-gray-300 mb-2">Email (Opsional)</label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-3 bg-gray-800/50 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-blue-500 transition-colors duration-300"
                    placeholder="email@example.com"
                  />
                </div>

                <div>
                  <label className="block text-gray-300 mb-2">Rating *</label>
                  <div className="flex gap-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setFormData({ ...formData, rating: star })}
                        className="p-1"
                      >
                        <Star
                          size={24}
                          className={star <= formData.rating ? 'text-yellow-400 fill-current' : 'text-gray-400'}
                        />
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-gray-300 mb-2">Testimoni *</label>
                  <textarea
                    required
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-3 bg-gray-800/50 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-blue-500 transition-colors duration-300 resize-none"
                    placeholder="Ceritakan pengalaman Anda bekerja dengan saya..."
                  />
                </div>

                <div className="flex gap-4">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="flex-1 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white font-medium rounded-lg hover:from-blue-600 hover:to-purple-700 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? 'Mengirim...' : 'Kirim Testimoni'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowForm(false)}
                    className="px-6 py-3 glass-effect text-white rounded-lg hover:bg-white/20 transition-all duration-300"
                  >
                    Batal
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.length > 0 ? (
            testimonials.map((testimonial) => (
              <div key={testimonial.id} className="glass-effect p-6 rounded-xl card-hover">
                <div className="flex items-center justify-between mb-4">
                  <h4 className="font-bold text-white">{testimonial.name}</h4>
                  <div className="flex gap-1">
                    {renderStars(testimonial.rating)}
                  </div>
                </div>
                
                <p className="text-gray-400 leading-relaxed mb-4">
                  "{testimonial.message}"
                </p>
                
                <div className="text-xs text-gray-500">
                  {new Date(testimonial.created_at).toLocaleDateString('id-ID')}
                </div>
              </div>
            ))
          ) : (
            <div className="col-span-full text-center py-12">
              <MessageSquare size={64} className="text-gray-400 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-gray-400 mb-2">
                Belum ada testimoni
              </h3>
              <p className="text-gray-500">
                Jadilah yang pertama memberikan testimoni!
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
