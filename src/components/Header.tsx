import { Link, NavLink } from 'react-router-dom'
import { SITE } from '@/config/site'

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  `px-3 py-2 text-sm font-medium ${isActive ? 'text-accent' : 'text-primary/80 hover:text-primary'}`

export function Header() {
  return (
    <header className="sticky top-0 z-40 bg-white/85 backdrop-blur supports-[backdrop-filter]:bg-white/70 border-b border-black/5">
      <div className="container flex items-center justify-between h-16">
        <Link to="/" className="flex items-center gap-2" aria-label={SITE.name}>
          <Logo className="h-7 w-7" />
          <span className="font-heading text-lg sm:text-xl tracking-tight text-primary">{SITE.name}</span>
        </Link>
        <nav className="hidden md:flex items-center gap-1" aria-label="Primary">
          <NavLink to="/" className={navLinkClass} end>Home</NavLink>
          <NavLink to="/listings" className={navLinkClass}>Listings</NavLink>
          <NavLink to="/about" className={navLinkClass}>About</NavLink>
          <NavLink to="/contact" className={navLinkClass}>Contact</NavLink>
        </nav>
        <div className="hidden md:flex items-center gap-3">
          <a href={`tel:${SITE.phone}`} className="btn btn-outline text-sm" data-cta="call-now">Call now</a>
        </div>
      </div>
    </header>
  )
}

export function Logo({ className = '' }: { className?: string }) {
  // Simple maple leaf + stone motif
  return (
    <svg className={className} viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Logo">
      <g fill="none" fillRule="evenodd">
        <path d="M24 10l8 10 8-10-3 12 9-2-8 8 8 8-9-2 3 12-8-10-8 10 3-12-9 2 8-8-8-8 9 2z" fill="#B8860B"/>
        <rect x="12" y="44" width="40" height="8" rx="2" fill="#2E2E2E"/>
      </g>
    </svg>
  )
}

