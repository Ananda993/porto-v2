import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Gusnan Dev - Portfolio & Services',
  description: 'Portfolio website of Gusnan, a Computer Science student specializing in AI and web development. Offering landing page development, web management systems, and custom web projects.',
  keywords: 'portfolio, web developer, AI, computer science, landing page, web development, Indonesia',
  authors: [{ name: 'Gusnan' }],
  openGraph: {
    title: 'Gusnan Dev - Portfolio & Services',
    description: 'Computer Science student specializing in AI and web development',
    type: 'website',
  }
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <div className="min-h-screen bg-gradient-to-br from-slate-900 via-gray-900 to-black">
          {children}
        </div>
      </body>
    </html>
  )
}
