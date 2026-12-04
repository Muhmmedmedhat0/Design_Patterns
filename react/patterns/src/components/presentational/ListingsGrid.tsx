import type { ReactNode } from 'react'

interface ListingsGridProps {
  children: ReactNode
}

export const ListingsGrid = ({ children }: ListingsGridProps) => {
  return (
    <div
      style={{
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'center',
        justifyContent: 'center',
        width: '100vw',
        maxWidth: '800px',
      }}
    >
      {children}
    </div>
  )
}
