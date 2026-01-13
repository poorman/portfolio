'use client'

import { useState } from 'react'

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  })
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle')
  const [emailStatus, setEmailStatus] = useState<{ sent: boolean; error?: string } | null>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('sending')

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })

      // Check if response is JSON
      const contentType = response.headers.get('content-type')
      if (!contentType || !contentType.includes('application/json')) {
        const text = await response.text()
        console.error('Non-JSON response:', text)
        throw new Error('Server returned an invalid response. Please try again later.')
      }

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Failed to send message')
      }

      setStatus('success')
      setEmailStatus({
        sent: data.emailSent || false,
        error: data.emailError
      })
      setFormData({ name: '', email: '', subject: '', message: '' })
    } catch (error) {
      console.error('Error submitting form:', error)
      setStatus('error')
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }))
  }

  return (
    <div className="container-custom py-20">
      <div className="max-w-2xl mx-auto">
        <h1 className="section-title text-center mb-4">Get In Touch</h1>
        <p className="text-xl text-gray-400 text-center mb-12">
          Have a project in mind or just want to connect? I'd love to hear from you.
        </p>

        <div className="card">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="name" className="block text-sm font-medium mb-2">
                Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 bg-dark-lighter border border-gray-700 rounded-lg focus:outline-none focus:border-primary transition-colors"
                placeholder="Your name"
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-medium mb-2">
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 bg-dark-lighter border border-gray-700 rounded-lg focus:outline-none focus:border-primary transition-colors"
                placeholder="your.email@example.com"
              />
            </div>

            <div>
              <label htmlFor="subject" className="block text-sm font-medium mb-2">
                Subject
              </label>
              <input
                type="text"
                id="subject"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 bg-dark-lighter border border-gray-700 rounded-lg focus:outline-none focus:border-primary transition-colors"
                placeholder="What's this about?"
              />
            </div>

            <div>
              <label htmlFor="message" className="block text-sm font-medium mb-2">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows={6}
                className="w-full px-4 py-3 bg-dark-lighter border border-gray-700 rounded-lg focus:outline-none focus:border-primary transition-colors resize-none"
                placeholder="Tell me more about your project or inquiry..."
              />
            </div>

            {status === 'success' && (
              <>
                <div className="p-4 bg-green-500/10 border border-green-500 rounded-lg text-green-500">
                  {emailStatus?.sent 
                    ? "Thank you for your message! I'll get back to you soon."
                    : "Message received! However, email notification is not configured."}
                </div>
                {emailStatus && !emailStatus.sent && emailStatus.error && (
                  <div className="p-4 bg-yellow-500/10 border border-yellow-500 rounded-lg text-yellow-500 text-sm">
                    <p className="font-medium mb-1">Email notification not sent:</p>
                    <p className="text-xs opacity-90">{emailStatus.error}</p>
                    <p className="text-xs mt-2 opacity-75">
                      To enable email notifications, configure RESEND_API_KEY in your environment variables.
                    </p>
                  </div>
                )}
              </>
            )}

            {status === 'error' && (
              <div className="p-4 bg-red-500/10 border border-red-500 rounded-lg text-red-500">
                Something went wrong. Please try again or email me directly.
              </div>
            )}

            <button
              type="submit"
              disabled={status === 'sending'}
              className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {status === 'sending' ? 'Sending...' : 'Send Message'}
            </button>
          </form>
        </div>

        <div className="mt-12 text-center space-y-4">
          <p className="text-gray-400">Or reach me directly:</p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a
              href="mailto:contact@pbieda.com"
              className="text-primary hover:underline"
            >
              pete.bieda@gmail.com
            </a>
            <span className="hidden sm:inline text-gray-600">•</span>
            <a
              href="https://www.linkedin.com/in/peetebee/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline"
            >
              LinkedIn
            </a>
            <span className="hidden sm:inline text-gray-600">•</span>
            <a
              href="https://github.com/poorman"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline"
            >
              GitHub
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}

