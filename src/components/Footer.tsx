import { Link } from 'react-router-dom'
import { SITE } from '@/config/site'

export function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="mt-16 border-t border-black/5 bg-neutrallight/50">
      <div className="container py-10 grid md:grid-cols-3 gap-8">
        <div>
          <h3 className="font-heading text-lg">{SITE.name}</h3>
          <p className="text-sm text-primary/70 mt-2">{SITE.tagline}</p>
          <address className="not-italic text-sm text-primary/70 mt-4">
            {SITE.address.street}, {SITE.address.city}, {SITE.address.region} {SITE.address.postalCode}
          </address>
          <p className="text-sm mt-1"><a href={`tel:${SITE.phone}`} className="hover:text-accent">{SITE.phone}</a></p>
        </div>
        <div>
          <h4 className="font-heading text-md mb-2">Quick Links</h4>
          <ul className="space-y-1 text-sm">
            <li><Link className="hover:text-accent" to="/">Home</Link></li>
            <li><Link className="hover:text-accent" to="/listings">Listings</Link></li>
            <li><Link className="hover:text-accent" to="/about">About</Link></li>
            <li><Link className="hover:text-accent" to="/contact">Contact</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-heading text-md mb-2">Connect</h4>
          <div className="flex gap-3">
            <a aria-label="Instagram" href="#" className="hover:text-accent">IG</a>
            <a aria-label="Facebook" href="#" className="hover:text-accent">FB</a>
            <a aria-label="LinkedIn" href="#" className="hover:text-accent">LI</a>
          </div>
        </div>
      </div>
      <div className="border-t border-black/5 py-4 text-center text-xs text-primary/60">
        © {year} {SITE.name}. All rights reserved.
      </div>
    </footer>
  )
}

