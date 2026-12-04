# React Patterns

This project demonstrates common patterns for structuring React applications.

## Getting Started

Install dependencies and start the development server:

```bash
npm install
npm run dev
```

Run the available checks and production build with:

```bash
npm run lint
npm run check
npm run build
```

## Container/Presentational Pattern

The Container/Presentational pattern separates **how a component gets data**
from **how that data is displayed**:

- A **container** handles data loading, state, and other application logic.
- **Presentational components** receive data through props and render the UI.

This separation can make display components easier to reuse and test, because
they do not need to know where their data comes from. It is a convention, not a
React requirement; for small components, introducing a separate container may
add unnecessary indirection.

### Example in this project

The listings example follows this data flow:

```text
ListingsContainerComponent
  └─ loads listing data and stores it in state
      └─ Listings
          ├─ maps the data into individual Listing components
          └─ wraps them in ListingsGrid
```

- [`src/components/container/Listings.tsx`](src/components/container/Listings.tsx)
  fetches the listings and passes them to the presentational component.
- [`src/components/presentational/Listings.tsx`](src/components/presentational/Listings.tsx)
  receives the listings as props and renders one card per listing.
- [`src/components/presentational/Listing.tsx`](src/components/presentational/Listing.tsx)
  displays an individual listing.
- [`src/components/presentational/ListingsGrid.tsx`](src/components/presentational/ListingsGrid.tsx)
  provides the layout for its children.

The container owns the data-fetching concern; the presentational components
focus on rendering the supplied data. This keeps the UI separate from the
current data source and makes it easier to replace or reuse either side.
