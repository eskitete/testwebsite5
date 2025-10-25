import React, { useState } from 'react'

type Props = {
  images: string[]
}

export const Gallery: React.FC<Props> = ({ images }) => {
  const [index, setIndex] = useState(0)
  const prev = () => setIndex((i) => (i - 1 + images.length) % images.length)
  const next = () => setIndex((i) => (i + 1) % images.length)

  return (
    <div className="relative">
      <div className="aspect-[16/9] overflow-hidden rounded-lg">
        <img src={images[index]} alt={`Photo ${index + 1}`} className="h-full w-full object-cover" />
      </div>
      {images.length > 1 && (
        <>
          <button aria-label="Previous image" className="absolute left-2 top-1/2 -translate-y-1/2 btn" onClick={prev}>‹</button>
          <button aria-label="Next image" className="absolute right-2 top-1/2 -translate-y-1/2 btn" onClick={next}>›</button>
        </>
      )}
      {images.length > 1 && (
        <div className="mt-2 flex gap-2 overflow-auto">
          {images.map((src, i) => (
            <button key={src} aria-label={`Go to image ${i + 1}`} onClick={() => setIndex(i)} className={`h-16 w-24 flex-none overflow-hidden rounded ring-2 ${i === index ? 'ring-accent' : 'ring-transparent'}`}>
              <img src={src} alt="Thumbnail" className="h-full w-full object-cover" loading="lazy" />
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

