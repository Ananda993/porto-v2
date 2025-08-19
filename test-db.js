require('dotenv').config({ path: '.env.local' })
const { PrismaClient } = require('@prisma/client')

async function testDatabase() {
  const prisma = new PrismaClient()
  
  try {
    console.log('🔄 Testing database connection...')
    
    // Test connection
    await prisma.$connect()
    console.log('✅ Database connected successfully!')
    
    // Create table manually if it doesn't exist
    console.log('🔄 Creating testimonials table...')
    await prisma.$executeRaw`
      CREATE TABLE IF NOT EXISTS testimonials (
        id TEXT PRIMARY KEY,
        name TEXT NOT NULL,
        email TEXT,
        message TEXT NOT NULL,
        rating INTEGER NOT NULL DEFAULT 5,
        approved BOOLEAN NOT NULL DEFAULT 0,
        createdAt DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
        updatedAt DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
      )
    `
    console.log('✅ Table created successfully!')
    
    // Try to create a test testimonial
    console.log('🔄 Testing testimonial creation...')
    const testimonial = await prisma.testimonial.create({
      data: {
        name: 'Test User',
        message: 'This is a test testimonial',
        rating: 5,
        approved: true
      }
    })
    console.log('✅ Test testimonial created:', testimonial)
    
    // Try to fetch testimonials
    console.log('🔄 Testing testimonial fetch...')
    const testimonials = await prisma.testimonial.findMany()
    console.log('✅ Testimonials fetched:', testimonials.length, 'records')
    
    console.log('🎉 Database is working correctly!')
  } catch (error) {
    console.error('❌ Database error:', error)
  } finally {
    await prisma.$disconnect()
  }
}

testDatabase()
