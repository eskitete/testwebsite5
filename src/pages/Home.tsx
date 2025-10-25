import React from 'react'
import { HeroBanner } from '@/components/HeroBanner'
import { BadgeRow } from '@/components/BadgeRow'
import { ListingCard } from '@/components/ListingCard'
import { TestimonialCard } from '@/components/TestimonialCard'
import { CTASection } from '@/components/CTASection'
import { LISTINGS } from '@/data/listings'
import { SEO, businessJsonLd } from '@/components/SEO'
import { Link } from 'react-router-dom'

export default function HomePage() {
  const featured = LISTINGS.filter(l => l.featured).slice(0, 3)
  return (
    <main>
      <SEO title="Home" description="Find your home with confidence. Expert guidance for buyers and sellers." jsonLd={businessJsonLd()} />
      <HeroBanner showSearch />
      <BadgeRow />

      <section className="container mt-14">
        <div className="flex items-end justify-between">
          <h2 className="text-2xl font-heading">Featured Listings</h2>
          <Link to="/listings" className="text-sm hover:text-accent">View all</Link>
        </div>
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map(l => <ListingCard key={l.id} listing={l} />)}
        </div>
      </section>

      <section className="container mt-16 grid md:grid-cols-2 gap-10 items-center">
        <div className="order-2 md:order-1">
          <h2 className="text-2xl font-heading">About Maple &amp; Stone</h2>
          <p className="mt-3 text-primary/80">We’re a boutique realty team focused on attentive service, strong negotiation, and local market expertise. From first-time buyers to seasoned sellers, we make every step clear and confident.</p>
          <Link to="/about" className="btn btn-outline mt-5" data-cta="about-learn-more">Learn More</Link>
        </div>
        <div className="order-1 md:order-2">
          <img className="rounded-lg shadow-sm ring-1 ring-black/5" src="https://images.unsplash.com/photo-1536104968055-4d61aa56f46a?q=80&w=1400&auto=format&fit=crop" alt="Agent portrait" loading="lazy" />
        </div>
      </section>

      <section className="container mt-16">
        <h2 className="text-2xl font-heading">What Clients Say</h2>
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          <TestimonialCard quote="Professional, patient, and results-driven. We sold above asking!" author="A. Morgan" location="Seller" />
          <TestimonialCard quote="Guided us every step. We felt confident and cared for." author="J. Patel" location="Buyer" />
          <TestimonialCard quote="Local knowledge made all the difference." author="R. Kim" location="Buyer" />
        </div>
      </section>

      <CTASection />
    </main>
  )
}

