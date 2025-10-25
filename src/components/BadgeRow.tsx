import React from 'react'

export const BadgeRow: React.FC = () => (
  <div className="container -mt-10 relative z-10">
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
      <Badge>Licensed &amp; Insured</Badge>
      <Badge>Serving Since 2012</Badge>
      <Badge>Local Experts</Badge>
    </div>
  </div>
)

const Badge: React.FC<React.PropsWithChildren> = ({ children }) => (
  <div className="rounded-md bg-white shadow-sm ring-1 ring-black/5 px-4 py-3 text-center text-sm font-medium text-primary">
    {children}
  </div>
)

