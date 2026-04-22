'use client'

import Navbar from '@/components/marketing/nav'
import { Button } from '@/components/ui/button'
import { Input } from '@libra/ui/components/input'
import { Label } from '@libra/ui/components/label'
import { Textarea } from '@libra/ui/components/textarea'
import { Section } from '@libra/ui/components/section'
import { CheckCircle2, Loader2, AlertCircle } from 'lucide-react'
import { useState } from 'react'

type Status = 'idle' | 'loading' | 'success' | 'error'

export default function ContactPage() {
  const [status, setStatus] = useState<Status>('idle')
  const [errorMsg, setErrorMsg] = useState('')

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setStatus('loading')
    setErrorMsg('')

    const form = e.currentTarget
    const data = {
      name: (form.elements.namedItem('name') as HTMLInputElement).value.trim(),
      email: (form.elements.namedItem('email') as HTMLInputElement).value.trim(),
      company: (form.elements.namedItem('company') as HTMLInputElement).value.trim(),
      message: (form.elements.namedItem('message') as HTMLTextAreaElement).value.trim(),
    }

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })

      const json = await res.json()

      if (!res.ok) {
        setErrorMsg(json.error || 'An error occurred.')
        setStatus('error')
        return
      }

      setStatus('success')
      form.reset()
    } catch {
      setErrorMsg('Network error. Please check your connection and try again.')
      setStatus('error')
    }
  }

  return (
    <main className='min-h-screen w-full overflow-hidden bg-[var(--background-landing)] text-[var(--foreground-landing)]'>
      <Navbar />
      <Section className='py-16'>
        <div className='mx-auto flex max-w-5xl flex-col gap-8 px-4 md:px-6'>
          <div className='flex flex-col gap-4 text-center'>
            <h1 className='text-4xl font-bold leading-tight sm:text-5xl'>Contact Us</h1>
            <p className='text-muted-foreground mx-auto max-w-[700px] text-lg'>
              Have a question or need a custom solution? We'd love to hear from you.
            </p>
          </div>

          <div className='grid grid-cols-1 gap-12 md:grid-cols-5 lg:gap-16'>
            {/* Form */}
            <div className='md:col-span-3'>
              {status === 'success' ? (
                <div className='glass-1 flex flex-col items-center gap-6 rounded-2xl p-12 shadow-lg text-center'>
                  <CheckCircle2 className='h-14 w-14 text-green-500' />
                  <div>
                    <h2 className='text-2xl font-semibold mb-2'>Message sent!</h2>
                    <p className='text-muted-foreground'>
                      We've received your message and will get back to you shortly at{' '}
                      <span className='text-primary font-medium'>contact@quantuminsightagency.com</span>.
                    </p>
                  </div>
                  <Button variant='outline' onClick={() => setStatus('idle')}>
                    Send another message
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className='glass-1 grid gap-6 rounded-2xl p-8 shadow-lg'>
                  <div className='grid grid-cols-1 gap-6 sm:grid-cols-2'>
                    <div className='grid gap-2'>
                      <Label htmlFor='name'>Full Name *</Label>
                      <Input id='name' name='name' placeholder='John Doe' required />
                    </div>
                    <div className='grid gap-2'>
                      <Label htmlFor='company'>Company</Label>
                      <Input id='company' name='company' placeholder='Acme Inc.' />
                    </div>
                  </div>

                  <div className='grid gap-2'>
                    <Label htmlFor='email'>Email *</Label>
                    <Input id='email' name='email' type='email' placeholder='you@example.com' required />
                  </div>

                  <div className='grid gap-2'>
                    <Label htmlFor='message'>Message *</Label>
                    <Textarea
                      id='message'
                      name='message'
                      placeholder='Tell us about your project or question...'
                      className='min-h-[140px]'
                      required
                    />
                  </div>

                  {status === 'error' && (
                    <div className='flex items-center gap-2 rounded-lg bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-700 p-3'>
                      <AlertCircle className='h-4 w-4 text-red-500 flex-shrink-0' />
                      <p className='text-sm text-red-600 dark:text-red-400'>{errorMsg}</p>
                    </div>
                  )}

                  <Button type='submit' variant='glow' className='w-full' disabled={status === 'loading'}>
                    {status === 'loading' ? (
                      <>
                        <Loader2 className='mr-2 h-4 w-4 animate-spin' />
                        Sending...
                      </>
                    ) : (
                      'Send Message'
                    )}
                  </Button>

                  <p className='text-muted-foreground text-center text-sm'>
                    By submitting, you agree to our{' '}
                    <a href='/privacy' className='text-primary hover:underline'>Privacy Policy</a>.
                  </p>
                </form>
              )}
            </div>

            {/* Info sidebar */}
            <div className='flex flex-col gap-8 md:col-span-2'>
              <div className='glass-1 flex flex-col gap-4 rounded-2xl p-8 shadow-lg'>
                <h3 className='text-xl font-semibold'>Enterprise Solutions</h3>
                <ul className='flex flex-col gap-3'>
                  {[
                    'Dedicated customer support',
                    'Custom deployment solutions',
                    'Single Sign-On (SSO)',
                    'Advanced data protection',
                    'Custom training & onboarding',
                  ].map((item) => (
                    <li key={item} className='flex items-start gap-2'>
                      <span className='text-primary mt-0.5'>•</span>
                      <span className='text-sm'>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className='glass-1 flex flex-col gap-4 rounded-2xl p-8 shadow-lg'>
                <h3 className='text-xl font-semibold'>Other Ways to Reach Us</h3>
                <div className='flex flex-col gap-4 text-sm'>
                  <div>
                    <p className='font-medium'>General Support</p>
                    <a
                      href='mailto:contact@quantuminsightagency.com'
                      className='text-primary hover:underline'
                    >
                      contact@quantuminsightagency.com
                    </a>
                  </div>
                  <div>
                    <p className='font-medium'>Business Inquiries</p>
                    <a
                      href='mailto:contact@quantuminsightagency.com'
                      className='text-primary hover:underline'
                    >
                      contact@quantuminsightagency.com
                    </a>
                  </div>
                  <div>
                    <p className='font-medium'>Response Time</p>
                    <p className='text-muted-foreground'>Within 24–48 hours</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Section>
    </main>
  )
}
