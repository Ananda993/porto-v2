import Link from 'next/link'

const cards = [
  { title: 'Landing Page Development', href: '/services/landing-page', desc: 'Landing page modern, responsif, dan SEO-friendly.' },
  { title: 'Web Management System', href: '/services/web-management-system', desc: 'Dashboard admin, autentikasi, dan manajemen data.' },
  { title: 'Custom Web Project', href: '/services/custom-web-project', desc: 'Solusi web khusus sesuai kebutuhan bisnis Anda.' },
]

export default function ServicesIndexPage() {
  return (
    <section>
      <h1 className="text-3xl md:text-4xl font-bold text-white mb-8">Layanan</h1>
      <div className="grid md:grid-cols-3 gap-6">
        {cards.map((c) => (
          <Link key={c.href} href={c.href} className="glass-effect p-6 rounded-xl block hover:scale-[1.01] transition-transform">
            <h2 className="text-xl font-semibold text-white mb-2">{c.title}</h2>
            <p className="text-gray-300">{c.desc}</p>
          </Link>
        ))}
      </div>
    </section>
  )
}
