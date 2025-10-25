import React from 'react'

type Props = {
  quote: string
  author: string
  location?: string
}

export const TestimonialCard: React.FC<Props> = ({ quote, author, location }) => (
  <blockquote className="card p-5">
    <p className="text-primary/90">“{quote}”</p>
    <footer className="mt-3 text-sm text-primary/70">— {author}{location ? `, ${location}` : ''}</footer>
  </blockquote>
)

