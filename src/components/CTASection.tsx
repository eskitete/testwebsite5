import React from 'react'
import { Link } from 'react-router-dom'

export const CTASection: React.FC = () => (
  <section className="relative mt-16">
    <div className="container">
      <div className="overflow-hidden rounded-xl bg-primary text-white px-6 py-10 md:px-10 md:py-14">
        <div className="grid md:grid-cols-3 gap-6 items-center">
          <div className="md:col-span-2">
            <h2 className="font-heading text-2xl md:text-3xl">Ready to make a move?</h2>
            <p className="mt-2 text-white/80">Contact us today and let’s get started.</p>
          </div>
          <div className="flex md:justify-end items-center">
            <Link to="/contact" className="btn btn-accent" data-cta="cta-contact">Contact Us</Link>
          </div>
        </div>
      </div>
    </div>
  </section>
)

