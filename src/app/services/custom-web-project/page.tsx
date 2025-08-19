import type { Metadata } from 'next'
import Link from 'next/link'
import { Palette } from 'lucide-react'
import ContactSection from '@/components/ContactSection'

export const metadata: Metadata = {
  title: 'Custom Web Project | Layanan',
  description: 'Solusi website custom sesuai kebutuhan spesifik: desain, integrasi database, API, dan full-stack development.',
}

export default function CustomWebProjectService() {
  const scenarios = [
    'Company profile dengan CMS ringan',
    'Sistem booking/appointment',
    'Portal internal perusahaan',
    'Integrasi API pihak ketiga',
    'E-commerce sederhana'
  ]

  const benefits = [
    'Solusi sesuai kebutuhan (bukan template generic)',
    'Kinerja cepat dan aman',
    'Skalabilitas untuk jangka panjang',
    'Dokumentasi & handover yang rapi'
  ]

  return (
    <section>
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-r from-green-500 to-teal-500 flex items-center justify-center">
            <Palette className="text-white" />
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-white">Custom Web Project</h1>
        </div>

        <p className="text-gray-300 mb-8">
          Kami menyusun solusi unik sesuai objektif bisnis Anda, dari desain hingga implementasi backend dan integrasi.
        </p>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="glass-effect p-6 rounded-xl">
            <h2 className="text-xl font-semibold text-white mb-4">Contoh Kebutuhan</h2>
            <ul className="space-y-2 text-gray-300">
              {scenarios.map((s, i) => (
                <li key={i} className="flex gap-2"><span className="text-teal-400">•</span> {s}</li>
              ))}
            </ul>
          </div>

          <div className="glass-effect p-6 rounded-xl">
            <h2 className="text-xl font-semibold text-white mb-4">Keunggulan</h2>
            <ul className="space-y-2 text-gray-300">
              {benefits.map((b, i) => (
                <li key={i} className="flex gap-2"><span className="text-green-400">•</span> {b}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap gap-4">
          <Link href="#contact" className="px-6 py-3 bg-gradient-to-r from-green-600 to-teal-600 text-white rounded-lg">Bahas Proyek Anda</Link>
          <Link href="/" className="px-6 py-3 glass-effect text-white rounded-lg">Lihat Referensi</Link>
        </div>
      </div>
      {/* Contact section anchor rendered here so /services/custom-web-project#contact works */}
      <div className="mt-16">
        <ContactSection />
      </div>
    </section>
  )
}
