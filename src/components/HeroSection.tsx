'use client'

import { useEffect, useState } from 'react'
import DraggableNameTag from './DraggableNameTag'

export default function HeroSection() {
  const [text, setText] = useState('')
  const fullText = 'Mahasiswa Informatika Semester 3 - AI Enthusiast'
  
  useEffect(() => {
    let index = 0
    const timer = setInterval(() => {
      setText(fullText.slice(0, index))
      index++
      if (index > fullText.length) {
        clearInterval(timer)
      }
    }, 50)
    
    return () => clearInterval(timer)
  }, [])

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-32 w-80 h-80 bg-blue-500/20 rounded-full blur-3xl animate-pulse-slow"></div>
        <div className="absolute -bottom-40 -left-32 w-80 h-80 bg-purple-500/20 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '2s' }}></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-pink-500/10 rounded-full blur-3xl animate-float"></div>
      </div>

      {/* Draggable name tag */}
      <DraggableNameTag 
        name="Gusnan"
        subtitle="Informatika Semester 3"
        imageUrl="/gusnan-dev.jpg"
      />

      <div className="container mx-auto px-4 text-center relative z-10">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            <span className="gradient-text">Gusnan</span>
            <br />
            <span className="text-white">Developer</span>
          </h1>
          
          <div className="h-8 mb-8">
            <p className="text-xl md:text-2xl text-gray-300">
              {text}
              <span className="animate-pulse">|</span>
            </p>
          </div>

          <p className="text-lg text-gray-400 mb-12 max-w-2xl mx-auto leading-relaxed">
            Saya adalah mahasiswa Informatika semester 3 di UHN Sugriwa Denpasar dengan 
            ketertarikan besar pada dunia <span className="text-blue-400 font-semibold">Artificial Intelligence</span> dan 
            pengembangan teknologi digital. Di luar kegiatan akademik, saya senang membaca komik, 
            mengeksplorasi teknologi baru, dan terus belajar untuk meningkatkan kemampuan dalam 
            pemrograman serta pengembangan web.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="#projects" 
              className="px-8 py-4 bg-gradient-to-r from-blue-500 to-purple-600 text-white font-medium rounded-full hover:from-blue-600 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-blue-500/25 flex items-center gap-2 justify-center"
              aria-label="Lihat Projects"
            >
              <img src="https://api.iconify.design/lucide/rocket.svg?color=white" alt="Rocket icon" className="w-5 h-5" loading="lazy" />
              <span>Lihat Projects</span>
            </a>
            <a 
              href="#contact" 
              className="px-8 py-4 glass-effect text-white font-medium rounded-full hover:bg-white/20 transition-all duration-300 transform hover:scale-105 flex items-center gap-2 justify-center"
              aria-label="Hubungi Saya"
            >
              <img src="https://api.iconify.design/lucide/mail.svg?color=white" alt="Mail icon" className="w-5 h-5" loading="lazy" />
              <span>Hubungi Saya</span>
            </a>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-gray-400 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-gray-400 rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  )
}
