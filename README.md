# NOVA Store

A custom Shopify storefront built with **React**, **Vite**, and **@shopify/hydrogen-react**. Fully functional out of the box using mock product data — connect your own Shopify store whenever you're ready.

Developed by **Tswalano Inc.**

---

## Tech Stack

| Tool | Purpose |
|---|---|
| React 18 | UI framework |
| Vite 6 | Build tool / dev server |
| React Router v6 | Client-side routing |
| @shopify/hydrogen-react | Shopify Storefront primitives |
| localStorage | Cart persistence |

---

## Pages

| Route | Description |
|---|---|
| `/` | Home — hero, featured products, collections, newsletter |
| `/products` | All products with search, filter, and sort |
| `/products/:handle` | Product detail — gallery, variant selector, add to cart |
| `/collections` | Collections overview |
| `/collections/:handle` | Products filtered by collection |
| `/cart` | Cart with quantity controls and order summary |
| `/about` | Brand story and values |
| `/contact` | Contact form with store details |

---

## Getting Started

### Prerequisites

- Node.js 18+
- npm 9+

### Install & Run

```bash
# Clone or navigate to the project
cd shopify-store

# Install dependencies
npm install

# Start the development server
npm run dev
```

The app runs on [http://localhost:5173](http://localhost:5173) using mock product data by default — no Shopify account required to explore the UI.

---

## Connecting to Shopify

Follow these steps to replace the mock data with your live Shopify store.

### Step 1 — Create a Shopify Custom App

1. Log in to your **Shopify Admin** at `https://your-store.myshopify.com/admin`
2. Go to **Settings → Apps and sales channels**
3. Click **Develop apps** (top right), then **Create an app**
4. Give the app a name (e.g. `NOVA Storefront`) and click **Create app**

### Step 2 — Enable Storefront API Access

1. Inside your new app, go to the **Configuration** tab
2. Under **Storefront API integration**, click **Configure**
3. Enable the following scopes:
   - `unauthenticated_read_product_listings`
   - `unauthenticated_read_product_inventory`
   - `unauthenticated_read_collection_listings`
   - `unauthenticated_write_checkouts`
   - `unauthenticated_read_checkouts`
4. Click **Save**

### Step 3 — Get Your API Token

1. Go to the **API credentials** tab
2. Under **Storefront API access token**, click **Install app** if prompted, then **Copy** the token

### Step 4 — Configure Environment Variables

```bash
# In the project root, copy the example file
cp .env.example .env
```

Open `.env` and fill in your values:

```env
VITE_SHOPIFY_STORE_DOMAIN=your-store.myshopify.com
VITE_SHOPIFY_STOREFRONT_TOKEN=your_storefront_access_token
VITE_SHOPIFY_API_VERSION=2024-10
VITE_STORE_NAME=Your Store Name
```

> **Never commit `.env` to version control.** It is already listed in `.gitignore`.

### Step 5 — Wire Up the Storefront API

Replace the mock data calls in each page with live GraphQL queries using the Storefront API client. Create `src/lib/shopify.js`:

```js
const SHOPIFY_DOMAIN = import.meta.env.VITE_SHOPIFY_STORE_DOMAIN
const STOREFRONT_TOKEN = import.meta.env.VITE_SHOPIFY_STOREFRONT_TOKEN
const API_VERSION = import.meta.env.VITE_SHOPIFY_API_VERSION

export async function storefront(query, variables = {}) {
  const res = await fetch(
    `https://${SHOPIFY_DOMAIN}/api/${API_VERSION}/graphql.json`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Shopify-Storefront-Access-Token': STOREFRONT_TOKEN,
      },
      body: JSON.stringify({ query, variables }),
    }
  )
  const { data, errors } = await res.json()
  if (errors) throw new Error(errors[0].message)
  return data
}
```

**Example — fetch all products:**

```js
import { storefront } from './shopify'

const PRODUCTS_QUERY = `
  query Products($first: Int!) {
    products(first: $first) {
      edges {
        node {
          id
          handle
          title
          description
          priceRange {
            minVariantPrice { amount currencyCode }
          }
          images(first: 3) {
            edges { node { url altText } }
          }
          variants(first: 10) {
            edges {
              node {
                id
                title
                price { amount currencyCode }
                compareAtPrice { amount currencyCode }
                availableForSale
              }
            }
          }
        }
      }
    }
  }
`

