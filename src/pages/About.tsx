import React from 'react'
import { SEO, businessJsonLd } from '@/components/SEO'

export default function AboutPage() {
  return (
    <main className="container my-8">
      <SEO title="About" description="Our story, credentials, and commitment to local service." jsonLd={businessJsonLd()} />
      <div className="grid md:grid-cols-2 gap-10 items-start">
        <img className="rounded-lg shadow-sm ring-1 ring-black/5" src="https://images.unsplash.com/photo-1544006659-f0b21884ce1d?q=80&w=1200&auto=format&fit=crop" alt="Agent portrait" loading="lazy" />
        <div>
          <h1 className="text-3xl font-heading">About Maple &amp; Stone Realty</h1>
          <p className="mt-4 text-primary/80">We’re a small, client-first brokerage with a simple mission: earn trust, deliver results, and make the process stress-free. Our team brings seasoned negotiation, data-driven pricing, and deep neighborhood knowledge.</p>
          <ul className="mt-4 grid grid-cols-2 gap-3 text-sm">
            <li className="card p-3">Licensed Broker</li>
            <li className="card p-3">Top 1% Local Sales</li>
            <li className="card p-3">Certified Negotiation Expert</li>
            <li className="card p-3">Relocation Specialist</li>
          </ul>
          <h2 className="mt-8 font-heading text-xl">Areas Served</h2>
          <p className="text-primary/80">Your City, Nearby Towns, and surrounding communities.</p>
        </div>
      </div>
    </main>
  )
}
