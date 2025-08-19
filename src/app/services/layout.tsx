import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Layanan | Gusnan Dev',
  description: 'Detail layanan: Landing Page Development, Web Management System, dan Custom Web Project.',
}

export default function ServicesLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="container mx-auto px-4 py-16">
      {children}
    </div>
  )
}
