import type { Metadata } from 'next'
import Link from 'next/link'
import { Rocket } from 'lucide-react'
import ContactSection from '@/components/ContactSection'

export const metadata: Metadata = {
  title: 'Landing Page Development | Layanan',
  description: 'Landing page modern, responsif, SEO-friendly untuk branding dan promosi bisnis Anda.',
}

export default function LandingPageService() {
  const deliverables = [
    'Desain responsif berbasis Tailwind CSS',
    'Optimasi SEO (struktur heading, meta tags, Open Graph)',
    'Skor performa bagus (lazy load, image optimization)',
    'Integrasi formulir kontak dan analitik',
    'Deployment ke Vercel + setup domain'
  ]

  const process = [
    'Discovery & kebutuhan bisnis',
    'Wireframe & desain visual',
    'Implementasi Next.js 14 + TypeScript',
    'Copywriting & optimasi SEO',
    'Testing & peluncuran'
  ]

  return (
    <section>
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-r from-blue-500 to-cyan-500 flex items-center justify-center">
            <Rocket className="text-white" />
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-white">Landing Page Development</h1>
        </div>

        <p className="text-gray-300 mb-8">
          Saya membuat landing page modern, responsif, dan SEO-friendly untuk membantu meningkatkan konversi dan kredibilitas brand Anda.
        </p>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="glass-effect p-6 rounded-xl">
            <h2 className="text-xl font-semibold text-white mb-4">Apa yang Anda Dapatkan</h2>
            <ul className="space-y-2 text-gray-300">
              {deliverables.map((item, i) => (
                <li key={i} className="flex gap-2"><span className="text-blue-400">•</span> {item}</li>
              ))}
            </ul>
          </div>

          <div className="glass-effect p-6 rounded-xl">
            <h2 className="text-xl font-semibold text-white mb-4">Proses Pengerjaan</h2>
            <ol className="space-y-2 text-gray-300 list-decimal list-inside">
              {process.map((step, i) => (
                <li key={i}>{step}</li>
              ))}
            </ol>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap gap-4">
          <Link href="#contact" className="px-6 py-3 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-lg">Konsultasi Gratis</Link>
          <Link href="/" className="px-6 py-3 glass-effect text-white rounded-lg">Lihat Portfolio</Link>
        </div>
      </div>
      {/* Contact section anchor rendered here so /services/landing-page#contact works */}
      <div className="mt-16">
        <ContactSection />
      </div>
    </section>
  )
}
