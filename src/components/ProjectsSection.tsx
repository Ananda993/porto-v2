'use client'

import { ExternalLink, Github, Rocket } from 'lucide-react'

export default function ProjectsSection() {
  const projects = [
    {
      title: 'Movie Mitshu',
      description: 'Website sederhana untuk mencari dan menampilkan daftar film menggunakan OMDb API.',
      tech: ['HTML', 'CSS', 'JavaScript'],
      link: 'https://movie-mitshu.netlify.app/',
      gradient: 'from-red-500 to-orange-500'
    },
    {
      title: 'Mitshu Audio Visual',
      description: 'Web audio-visual interaktif di mana user bisa upload file MP3 untuk diputar dengan efek visual.',
      tech: ['HTML', 'CSS', 'JavaScript'],
      link: 'https://mitshu-audiovisual.netlify.app/',
      gradient: 'from-purple-500 to-pink-500'
    },
    {
      title: 'Math Mitshu',
      description: 'Website edukasi matematika untuk anak-anak dengan UI/UX yang ramah dan menyenangkan.',
      tech: ['HTML', 'CSS', 'JavaScript'],
      link: 'https://mathmitshu.netlify.app/',
      gradient: 'from-green-500 to-teal-500'
    },
    {
      title: 'Waifuku',
      description: 'Chatbot karakter Mitsuha (Kimi no Nawa) dengan antarmuka sederhana.',
      tech: ['HTML', 'CSS', 'JavaScript'],
      link: 'https://waifuku.netlify.app/',
      gradient: 'from-blue-500 to-cyan-500'
    },
    {
      title: 'Mitsuhaa Blog',
      description: 'Blog sederhana tentang rekomendasi OS ringan.',
      tech: ['HTML', 'CSS', 'JavaScript'],
      link: 'https://mitsuhaa-blog.netlify.app/',
      gradient: 'from-indigo-500 to-purple-500'
    },
    {
      title: 'Bytenova Class Management',
      description: 'Web manajemen kelas Bytenova, dengan fitur berbasis database.',
      tech: ['PHP', 'MySQL', 'HTML', 'CSS', 'JavaScript'],
      link: 'https://byte.motobudget.my.id/',
      gradient: 'from-yellow-500 to-orange-500'
    },
    {
      title: 'Motobudget',
      description: 'Web manajemen keuangan sederhana untuk motor.',
      tech: ['PHP', 'MySQL', 'HTML', 'CSS', 'JavaScript'],
      link: 'https://motobudget.my.id/',
      gradient: 'from-gray-600 to-gray-800'
    }
  ]

  return (
    <section id="projects" className="py-20 relative">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 flex items-center justify-center gap-3">
            <Rocket className="text-blue-400" size={48} />
            <span className="gradient-text">My Projects</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Berikut adalah beberapa project yang telah saya kembangkan
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div 
              key={index}
              className="glass-effect rounded-xl overflow-hidden card-hover group"
            >
              <div className={`h-2 bg-gradient-to-r ${project.gradient}`}></div>
              
              <div className="p-6">
                <h3 className="text-xl font-bold mb-3 text-white group-hover:text-blue-400 transition-colors duration-300">
                  {project.title}
                </h3>
                
                <p className="text-gray-400 mb-4 leading-relaxed text-sm">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tech.map((tech, techIndex) => (
                    <span 
                      key={techIndex}
                      className="px-3 py-1 bg-gray-700/50 text-gray-300 text-xs rounded-full"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex gap-3">
                  <a 
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex items-center justify-center gap-2 py-2 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white text-sm rounded-lg transition-all duration-300 transform hover:scale-105"
                  >
                    <ExternalLink size={16} />
                    Live Demo
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <a 
            href={process.env.NEXT_PUBLIC_GITHUB}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 glass-effect text-white font-medium rounded-full hover:bg-white/20 transition-all duration-300 transform hover:scale-105"
          >
            <Github size={20} />
            Lihat Semua di GitHub
          </a>
        </div>
      </div>
    </section>
  )
}
