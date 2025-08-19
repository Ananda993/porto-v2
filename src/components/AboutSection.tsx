export default function AboutSection() {
  const facts = [
    {
      icon: 'https://api.iconify.design/lucide/map-pin.svg?color=white',
      label: 'Lokasi',
      value: 'Denpasar, Bali'
    },
    {
      icon: 'https://api.iconify.design/lucide/graduation-cap.svg?color=white',
      label: 'Pendidikan',
      value: 'Mahasiswa Informatika (Semester 3)'
    },
    {
      icon: 'https://api.iconify.design/lucide/cpu.svg?color=white',
      label: 'Fokus',
      value: 'AI & Web Development'
    },
    {
      icon: 'https://api.iconify.design/lucide/calendar-check.svg?color=white',
      label: 'Ketersediaan',
      value: 'Freelance / Part-time'
    }
  ]

  const skills = [
    { name: 'Next.js', icon: 'https://cdn.simpleicons.org/nextdotjs/FFFFFF' },
    { name: 'TypeScript', icon: 'https://cdn.simpleicons.org/typescript/FFFFFF' },
    { name: 'Tailwind', icon: 'https://cdn.simpleicons.org/tailwindcss/FFFFFF' },
    { name: 'Supabase', icon: 'https://cdn.simpleicons.org/supabase/FFFFFF' },
    { name: 'Node.js', icon: 'https://cdn.simpleicons.org/nodedotjs/FFFFFF' },
    { name: 'PostgreSQL', icon: 'https://cdn.simpleicons.org/postgresql/FFFFFF' },
  ]

  return (
    <section id="about" className="py-20 relative">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="gradient-text">About</span>
          </h2>
          <p className="text-gray-400 max-w-3xl mx-auto">
            Saya fokus pada pembuatan web modern yang cepat, responsif, dan terukur. Ketertarikan utama
            saya ada di bidang Artificial Intelligence dan bagaimana mengintegrasikannya ke produk digital
            yang nyata dan bermanfaat.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 items-stretch">
          {/* Bio card */}
          <div className="glass-effect p-8 rounded-xl h-full">
            <h3 className="text-2xl font-bold text-white mb-6">Ringkasan</h3>
            <p className="text-gray-300 leading-relaxed">
              Saya membangun aplikasi web menggunakan Next.js 14, TypeScript, dan Tailwind CSS, lengkap
              dengan integrasi database (Supabase/PostgreSQL), autentikasi, dan deployment ke Vercel.
              Saya mengutamakan kualitas kode, aksesibilitas, dan pengalaman pengguna.
            </p>

            <div className="grid sm:grid-cols-2 gap-4 mt-6">
              {facts.map((f, i) => (
                <div key={i} className="flex items-center gap-3 p-4 rounded-lg bg-white/5 border border-white/10">
                  <div className="w-10 h-10 rounded-md bg-white/10 flex items-center justify-center">
                    <img src={f.icon} alt={f.label} className="w-5 h-5" loading="lazy" />
                  </div>
                  <div>
                    <div className="text-sm text-gray-400">{f.label}</div>
                    <div className="text-white font-medium">{f.value}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Skills card */}
          <div className="glass-effect p-8 rounded-xl h-full">
            <h3 className="text-2xl font-bold text-white mb-6">Teknologi Utama</h3>
            <div className="grid grid-cols-3 sm:grid-cols-6 gap-4">
              {skills.map((s) => (
                <div key={s.name} className="group flex flex-col items-center gap-2 p-3 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 transition">
                  <img src={s.icon} alt={s.name} className="w-8 h-8 opacity-90 group-hover:opacity-100 transition-opacity" loading="lazy" />
                  <span className="text-xs text-gray-300">{s.name}</span>
                </div>
              ))}
            </div>

            <div className="mt-6 text-gray-400 text-sm">
              Selalu siap mempelajari tools baru sesuai kebutuhan proyek.
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
