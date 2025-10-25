import React from 'react'
import { ContactForm } from '@/components/ContactForm'
import { SEO, businessJsonLd } from '@/components/SEO'
import { SITE } from '@/config/site'

export default function ContactPage() {
  return (
    <main className="container my-8">
      <SEO title="Contact" description="Get in touch to buy or sell with confidence." jsonLd={businessJsonLd()} />
      <h1 className="text-3xl font-heading">Contact Us</h1>
      <p className="mt-2 text-primary/80">We’d love to hear about your plans.</p>
      <div className="mt-6 grid lg:grid-cols-3 gap-8 items-start">
        <div className="lg:col-span-2"><ContactForm /></div>
        <aside className="card p-4">
          <h2 className="font-heading text-lg">Office</h2>
          <address className="not-italic text-primary/80 mt-2">
            {SITE.address.street}<br />
            {SITE.address.city}, {SITE.address.region} {SITE.address.postalCode}
          </address>
          <p className="mt-3 text-sm"><a href={`tel:${SITE.phone}`} className="hover:text-accent">{SITE.phone}</a></p>
          <p className="text-sm"><a href={`mailto:${SITE.email}`} className="hover:text-accent">{SITE.email}</a></p>
          <div className="mt-4 overflow-hidden rounded">
            <iframe
              title="Map"
              width="100%"
              height="220"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              src={`https://www.google.com/maps?q=${encodeURIComponent(SITE.address.street + ' ' + SITE.address.city)}&hl=en&z=14&output=embed`}
            />
          </div>
          <p className="mt-3 text-sm text-primary/70">Hours: Mon–Fri 9am–6pm</p>
        </aside>
      </div>
    </main>
  )
}
