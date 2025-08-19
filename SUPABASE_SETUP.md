# 🔧 Setup Supabase untuk Gusnan Portfolio

## 📋 Langkah-langkah Setup

### 1. **Buat Supabase Project**

1. Buka [supabase.com](https://supabase.com)
2. Sign up/Sign in
3. Klik "New Project"
4. Isi nama project: `gusnan-portfolio`
5. Set password database yang kuat
6. Pilih region terdekat (Singapore)
7. Tunggu setup selesai (2-3 menit)

### 2. **Setup Database Schema**

1. **Buka SQL Editor** di Supabase Dashboard
2. **Copy paste SQL berikut:**

```sql
-- Create testimonials table
CREATE TABLE IF NOT EXISTS public.testimonials (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255),
    message TEXT NOT NULL,
    rating INTEGER NOT NULL DEFAULT 5 CHECK (rating >= 1 AND rating <= 5),
    approved BOOLEAN NOT NULL DEFAULT false,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Create indexes
CREATE INDEX IF NOT EXISTS idx_testimonials_approved ON public.testimonials(approved);
CREATE INDEX IF NOT EXISTS idx_testimonials_created_at ON public.testimonials(created_at);

-- Enable RLS
ALTER TABLE public.testimonials ENABLE ROW LEVEL SECURITY;

-- Policies
CREATE POLICY "Allow public read approved" ON public.testimonials
    FOR SELECT USING (approved = true);

CREATE POLICY "Allow public insert" ON public.testimonials
    FOR INSERT WITH CHECK (true);
```

3. **Klik "RUN"** untuk execute

### 3. **Get API Keys**

1. **Buka Settings → API** di Supabase Dashboard
2. **Copy values berikut:**
   - `URL`: https://your-project-id.supabase.co
   - `anon public key`: eyJhb...

### 4. **Update Environment Variables**

Update file `.env.local`:

```env
# Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL="https://your-project-id.supabase.co"
NEXT_PUBLIC_SUPABASE_ANON_KEY="your-anon-key-here"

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

### 5. **Test Database Connection**

1. **Restart development server:**

```bash
npm run dev
```

2. **Test submit testimoni** di website
3. **Check di Supabase Dashboard → Table Editor**

## 🛡️ Database Management

### Approve Testimoni

1. **Buka Supabase Dashboard**
2. **Go to Table Editor → testimonials**  
3. **Edit record** dan set `approved = true`
4. **Save changes**

### Monitor Data

- **Table Editor**: Lihat semua data
- **SQL Editor**: Run custom queries
- **API Logs**: Monitor API calls

## 🚀 Production Setup

Untuk production di Vercel:

1. **Add environment variables** di Vercel Dashboard
2. **Same values** seperti `.env.local`
3. **Deploy otomatis** akan menggunakan Supabase production

## 🔍 Troubleshooting

### Database Connection Error
```bash
# Check environment variables
echo $NEXT_PUBLIC_SUPABASE_URL
echo $NEXT_PUBLIC_SUPABASE_ANON_KEY
```

### RLS Issues
```sql
-- Check policies
SELECT * FROM pg_policies WHERE tablename = 'testimonials';
```

### Test API Manually
```bash
curl -X GET "https://your-project.supabase.co/rest/v1/testimonials?approved=eq.true" \
  -H "apikey: your-anon-key" \
  -H "Authorization: Bearer your-anon-key"
```

## ✅ Verification Checklist

- [ ] Supabase project created
- [ ] SQL schema executed successfully  
- [ ] API keys copied to `.env.local`
- [ ] Development server restarted
- [ ] Testimoni form submits successfully
- [ ] Data appears in Supabase Table Editor
- [ ] Approved testimonials show on website

---

**🎉 Supabase setup complete! Your testimonials are now powered by a robust PostgreSQL database!**
