import { sendContactFormNotification } from '@libra/email'
import { NextResponse } from 'next/server'

const ADMIN_EMAIL = 'contact@quantuminsightagency.com'

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { name, email, company, message } = body

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: 'Name, email and message are required.' },
        { status: 400 }
      )
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return NextResponse.json({ error: 'Invalid email address.' }, { status: 400 })
    }

    const fullMessage = company ? `Company: ${company}\n\n${message}` : message

    // Send to admin and to the main contact address
    await Promise.all([
      sendContactFormNotification({
        name,
        email,
        message: fullMessage,
        recipientEmail: ADMIN_EMAIL,
      }),
    ])

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('[Contact API] Error:', error)
    return NextResponse.json(
      { error: 'Failed to send message. Please try again later.' },
      { status: 500 }
    )
  }
}