export async function getProducts() {
  const data = await storefront(PRODUCTS_QUERY, { first: 24 })
  return data.products.edges.map(({ node }) => node)
}
```

**Example — create a checkout (replaces the alert in Cart.jsx):**

```js
const CREATE_CHECKOUT = `
  mutation CheckoutCreate($input: CheckoutCreateInput!) {
    checkoutCreate(input: $input) {
      checkout { id webUrl }
      checkoutUserErrors { message field }
    }
  }
`

export async function createCheckout(lineItems) {
  const data = await storefront(CREATE_CHECKOUT, {
    input: { lineItems },
  })
  return data.checkoutCreate.checkout
}
```

Then in `Cart.jsx`, replace the `alert()` with:

```js
import { createCheckout } from '../lib/shopify'

async function handleCheckout() {
  const lineItems = items.map(item => ({
    variantId: item.variantId,
    quantity: item.quantity,
  }))
  const checkout = await createCheckout(lineItems)
  window.location.href = checkout.webUrl
}
```

### Step 6 — Wrap with ShopifyProvider (optional)

If you use hydrogen-react components like `<Money>` or `<CartProvider>`, wrap your app in `src/main.jsx`:

```jsx
import { ShopifyProvider } from '@shopify/hydrogen-react'

<ShopifyProvider
  storeDomain={import.meta.env.VITE_SHOPIFY_STORE_DOMAIN}
  storefrontToken={import.meta.env.VITE_SHOPIFY_STOREFRONT_TOKEN}
  storefrontApiVersion={import.meta.env.VITE_SHOPIFY_API_VERSION}
  countryIsoCode="ZA"
  languageIsoCode="EN"
>
  <App />
</ShopifyProvider>
```

---

## Switching from Mock Data to Real Shopify Data

The app ships with static demo products in `src/lib/mockData.js`. Swapping to live data is a file-by-file replacement — nothing else in the app needs to change.

### 1. Create the Shopify client

Create `src/lib/shopify.js` as shown in Step 5 above. This single file handles all API communication.

### 2. Replace data calls page by page

Each page currently imports from `mockData.js`. Replace those imports with async calls to `shopify.js`.

---

#### `src/pages/Products.jsx` and `src/pages/Collections.jsx`

**Before (mock):**
```js
import { products, getCollectionByHandle, collections } from '../lib/mockData'
```

**After (live):**
```js
import { useState, useEffect } from 'react'
import { storefront } from '../lib/shopify'

const PRODUCTS_QUERY = `
  query Products($first: Int!, $query: String) {
    products(first: $first, query: $query) {
      edges {
        node {
          id handle title
          images(first: 3) { edges { node { url } } }
          priceRange { minVariantPrice { amount } }
          compareAtPriceRange { minVariantCompareAtPrice { amount } }
          variants(first: 10) {
            edges { node { id title availableForSale price { amount } compareAtPrice { amount } } }
          }
        }
      }
    }
  }
`

// Inside the component:
const [products, setProducts] = useState([])
useEffect(() => {
  storefront(PRODUCTS_QUERY, { first: 24 }).then(data => {
    setProducts(data.products.edges.map(e => e.node))
  })
}, [])
```

---

#### `src/pages/ProductDetail.jsx`

**Before (mock):**
```js
import { getProductByHandle } from '../lib/mockData'
const product = getProductByHandle(handle)
```

**After (live):**
```js
import { storefront } from '../lib/shopify'

const PRODUCT_QUERY = `
  query Product($handle: String!) {
    productByHandle(handle: $handle) {
      id handle title description
      images(first: 5) { edges { node { url } } }
      variants(first: 10) {
        edges {
          node {
            id title availableForSale
            price { amount }
            compareAtPrice { amount }
          }
        }
      }
      tags
      collections(first: 1) { edges { node { handle title } } }
    }
  }
`

// Inside the component (replace the synchronous lookup):
const [product, setProduct] = useState(null)
useEffect(() => {
  storefront(PRODUCT_QUERY, { handle }).then(data => {
    setProduct(data.productByHandle)
  })
}, [handle])
```

---

#### `src/pages/Home.jsx` — Featured products

**Before (mock):**
```js
import { getFeaturedProducts, collections } from '../lib/mockData'
const featured = getFeaturedProducts()
```

**After (live):**
```js
// Shopify uses tags or metafields to mark featured products.
// Query with a tag filter:
storefront(PRODUCTS_QUERY, { first: 4, query: 'tag:featured' })
  .then(data => setFeatured(data.products.edges.map(e => e.node)))

