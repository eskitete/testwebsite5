import React from 'react'
import { Link } from 'react-router-dom'
import { SEO } from '@/components/SEO'

export default function NotFoundPage() {
  return (
    <main className="container my-16 text-center">
      <SEO title="Page Not Found" />
      <h1 className="text-4xl font-heading">404</h1>
      <p className="mt-2 text-primary/80">The page you’re looking for isn’t available.</p>
      <Link to="/" className="btn btn-accent mt-6">Return home</Link>
    </main>
  )
}

