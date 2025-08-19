'use client'

import Link from 'next/link'
import { Rocket, Settings, Palette } from 'lucide-react'

export default function ServicesSection() {
  const services = [
    {
      icon: Rocket,
      title: 'Landing Page Development',
      slug: 'landing-page',
      description: 'Saya membantu membuat landing page yang modern, responsif, dan SEO-friendly untuk mendukung branding dan promosi bisnis Anda.',
      features: ['Responsive Design', 'SEO Optimized', 'Fast Loading', 'Modern UI/UX'],
      gradient: 'from-blue-500 to-cyan-500'
    },
    {
      icon: Settings,
      title: 'Web Management System',
      slug: 'web-management-system',
      description: 'Pembuatan website dengan sistem manajemen (seperti booking, dashboard, dan pengelolaan data) yang mudah digunakan, efisien, dan scalable.',
      features: ['Admin Dashboard', 'Database Management', 'User Authentication', 'Scalable Architecture'],
      gradient: 'from-purple-500 to-pink-500'
    },
    {
      icon: Palette,
      title: 'Custom Web Project',
      slug: 'custom-web-project',
      description: 'Menyediakan solusi website sesuai kebutuhan spesifik Anda, mulai dari desain hingga pengembangan berbasis database.',
      features: ['Custom Design', 'Database Integration', 'API Development', 'Full-Stack Solution'],
      gradient: 'from-green-500 to-teal-500'
    }
  ]

  return (
    <section id="services" className="py-20 relative">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="gradient-text">Services</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Layanan pengembangan web profesional untuk kebutuhan bisnis Anda
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div 
              key={index}
              className="glass-effect p-8 rounded-xl card-hover group"
            >
              <div className={`w-16 h-16 bg-gradient-to-r ${service.gradient} rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                <service.icon size={32} className="text-white" />
              </div>
              
              <h3 className="text-xl font-bold mb-4 text-white group-hover:text-blue-400 transition-colors duration-300">
                {service.title}
              </h3>
              
              <p className="text-gray-400 mb-6 leading-relaxed">
                {service.description}
              </p>

              <div className="space-y-2">
                {service.features.map((feature, featureIndex) => (
                  <div key={featureIndex} className="flex items-center text-sm text-gray-300">
                    <div className="w-2 h-2 bg-blue-400 rounded-full mr-3"></div>
                    {feature}
                  </div>
                ))}
              </div>

              <div className="mt-6 pt-6 border-t border-gray-700">
                <Link
                  href={`/services/${service.slug}`}
                  aria-label={`Pelajari lebih lanjut tentang ${service.title}`}
                  className="block text-center w-full py-3 bg-gradient-to-r from-gray-700 to-gray-600 hover:from-blue-600 hover:to-purple-600 text-white rounded-lg transition-all duration-300 transform hover:scale-105"
                >
                  Pelajari Lebih Lanjut
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
