# 🚀 Gusnan Dev - Portfolio Website

Portfolio website modern dengan Next.js, TypeScript, Tailwind CSS, dan fitur testimoni interaktif.

## ✨ Fitur

- 🎨 **Design Modern**: Glass morphism design dengan animasi smooth
- 📱 **Responsive**: Optimized untuk semua device
- 🏷️ **Draggable Name Tag**: Name tag persegi dengan tali dan efek mental-mental
- ⭐ **Sistem Testimoni**: User bisa menambahkan testimoni (Supabase)
- 📧 **Contact Form**: Form kontak dengan Nodemailer
- 🎯 **SEO Friendly**: Meta tags dan struktur yang optimal
- ⚡ **Performance**: Next.js App Router untuk performa terbaik
- 🎭 **Lucide Icons**: Beautiful icons from Lucide React

## 🛠️ Tech Stack

- **Framework**: Next.js 14
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Database**: Supabase (PostgreSQL)
- **Email**: Nodemailer
- **Icons**: Lucide React
- **Animations**: Framer Motion
- **Deployment**: Vercel Ready

## 📁 Struktur Project

```
src/
├── app/
│   ├── api/
│   │   ├── contact/route.ts      # API endpoint contact form
│   │   └── testimonials/route.ts # API endpoint testimonials
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── ContactSection.tsx        # Section contact
│   ├── DraggableNameTag.tsx     # Name tag yang bisa di-drag
│   ├── HeroSection.tsx          # Hero section utama
│   ├── Navigation.tsx           # Navigation bar
│   ├── ProjectsSection.tsx      # Section projects
│   ├── ServicesSection.tsx      # Section services
│   └── TestimonialsSection.tsx  # Section testimoni
└── lib/
    └── db.ts                    # Database connection
```

## 🚀 Getting Started

### 1. Clone & Install

```bash
git clone <repository-url>
cd gusnan-dev
npm install
```

### 2. Environment Variables

Buat file `.env.local`:

```env
# Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL="https://your-project.supabase.co"
NEXT_PUBLIC_SUPABASE_ANON_KEY="your-supabase-anon-key"

# Nodemailer Configuration
SMTP_HOST="smtp.gmail.com"
SMTP_PORT=587
SMTP_USER="anandaproject52@gmail.com"
SMTP_PASS="your-app-password-here"

# Contact Information
NEXT_PUBLIC_TELEGRAM="@gusnandev"
NEXT_PUBLIC_EMAIL="anandaproject52@gmail.com"
NEXT_PUBLIC_WHATSAPP="+6285137781891"
NEXT_PUBLIC_GITHUB="https://github.com/Ananda993"
```

### 3. Setup Supabase Database

1. **Buat project di [Supabase](https://supabase.com)**
2. **Jalankan SQL schema di SQL Editor**:

```sql
-- Copy dari file supabase-schema.sql
-- Atau jalankan command:
```

```bash
# Run SQL schema
psql -h your-db-host -U postgres -d postgres -f supabase-schema.sql
```

3. **Update environment variables** dengan URL dan Key dari Supabase Dashboard

### 4. Run Development

```bash
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000)

## 📧 Setup Email

Untuk menggunakan fitur contact form:

1. **Gmail Setup**:
   - Enable 2-factor authentication
   - Generate App Password di Google Account settings
   - Gunakan App Password sebagai `SMTP_PASS`

2. **Alternative SMTP**:
   - Bisa gunakan service lain seperti SendGrid, Mailgun, dll
   - Update konfigurasi di `.env.local`

## 💾 Database Management

### Lihat Database
```bash
npx prisma studio
```

### Reset Database
```bash
npx prisma db push --force-reset
```

### Approve Testimoni
Testimonial default masuk sebagai `approved: false`. Untuk approve:

1. Buka Prisma Studio: `npx prisma studio`
2. Go to Testimonials table
3. Edit record dan set `approved: true`

## 🚀 Deployment ke Vercel

### 1. Push ke GitHub

```bash
git add .
git commit -m "Initial commit"
git push origin main
```

### 2. Deploy ke Vercel

1. Connect GitHub repo di [vercel.com](https://vercel.com)
2. Set environment variables di Vercel dashboard
3. Deploy otomatis setiap push ke main branch

### 3. Database di Production

Untuk production, disarankan upgrade ke PostgreSQL:

```bash
# Install PostgreSQL adapter
npm install @prisma/client postgresql

# Update schema.prisma
datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}
```

## 🎨 Customization

### Ganti Warna Theme
Edit `tailwind.config.js`:

```js
theme: {
  extend: {
    colors: {
      primary: {
        // Your color palette
      }
    }
  }
}
```

### Tambah Section Baru
1. Buat component di `src/components/`
2. Import dan tambahkan di `src/app/page.tsx`
3. Update navigation di `Navigation.tsx`

### Ganti Foto Profile
Replace `public/gusnan-dev.jpg` dengan foto Anda

## 📱 Features Detail

### 🏷️ Draggable Name Tag
- Foto profile yang bisa di-drag ke mana saja
- Animation hover dan drag effect
- Responsive di semua device

### ⭐ Sistem Testimoni
- Form testimoni dengan rating 1-5 star
- Moderation system (approve manual)
- Display testimoni yang sudah disetujui

### 📧 Contact Form
- Form dengan validasi
- Email notification dengan template HTML
- Response handling

## 🔧 Scripts

```bash
npm run dev          # Run development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint
```

## 📄 License

MIT License - feel free to use for your own portfolio!

## 🤝 Contributing

Pull requests welcome! For major changes, please open an issue first.

---

**Made with ❤️ by Gusnan Dev**
