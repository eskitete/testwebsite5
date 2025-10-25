export type ListingType = 'House' | 'Condo' | 'Townhome' | 'Land'

export interface Listing {
  id: string
  title: string
  price: number
  beds: number
  baths: number
  area: number // in sqft
  type: ListingType
  address: string
  city: string
  zip: string
  lat: number
  lng: number
  description: string
  images: string[]
  featured?: boolean
}

