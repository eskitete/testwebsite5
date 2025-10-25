import React, { useState } from 'react'

export const ContactForm: React.FC = () => {
  const [status, setStatus] = useState<'idle'|'success'|'error'>('idle')
  const [submitting, setSubmitting] = useState(false)

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitting(true)
    try {
      // No backend; just simulate success
      await new Promise((r) => setTimeout(r, 600))
      setStatus('success')
      ;(e.target as HTMLFormElement).reset()
    } catch {
      setStatus('error')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="card p-6">
      <form onSubmit={onSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-3" aria-label="Contact form">
        <div className="grid gap-1">
          <label htmlFor="name" className="text-sm">Name</label>
          <input id="name" name="name" required className="rounded border border-black/10 px-3 py-2" />
        </div>
        <div className="grid gap-1">
          <label htmlFor="email" className="text-sm">Email</label>
          <input id="email" name="email" type="email" required className="rounded border border-black/10 px-3 py-2" />
        </div>
        <div className="grid gap-1">
          <label htmlFor="phone" className="text-sm">Phone</label>
          <input id="phone" name="phone" type="tel" className="rounded border border-black/10 px-3 py-2" />
        </div>
        <div className="grid gap-1">
          <label htmlFor="method" className="text-sm">Preferred Contact</label>
          <select id="method" name="method" className="rounded border border-black/10 px-3 py-2">
            <option>Phone</option>
            <option>Email</option>
          </select>
        </div>
        <div className="md:col-span-2 grid gap-1">
          <label htmlFor="message" className="text-sm">Message</label>
          <textarea id="message" name="message" rows={5} required className="rounded border border-black/10 px-3 py-2"></textarea>
        </div>
        <div className="md:col-span-2 flex items-center gap-3">
          <button className="btn btn-accent" type="submit" disabled={submitting} data-cta="contact-submit">
            {submitting ? 'Sending…' : 'Send Message'}
          </button>
          {status === 'success' && <span role="status" className="text-sm text-green-700">Message sent! We’ll be in touch.</span>}
          {status === 'error' && <span role="status" className="text-sm text-red-700">Something went wrong. Please try again.</span>}
        </div>
      </form>
    </div>
  )
}