// For collections on the home page:
const COLLECTIONS_QUERY = `
  query Collections($first: Int!) {
    collections(first: $first) {
      edges {
        node {
          id handle title description
          image { url }
          products(first: 1) { edges { node { id } } }
        }
      }
    }
  }
`
storefront(COLLECTIONS_QUERY, { first: 3 })
  .then(data => setCollections(data.collections.edges.map(e => e.node)))
```

---

#### `src/pages/Cart.jsx` — Enable real checkout

**Before (mock):**
```js
onClick={() => alert('Connect your Shopify store to enable checkout.')}
```

**After (live):**
```js
import { createCheckout } from '../lib/shopify'

async function handleCheckout() {
  const lineItems = items.map(item => ({
    variantId: btoa(`gid://shopify/ProductVariant/${item.variantId}`),
    quantity: item.quantity,
  }))
  const checkout = await createCheckout(lineItems)
  window.location.href = checkout.webUrl
}
```

> **Note on variant IDs:** The Storefront API returns global IDs like `gid://shopify/ProductVariant/123`. When building `lineItems` for checkout, use the full GID — no need to encode manually if you store the raw value from the API response.

---

### 3. Remove mockData.js (once all pages are migrated)

Once every page is fetching live data, `src/lib/mockData.js` can be deleted — with one exception:

```js
// Keep this helper in src/lib/shopify.js or a shared utils file:
export function formatPrice(amount) {
  return new Intl.NumberFormat('en-ZA', {
    style: 'currency',
    currency: 'ZAR',
  }).format(parseFloat(amount))
}
```

---

### 4. Handle loading and error states

Once data is async, add loading and error states to each page:

```jsx
const [products, setProducts] = useState([])
const [loading, setLoading] = useState(true)
const [error, setError] = useState(null)

useEffect(() => {
  storefront(PRODUCTS_QUERY, { first: 24 })
    .then(data => setProducts(data.products.edges.map(e => e.node)))
    .catch(err => setError(err.message))
    .finally(() => setLoading(false))
}, [])

if (loading) return <div className="loading">Loading products…</div>
if (error)   return <div className="empty-state">Error: {error}</div>
```

---

### Migration Checklist

| File | Mock import to replace | Live query needed |
|---|---|---|
| `pages/Home.jsx` | `getFeaturedProducts`, `collections` | Products (tag filter) + Collections |
| `pages/Products.jsx` | `products`, `collections` | Products + Collections |
| `pages/ProductDetail.jsx` | `getProductByHandle` | Product by handle |
| `pages/Collections.jsx` | `collections` | Collections |
| `pages/Cart.jsx` | `alert()` checkout stub | `createCheckout` mutation |
| `components/ProductCard.jsx` | `formatPrice` | Move helper to `shopify.js` |

---

## Project Structure

```
shopify-store/
├── public/
├── src/
│   ├── components/
│   │   ├── CartDrawer.jsx     # Slide-in cart panel
│   │   ├── Footer.jsx
│   │   ├── Header.jsx         # Nav + mobile menu + cart icon
│   │   └── ProductCard.jsx    # Reusable product card with quick-add
│   ├── context/
│   │   └── CartContext.jsx    # Cart state (localStorage-backed)
│   ├── lib/
│   │   └── mockData.js        # Demo products + formatPrice helper
│   ├── pages/
│   │   ├── About.jsx
│   │   ├── Cart.jsx
│   │   ├── Collections.jsx
│   │   ├── Contact.jsx
│   │   ├── Home.jsx
│   │   ├── ProductDetail.jsx
│   │   └── Products.jsx
│   ├── App.jsx                # Route definitions
│   ├── index.css              # Global styles + CSS variables
│   └── main.jsx               # React entry point
├── .env.example               # Environment variable template
├── index.html
├── package.json
└── vite.config.js
```

---

## Available Scripts

```bash
npm run dev      # Start development server (localhost:5173)
npm run build    # Production build → dist/
npm run preview  # Preview production build locally
```
