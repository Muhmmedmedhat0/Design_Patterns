import { Listing } from './Listing'
import { ListingsGrid } from './ListingsGrid'
import type { ListingData } from './Listing'

interface ListingsProps {
  listings: ListingData[]
}

export function Listings({ listings }: ListingsProps) {
  return (
    <ListingsGrid>
      {listings.map((listing) => (
        <Listing key={listing.id} listing={listing} />
      ))}
    </ListingsGrid>
  )
}
