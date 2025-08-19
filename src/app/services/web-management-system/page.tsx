import type { Metadata } from 'next'
import Link from 'next/link'
import { Settings } from 'lucide-react'
import ContactSection from '@/components/ContactSection'

export const metadata: Metadata = {
  title: 'Web Management System | Layanan',
  description: 'Website dengan sistem manajemen: dashboard admin, autentikasi, database, dan arsitektur scalable.',
}

export default function WMSService() {
  const modules = [
    'Dashboard admin (grafik, KPI)',
    'CRUD data dengan validasi',
    'Role-based access (Admin, Staff, User)',
    'Laporan & eksport (CSV/PDF)',
    'Integrasi pembayaran / notifikasi opsional'
  ]

  const stack = [
    'Next.js 14 App Router',
    'TypeScript + Tailwind CSS',
    'Supabase / PostgreSQL',
    'NextAuth atau Supabase Auth',
    'Praktik caching & ISR'
  ]

  return (
    <section>
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center">
            <Settings className="text-white" />
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-white">Web Management System</h1>
        </div>

        <p className="text-gray-300 mb-8">
          Sistem manajemen lengkap untuk operasional bisnis Anda: aman, cepat, dan mudah digunakan.
        </p>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="glass-effect p-6 rounded-xl">
            <h2 className="text-xl font-semibold text-white mb-4">Modul Utama</h2>
            <ul className="space-y-2 text-gray-300">
              {modules.map((m, i) => (
                <li key={i} className="flex gap-2"><span className="text-pink-400">•</span> {m}</li>
              ))}
            </ul>
          </div>

          <div className="glass-effect p-6 rounded-xl">
            <h2 className="text-xl font-semibold text-white mb-4">Teknologi</h2>
            <ul className="space-y-2 text-gray-300">
              {stack.map((s, i) => (
                <li key={i} className="flex gap-2"><span className="text-purple-400">•</span> {s}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap gap-4">
          <Link href="#contact" className="px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg">Diskusi Kebutuhan</Link>
          <Link href="/" className="px-6 py-3 glass-effect text-white rounded-lg">Lihat Demo/Portfolio</Link>
        </div>
      </div>
      {/* Contact section anchor rendered here so /services/web-management-system#contact works */}
      <div className="mt-16">
        <ContactSection />
      </div>
    </section>
  )
}
