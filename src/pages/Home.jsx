import { Link } from 'react-router-dom'
import { getFeaturedProducts, collections } from '../lib/mockData'
import ProductCard from '../components/ProductCard'

export default function Home() {
  const featured = getFeaturedProducts()

  return (
    <>
      {/* Hero */}
      <section className="hero">
        <div className="container">
          <h1>Wear What<br />Matters.</h1>
          <p>Premium essentials crafted for modern living. Timeless designs, sustainable materials.</p>
          <div className="hero-btns">
            <Link to="/products" className="btn btn-primary btn-lg">Shop Now</Link>
            <Link to="/collections" className="btn btn-secondary btn-lg">Browse Collections</Link>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Featured Products</h2>
            <Link to="/products" className="section-link">View all →</Link>
          </div>
          <div className="product-grid">
            {featured.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Collections */}
      <section className="section" style={{ background: 'var(--surface)', padding: '64px 0' }}>
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Shop by Collection</h2>
            <Link to="/collections" className="section-link">All collections →</Link>
          </div>
          <div className="collections-grid">
            {collections.map(col => (
              <Link key={col.id} to={`/collections/${col.handle}`} className="collection-card">
                <img src={col.image} alt={col.title} loading="lazy" />
                <div className="collection-card-overlay">
                  <h3>{col.title}</h3>
                  <p>{col.count} products</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="newsletter">
        <div className="container">
          <h2>Stay in the Loop</h2>
          <p>Get early access to new arrivals, exclusive deals, and style inspiration.</p>
          <form
            className="newsletter-form"
            onSubmit={e => { e.preventDefault(); alert('Thank you for subscribing!') }}
          >
            <input
              type="email"
              placeholder="Enter your email"
              className="newsletter-input"
              required
            />
            <button type="submit" className="btn btn-primary">Subscribe</button>
          </form>
        </div>
      </section>
    </>
  )
}
