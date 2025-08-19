'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Home, User, Zap, Rocket, Star, Mail, Menu } from 'lucide-react'

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState('home')

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
      
      // Update active section based on scroll position
      const sections = ['home', 'about', 'services', 'projects', 'testimonials', 'contact']
      const current = sections.find(section => {
        const element = document.getElementById(section)
        if (element) {
          const rect = element.getBoundingClientRect()
          return rect.top <= 100 && rect.bottom >= 100
        }
        return false
      })
      
      if (current) setActiveSection(current)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navItems = [
    { href: '#home', label: 'Home', icon: Home },
    { href: '#about', label: 'About', icon: User },
    { href: '#services', label: 'Services', icon: Zap },
    { href: '#projects', label: 'Projects', icon: Rocket },
    { href: '#testimonials', label: 'Testimonials', icon: Star },
    { href: '#contact', label: 'Contact', icon: Mail },
  ]

  return (
    <nav className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
      isScrolled ? 'glass-effect backdrop-blur-md' : 'bg-transparent'
    }`}>
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link href="#home" className="font-bold text-xl gradient-text">
            Gusnan Dev
          </Link>
          
          <div className="hidden md:flex space-x-8">
            {navItems.map(item => (
              <Link
                key={item.href}
                href={item.href}
                className={`relative px-3 py-2 text-sm font-medium transition-all duration-300 hover:text-blue-400 flex items-center gap-2 ${
                  activeSection === item.href.slice(1) 
                    ? 'text-blue-400' 
                    : 'text-gray-300'
                }`}
              >
                <item.icon size={16} />
                {item.label}
                {activeSection === item.href.slice(1) && (
                  <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full"></div>
                )}
              </Link>
            ))}
          </div>

          {/* Mobile menu button */}
          <button className="md:hidden p-2 rounded-lg glass-effect">
            <Menu size={20} className="text-white" />
          </button>
        </div>
      </div>
    </nav>
  )
}
