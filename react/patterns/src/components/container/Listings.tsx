import React from 'react'
import { Listings } from '../presentational/Listings'
import type { ListingData } from '../presentational/Listing'

interface ListingsResponse {
  listings: ListingData[]
}

export default function ListingsContainerComponent() {
  const [data, setData] = React.useState<ListingsResponse | null>(null)

  React.useEffect(() => {
    fetch('https://house-lydiahallie.vercel.app/api/listings')
      .then((res) => res.json() as Promise<ListingsResponse>)
      .then(setData)
  }, [])

  if (!data) return null

  return <Listings listings={data.listings} />
}
