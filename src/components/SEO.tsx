import { Helmet } from 'react-helmet-async'
import { SITE } from '@/config/site'
import React from 'react'

type Props = {
  title?: string
  description?: string
  jsonLd?: object
}

export const SEO: React.FC<Props> = ({ title, description, jsonLd }) => {
  const fullTitle = title ? `${title} | ${SITE.name}` : SITE.name
  const desc = description ?? 'Trusted local experts helping you buy and sell with confidence.'

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={desc} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={desc} />
      <meta property="og:type" content="website" />
      <meta name="twitter:card" content="summary_large_image" />
      {jsonLd && (
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      )}
    </Helmet>
  )
}

export function businessJsonLd() {
  const { name, phone, address, city } = SITE
  return {
    '@context': 'https://schema.org',
    '@type': 'RealEstateAgent',
    name,
    telephone: phone,
    areaServed: city,
    address: {
      '@type': 'PostalAddress',
      streetAddress: address.street,
      addressLocality: address.city,
      addressRegion: address.region,
      postalCode: address.postalCode,
      addressCountry: address.country,
    }
  }
}

