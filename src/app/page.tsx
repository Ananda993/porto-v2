import Navigation from '@/components/Navigation'
import HeroSection from '@/components/HeroSection'
import AboutSection from '@/components/AboutSection'
import ServicesSection from '@/components/ServicesSection'
import ProjectsSection from '@/components/ProjectsSection'
import TestimonialsSection from '@/components/TestimonialsSection'
import ContactSection from '@/components/ContactSection'

export default function Home() {
  return (
    <main className="relative">
      <Navigation />
      <HeroSection />
  <AboutSection />
      <ServicesSection />
      <ProjectsSection />
      <TestimonialsSection />
      <ContactSection />
      
      {/* Footer */}
      <footer className="bg-gray-900/50 backdrop-blur-md border-t border-gray-700">
        <div className="container mx-auto px-4 py-8">
          <div className="text-center">
            <h3 className="text-xl font-bold gradient-text mb-4">Gusnan Dev</h3>
            <p className="text-gray-400 mb-4">
              Mahasiswa Informatika • AI Enthusiast • Web Developer
            </p>
            
            <div className="flex justify-center space-x-6 mb-6">
              <a 
                href={`https://t.me/${process.env.NEXT_PUBLIC_TELEGRAM?.replace('@', '')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 text-gray-300 hover:text-white transition-colors duration-300"
              >
                <img src="https://cdn.simpleicons.org/telegram/FFFFFF" alt="Telegram" className="w-5 h-5 opacity-80 group-hover:opacity-100 transition-opacity" />
                <span className="text-sm">Telegram</span>
              </a>
              <a 
                href={`mailto:${process.env.NEXT_PUBLIC_EMAIL}`}
                className="group inline-flex items-center gap-2 text-gray-300 hover:text-white transition-colors duration-300"
              >
                <img src="https://api.iconify.design/mdi/email.svg?color=white" alt="Email" className="w-5 h-5 opacity-80 group-hover:opacity-100 transition-opacity" />
                <span className="text-sm">Email</span>
              </a>
              <a 
                href={`https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP?.replace('+', '')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 text-gray-300 hover:text-white transition-colors duration-300"
              >
                <img src="https://cdn.simpleicons.org/whatsapp/FFFFFF" alt="WhatsApp" className="w-5 h-5 opacity-80 group-hover:opacity-100 transition-opacity" />
                <span className="text-sm">WhatsApp</span>
              </a>
              <a 
                href={process.env.NEXT_PUBLIC_GITHUB}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 text-gray-300 hover:text-white transition-colors duration-300"
              >
                <img src="https://cdn.simpleicons.org/github/FFFFFF" alt="GitHub" className="w-5 h-5 opacity-80 group-hover:opacity-100 transition-opacity" />
                <span className="text-sm">GitHub</span>
              </a>
            </div>
            
            <div className="border-t border-gray-700 pt-6">
              <p className="text-gray-500 text-sm">
                © 2025 Gusnan Dev. Made with ❤️ using Next.js & Tailwind CSS
              </p>
            </div>
          </div>
        </div>
      </footer>
    </main>
  )
}
