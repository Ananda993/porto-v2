import { NextRequest, NextResponse } from 'next/server'
import nodemailer from 'nodemailer'

export async function POST(request: NextRequest) {
  try {
    const { name, email, subject, message } = await request.json()

    // Validasi input
    if (!name || !email || !subject || !message) {
      return NextResponse.json(
        { error: 'All fields are required' },
        { status: 400 }
      )
    }

  const USE_MOCK = process.env.USE_CONTACT_MOCK === 'true'

    // In mock mode, skip real SMTP and return success
    if (USE_MOCK) {
      return NextResponse.json(
        { message: 'Email sent successfully (mock mode)' },
        { status: 200 }
      )
    }

    // Validate SMTP envs
    const SMTP_SERVICE = process.env.SMTP_SERVICE // e.g., 'gmail'
    const SMTP_HOST = process.env.SMTP_HOST
    const SMTP_PORT = parseInt(process.env.SMTP_PORT || '')
    const SMTP_USER = process.env.SMTP_USER
    const SMTP_PASS = process.env.SMTP_PASS

    // Determine provider type early for better error messages
    const isGmail = (SMTP_SERVICE?.toLowerCase() === 'gmail') || /gmail\.com$/i.test(SMTP_HOST || '')

    // Helpful guard for common misconfig (placeholder password)
    const looksLikePlaceholder = !SMTP_PASS || /your-app-password-here/i.test(String(SMTP_PASS))

    if (!SMTP_USER || looksLikePlaceholder || (!SMTP_SERVICE && !SMTP_HOST)) {
      console.error('SMTP config missing: ensure SMTP_USER, SMTP_PASS and SMTP_HOST or SMTP_SERVICE are set')
      return NextResponse.json(
        { error: isGmail
            ? 'Email belum terkonfigurasi. Untuk Gmail, aktifkan 2FA lalu pakai App Password sebagai SMTP_PASS.'
            : 'Email service not configured. Please set SMTP credentials.' },
        { status: 500 }
      )
    }

    // Konfigurasi transporter (service-first if provided)
    const finalPort = Number.isFinite(SMTP_PORT) && SMTP_PORT > 0 ? SMTP_PORT : (isGmail ? 465 : 587)
    const finalSecure = finalPort === 465

    const transporter = SMTP_SERVICE
      ? nodemailer.createTransport({
          service: SMTP_SERVICE,
          auth: { user: SMTP_USER, pass: SMTP_PASS },
        })
      : nodemailer.createTransport({
          host: SMTP_HOST,
          port: finalPort,
          secure: finalSecure,
          auth: { user: SMTP_USER, pass: SMTP_PASS },
        })

    // Optional: verify connection quickly (fail fast with clear error)
    try {
      await transporter.verify()
    } catch (verifyErr: any) {
      console.error('SMTP verification failed:', verifyErr)
      const code = verifyErr?.code || verifyErr?.responseCode
      let msg = 'Gagal verifikasi layanan email.'
      if (code === 'EAUTH' || String(code) === '535') {
        msg = 'Login SMTP gagal. Jika menggunakan Gmail, aktifkan 2FA dan gunakan App Password.'
      } else if (code === 'ECONNECTION' || code === 'ETIMEDOUT') {
        msg = 'Tidak dapat terhubung ke server email (timeout/connection). Pastikan port 587 terbuka.'
      }
      return NextResponse.json({ error: msg }, { status: 500 })
    }

    // Template email
    const htmlContent = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); border-radius: 10px;">
        <div style="background: white; padding: 30px; border-radius: 10px; box-shadow: 0 10px 30px rgba(0,0,0,0.1);">
          <h2 style="color: #333; margin-bottom: 20px; text-align: center; border-bottom: 3px solid #667eea; padding-bottom: 10px;">
            Pesan Baru dari Portfolio Website
          </h2>
          
          <div style="background: #f8f9fa; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <h3 style="color: #495057; margin-top: 0;">Detail Pengirim:</h3>
            <p style="margin: 5px 0;"><strong>Nama:</strong> ${name}</p>
            <p style="margin: 5px 0;"><strong>Email:</strong> ${email}</p>
            <p style="margin: 5px 0;"><strong>Subject:</strong> ${subject}</p>
          </div>
          
          <div style="background: #e3f2fd; padding: 20px; border-radius: 8px; border-left: 4px solid #2196f3;">
            <h3 style="color: #1976d2; margin-top: 0;">Pesan:</h3>
            <p style="line-height: 1.6; color: #333; white-space: pre-wrap;">${message}</p>
          </div>
          
          <div style="margin-top: 30px; padding: 20px; background: #f1f3f4; border-radius: 8px; text-align: center;">
            <p style="margin: 0; color: #666; font-size: 14px;">
              Pesan ini dikirim otomatis dari form kontak di website portfolio Gusnan Dev
            </p>
            <p style="margin: 5px 0 0 0; color: #666; font-size: 14px;">
              Dikirim pada: ${new Date().toLocaleString('id-ID')}
            </p>
          </div>
        </div>
      </div>
    `

    // Opsi email
    const mailOptions = {
      from: `"Portfolio Contact Form" <${SMTP_USER}>`,
      to: process.env.CONTACT_RECIPIENT || SMTP_USER,
      subject: `New Message: ${subject}`,
      html: htmlContent,
      text: `Pesan Baru dari Portfolio Website\n\nNama: ${name}\nEmail: ${email}\nSubject: ${subject}\n\nPesan:\n${message}\n\nDikirim pada: ${new Date().toLocaleString('id-ID')}`,
      replyTo: email,
    }

    // Kirim email
    try {
      await transporter.sendMail(mailOptions)
    } catch (sendErr: any) {
      console.error('sendMail failed:', sendErr)
      const code = sendErr?.code || sendErr?.responseCode
      let msg = 'Failed to send email'
      if (code === 'EAUTH' || String(code) === '535') {
        msg = 'Login SMTP gagal. Periksa SMTP_USER/SMTP_PASS (gunakan App Password Gmail).'
      } else if (code === 'EENVELOPE') {
        msg = 'Alamat pengirim/tujuan tidak valid.'
      } else if (code === 'ECONNECTION' || code === 'ETIMEDOUT') {
        msg = 'Koneksi ke server email gagal (timeout/connection).'
      }
      return NextResponse.json({ error: msg }, { status: 500 })
    }

    return NextResponse.json(
      { message: 'Email sent successfully' },
      { status: 200 }
    )
  } catch (error: any) {
    // Improve error visibility in logs but keep response generic
    console.error('Error sending email:', error)
    return NextResponse.json(
      { error: error?.code === 'EAUTH' ? 'Email authentication failed. Check SMTP credentials.' : 'Failed to send email' },
      { status: 500 }
    )
  }
}
