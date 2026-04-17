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

---

## Store Details

**Address:** 33787 Rufiji Rivers Cres, Etwatwa, Benoni, 1519  
**Phone:** +27 61 726 2421  
**Email:** hello@novastore.co.za

---

*Developed by [Tswalano Inc.](https://tswalano.co.za)*
