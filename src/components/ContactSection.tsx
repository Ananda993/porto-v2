'use client'

import { useState } from 'react'
import { Mail, Phone, Send, Zap } from 'lucide-react'

// Small helper to render external icons as images
function IconImg({ src, alt, size = 24 }: { src: string; alt: string; size?: number }) {
  return (
    <img
      src={src}
      alt={alt}
      width={size}
      height={size}
      className="w-6 h-6 object-contain"
      loading="lazy"
      referrerPolicy="no-referrer"
    />
  )
}

export default function ContactSection() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })

      if (response.ok) {
        setFormData({ name: '', email: '', subject: '', message: '' })
        alert('Pesan berhasil dikirim! Saya akan membalas segera.')
      } else {
        try {
          const err = await response.json()
          alert(err?.error || 'Gagal mengirim pesan. Silakan coba lagi.')
        } catch {
          alert('Gagal mengirim pesan. Silakan coba lagi.')
        }
      }
    } catch (error) {
      console.error('Error sending message:', error)
      alert('Terjadi kesalahan. Silakan coba lagi.')
    } finally {
      setIsSubmitting(false)
    }
  }

  const contactInfo = [
    {
      icon: (
        <IconImg
          src="https://cdn.simpleicons.org/telegram/FFFFFF"
          alt="Telegram icon"
        />
      ),
      label: 'Telegram',
      value: process.env.NEXT_PUBLIC_TELEGRAM,
      link: `https://t.me/${process.env.NEXT_PUBLIC_TELEGRAM?.replace('@', '')}`,
      color: 'from-blue-500 to-blue-600'
    },
    {
      icon: (
        <IconImg
          src="https://api.iconify.design/mdi/email.svg?color=white"
          alt="Email icon"
        />
      ),
      label: 'Email',
      value: process.env.NEXT_PUBLIC_EMAIL,
      link: `mailto:${process.env.NEXT_PUBLIC_EMAIL}`,
      color: 'from-red-500 to-red-600'
    },
    {
      icon: (
        <IconImg
          src="https://cdn.simpleicons.org/whatsapp/FFFFFF"
          alt="WhatsApp icon"
        />
      ),
      label: 'WhatsApp',
      value: process.env.NEXT_PUBLIC_WHATSAPP,
      link: `https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP?.replace('+', '')}`,
      color: 'from-green-500 to-green-600'
    },
    {
      icon: (
        <IconImg
          src="https://cdn.simpleicons.org/github/FFFFFF"
          alt="GitHub icon"
        />
      ),
      label: 'GitHub',
      value: 'Ananda993',
      link: process.env.NEXT_PUBLIC_GITHUB,
      color: 'from-gray-600 to-gray-700'
    }
  ]

  return (
    <section id="contact" className="py-20 relative">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 flex items-center justify-center gap-3">
            <Mail className="text-blue-400" size={48} />
            <span className="gradient-text">Hubungi Saya</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Mari berkolaborasi! Hubungi saya untuk diskusi project atau sekadar ngobrol tentang teknologi
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div className="space-y-8">
            <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
              <Phone className="text-green-400" size={24} />
              Mari Terhubung
            </h3>
            
            <div className="grid sm:grid-cols-2 gap-4">
              {contactInfo.map((info, index) => (
                <a
                  key={index}
                  href={info.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass-effect p-6 rounded-xl card-hover group flex flex-col items-center text-center"
                >
                  <div className={`w-12 h-12 bg-gradient-to-r ${info.color} rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                    {info.icon}
                  </div>
                  <h4 className="font-bold text-white mb-2">{info.label}</h4>
                  <p className="text-sm text-gray-400 break-all">{info.value}</p>
                </a>
              ))}
            </div>

            <div className="glass-effect p-6 rounded-xl">
              <h4 className="font-bold text-white mb-4 flex items-center gap-2">
                <Zap className="text-yellow-400" size={20} />
                Quick Response
              </h4>
              <p className="text-gray-400 leading-relaxed">
                Saya biasanya merespons dalam 1-2 jam di hari kerja. Untuk project urgent, 
                hubungi via WhatsApp untuk respons yang lebih cepat.
              </p>
            </div>
          </div>

          {/* Contact Form */}
          <div className="glass-effect p-8 rounded-xl">
            <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
              <Send className="text-blue-400" size={24} />
              Kirim Pesan
            </h3>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-gray-300 mb-2">Nama *</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 bg-gray-800/50 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-blue-500 transition-colors duration-300"
                    placeholder="Nama Anda"
                  />
                </div>
                <div>
                  <label className="block text-gray-300 mb-2">Email *</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-3 bg-gray-800/50 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-blue-500 transition-colors duration-300"
                    placeholder="email@example.com"
                  />
                </div>
              </div>

              <div>
                <label className="block text-gray-300 mb-2">Subject *</label>
                <input
                  type="text"
                  required
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  className="w-full px-4 py-3 bg-gray-800/50 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-blue-500 transition-colors duration-300"
                  placeholder="Subject pesan"
                />
              </div>

              <div>
                <label className="block text-gray-300 mb-2">Pesan *</label>
                <textarea
                  required
                  rows={5}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-4 py-3 bg-gray-800/50 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-blue-500 transition-colors duration-300 resize-none"
                  placeholder="Ceritakan tentang project atau hal yang ingin Anda diskusikan..."
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full flex items-center justify-center gap-2 py-4 bg-gradient-to-r from-blue-500 to-purple-600 text-white font-medium rounded-lg hover:from-blue-600 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
              >
                <Send size={20} />
                {isSubmitting ? 'Mengirim...' : 'Kirim Pesan'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
