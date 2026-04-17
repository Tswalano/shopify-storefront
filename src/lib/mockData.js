export const collections = [
  {
    id: 'col-apparel',
    handle: 'apparel',
    title: 'Apparel',
    description: 'Premium clothing for every occasion',
    image: 'https://picsum.photos/seed/apparel-hero/800/600',
    count: 6,
  },
  {
    id: 'col-accessories',
    handle: 'accessories',
    title: 'Accessories',
    description: 'Complete your look with our accessories',
    image: 'https://picsum.photos/seed/access-hero/800/600',
    count: 4,
  },
  {
    id: 'col-electronics',
    handle: 'electronics',
    title: 'Electronics',
    description: 'Tech essentials for modern life',
    image: 'https://picsum.photos/seed/tech-hero/800/600',
    count: 4,
  },
]

export const products = [
  {
    id: '1',
    handle: 'classic-cotton-tee',
    title: 'Classic Cotton Tee',
    collection: 'apparel',
    featured: true,
    description:
      'Our signature cotton t-shirt is crafted from 100% organic cotton for all-day comfort. The relaxed fit, reinforced seams, and pre-shrunk fabric make it a wardrobe staple you\'ll reach for again and again.',
    images: [
      'https://picsum.photos/seed/tee-a/600/600',
      'https://picsum.photos/seed/tee-b/600/600',
      'https://picsum.photos/seed/tee-c/600/600',
    ],
    variants: [
      { id: '1-xs', title: 'XS', price: '549.99', compareAtPrice: null, available: true },
      { id: '1-s', title: 'S', price: '549.99', compareAtPrice: null, available: true },
      { id: '1-m', title: 'M', price: '549.99', compareAtPrice: null, available: true },
      { id: '1-l', title: 'L', price: '549.99', compareAtPrice: null, available: true },
      { id: '1-xl', title: 'XL', price: '549.99', compareAtPrice: null, available: false },
    ],
    tags: ['t-shirt', 'cotton', 'basics', 'unisex'],
  },
  {
    id: '2',
    handle: 'oversized-hoodie',
    title: 'Oversized Fleece Hoodie',
    collection: 'apparel',
    featured: true,
    description:
      'Ultra-soft fleece hoodie with an oversized fit. Features a kangaroo pocket, adjustable drawstring hood, and ribbed cuffs. Perfect for layering or wearing solo on cooler days.',
    images: [
      'https://picsum.photos/seed/hoodie-a/600/600',
      'https://picsum.photos/seed/hoodie-b/600/600',
    ],
    variants: [
      { id: '2-s', title: 'S', price: '1199.99', compareAtPrice: '1499.99', available: true },
      { id: '2-m', title: 'M', price: '1199.99', compareAtPrice: '1499.99', available: true },
      { id: '2-l', title: 'L', price: '1199.99', compareAtPrice: '1499.99', available: true },
      { id: '2-xl', title: 'XL', price: '1199.99', compareAtPrice: '1499.99', available: true },
    ],
    tags: ['hoodie', 'fleece', 'sale'],
  },
  {
    id: '3',
    handle: 'slim-chinos',
    title: 'Slim Fit Chinos',
    collection: 'apparel',
    featured: false,
    description:
      'Modern slim-fit chinos made from stretch-cotton blend. Sits below the waist with a tapered leg. Versatile enough for the office or weekend outings.',
    images: [
      'https://picsum.photos/seed/chinos-a/600/600',
      'https://picsum.photos/seed/chinos-b/600/600',
    ],
    variants: [
      { id: '3-30', title: '30', price: '999.99', compareAtPrice: null, available: true },
      { id: '3-32', title: '32', price: '999.99', compareAtPrice: null, available: true },
      { id: '3-34', title: '34', price: '999.99', compareAtPrice: null, available: true },
      { id: '3-36', title: '36', price: '999.99', compareAtPrice: null, available: false },
    ],
    tags: ['pants', 'chinos', 'work', 'casual'],
  },
  {
    id: '4',
    handle: 'bomber-jacket',
    title: 'Classic Bomber Jacket',
    collection: 'apparel',
    featured: false,
    description:
      'A timeless bomber jacket crafted from premium nylon with a satin lining. Features ribbed collar, cuffs, and hem. The perfect layering piece for transitional weather.',
    images: [
      'https://picsum.photos/seed/bomber-a/600/600',
      'https://picsum.photos/seed/bomber-b/600/600',
    ],
    variants: [
      { id: '4-s', title: 'S', price: '2399.99', compareAtPrice: '2999.99', available: true },
      { id: '4-m', title: 'M', price: '2399.99', compareAtPrice: '2999.99', available: true },
      { id: '4-l', title: 'L', price: '2399.99', compareAtPrice: '2999.99', available: true },
    ],
    tags: ['jacket', 'outerwear', 'sale'],
  },
  {
    id: '5',
    handle: 'floral-dress',
    title: 'Floral Wrap Dress',
    collection: 'apparel',
    featured: false,
    description:
      'A flattering wrap dress with a vibrant floral print. Made from lightweight viscose for easy movement. Adjustable tie waist and V-neckline make it effortlessly elegant.',
    images: [
      'https://picsum.photos/seed/dress-a/600/600',
      'https://picsum.photos/seed/dress-b/600/600',
    ],
    variants: [
      { id: '5-xs', title: 'XS', price: '1299.99', compareAtPrice: null, available: true },
      { id: '5-s', title: 'S', price: '1299.99', compareAtPrice: null, available: true },
      { id: '5-m', title: 'M', price: '1299.99', compareAtPrice: null, available: true },
      { id: '5-l', title: 'L', price: '1299.99', compareAtPrice: null, available: true },
    ],
    tags: ['dress', 'floral', 'summer'],
  },
  {
    id: '6',
    handle: 'athletic-shorts',
    title: 'Performance Shorts',
    collection: 'apparel',
    featured: false,
    description:
      'Lightweight performance shorts with moisture-wicking technology. Elastic waistband with drawstring and zippered back pocket. Great for workouts or casual wear.',
    images: [
      'https://picsum.photos/seed/shorts-a/600/600',
    ],
    variants: [
      { id: '6-s', title: 'S', price: '649.99', compareAtPrice: null, available: true },
      { id: '6-m', title: 'M', price: '649.99', compareAtPrice: null, available: true },
      { id: '6-l', title: 'L', price: '649.99', compareAtPrice: null, available: true },
    ],
    tags: ['shorts', 'athletic', 'performance'],
  },
  {
    id: '7',
    handle: 'canvas-tote',
    title: 'Canvas Tote Bag',
    collection: 'accessories',
    featured: true,
    description:
      'Heavy-duty canvas tote with reinforced handles. Features an interior zip pocket and a magnetic snap closure. Holds up to 30 lbs — perfect for groceries, gym, or beach.',
    images: [
      'https://picsum.photos/seed/tote-a/600/600',
      'https://picsum.photos/seed/tote-b/600/600',
    ],
    variants: [
      { id: '7-natural', title: 'Natural', price: '749.99', compareAtPrice: null, available: true },
      { id: '7-black', title: 'Black', price: '749.99', compareAtPrice: null, available: true },
      { id: '7-navy', title: 'Navy', price: '749.99', compareAtPrice: null, available: true },
    ],
    tags: ['bag', 'tote', 'canvas', 'everyday'],
  },
  {
    id: '8',
    handle: 'baseball-cap',
    title: 'Classic Baseball Cap',
    collection: 'accessories',
    featured: false,
    description:
      'Structured six-panel baseball cap made from durable twill. Features a curved brim, adjustable snapback closure, and embroidered logo. One size fits most.',
    images: [
      'https://picsum.photos/seed/cap-a/600/600',
    ],
    variants: [
      { id: '8-black', title: 'Black', price: '459.99', compareAtPrice: null, available: true },
      { id: '8-white', title: 'White', price: '459.99', compareAtPrice: null, available: true },
      { id: '8-grey', title: 'Grey', price: '459.99', compareAtPrice: null, available: true },
    ],
    tags: ['hat', 'cap', 'accessories'],
  },
  {
    id: '9',
    handle: 'leather-belt',
    title: 'Genuine Leather Belt',
    collection: 'accessories',
    featured: false,
    description:
      'Classic leather belt with a polished silver buckle. Made from full-grain genuine leather that develops a beautiful patina over time. Available in multiple sizes.',
    images: [
      'https://picsum.photos/seed/belt-a/600/600',
    ],
    variants: [
      { id: '9-30', title: '30"', price: '829.99', compareAtPrice: '1099.99', available: true },
      { id: '9-32', title: '32"', price: '829.99', compareAtPrice: '1099.99', available: true },
      { id: '9-34', title: '34"', price: '829.99', compareAtPrice: '1099.99', available: true },
      { id: '9-36', title: '36"', price: '829.99', compareAtPrice: '1099.99', available: false },
    ],
    tags: ['belt', 'leather', 'accessories', 'sale'],
  },
  {
    id: '10',
    handle: 'wireless-headphones',
    title: 'Wireless Noise-Cancelling Headphones',
    collection: 'electronics',
    featured: true,
    description:
      'Premium over-ear headphones with active noise cancellation, 30-hour battery life, and foldable design. Bluetooth 5.2 with multipoint pairing. Includes carrying case.',
    images: [
      'https://picsum.photos/seed/phones-a/600/600',
      'https://picsum.photos/seed/phones-b/600/600',
    ],
    variants: [
      { id: '10-black', title: 'Midnight Black', price: '2799.99', compareAtPrice: '3799.99', available: true },
      { id: '10-white', title: 'Pearl White', price: '2799.99', compareAtPrice: '3799.99', available: true },
    ],
    tags: ['headphones', 'wireless', 'electronics', 'audio', 'sale'],
  },
  {
    id: '11',
    handle: 'phone-case',
    title: 'MagSafe Compatible Case',
    collection: 'electronics',
    featured: false,
    description:
      'Slim, durable phone case with MagSafe compatibility. Made from military-grade material with raised edges to protect camera and screen. Perfect wireless charging support.',
    images: [
      'https://picsum.photos/seed/case-a/600/600',
    ],
    variants: [
      { id: '11-15', title: 'iPhone 15', price: '369.99', compareAtPrice: null, available: true },
      { id: '11-15p', title: 'iPhone 15 Pro', price: '369.99', compareAtPrice: null, available: true },
      { id: '11-15pm', title: 'iPhone 15 Pro Max', price: '369.99', compareAtPrice: null, available: true },
    ],
    tags: ['phone case', 'accessories', 'magsafe'],
  },
  {
    id: '12',
    handle: 'usb-c-hub',
    title: '7-in-1 USB-C Hub',
    collection: 'electronics',
    featured: false,
    description:
      'Expand your laptop\'s connectivity with this compact 7-in-1 hub. Features 4K HDMI, 100W PD charging, 2× USB-A 3.0, SD/microSD card readers, and a USB-C data port.',
    images: [
      'https://picsum.photos/seed/hub-a/600/600',
    ],
    variants: [
      { id: '12-one', title: 'Space Grey', price: '929.99', compareAtPrice: null, available: true },
    ],
    tags: ['usb-c', 'hub', 'electronics', 'productivity'],
  },
]

export function getProductByHandle(handle) {
  return products.find(p => p.handle === handle)
}

export function getProductsByCollection(handle) {
  return products.filter(p => p.collection === handle)
}

export function getFeaturedProducts() {
  return products.filter(p => p.featured)
}

export function getCollectionByHandle(handle) {
  return collections.find(c => c.handle === handle)
}

export function searchProducts(query) {
  const q = query.toLowerCase()
  return products.filter(
    p =>
      p.title.toLowerCase().includes(q) ||
      p.tags.some(t => t.includes(q)) ||
      p.collection.includes(q)
  )
}

export function formatPrice(amount) {
  return new Intl.NumberFormat('en-ZA', {
    style: 'currency',
    currency: 'ZAR',
  }).format(parseFloat(amount))
}
