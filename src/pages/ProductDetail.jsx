import { useState } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { getProductByHandle, products, formatPrice } from '../lib/mockData'
import { useCart } from '../context/CartContext'
import ProductCard from '../components/ProductCard'

export default function ProductDetail() {
  const { handle } = useParams()
  const navigate = useNavigate()
  const product = getProductByHandle(handle)
  const { addItem } = useCart()

  const [selectedVariant, setSelectedVariant] = useState(
    product ? product.variants.find(v => v.available) || product.variants[0] : null
  )
  const [activeImage, setActiveImage] = useState(0)
  const [quantity, setQuantity] = useState(1)
  const [added, setAdded] = useState(false)

  if (!product) {
    return (
      <div className="container">
        <div className="empty-state" style={{ padding: '120px 0' }}>
          <h2>Product not found</h2>
          <p>The product you're looking for doesn't exist.</p>
          <Link to="/products" className="btn btn-primary" style={{ marginTop: 20 }}>Back to Products</Link>
        </div>
      </div>
    )
  }

  const isOnSale = selectedVariant.compareAtPrice &&
    parseFloat(selectedVariant.compareAtPrice) > parseFloat(selectedVariant.price)

  function handleAddToCart() {
    addItem(product, selectedVariant, quantity)
    setAdded(true)
    setTimeout(() => setAdded(false), 2000)
  }

  const related = products
    .filter(p => p.collection === product.collection && p.id !== product.id)
    .slice(0, 4)

  return (
    <div className="container">
      <div className="breadcrumb" style={{ paddingTop: 32 }}>
        <Link to="/">Home</Link>
        <span>›</span>
        <Link to="/products">Products</Link>
        <span>›</span>
        <span>{product.title}</span>
      </div>

      <div className="product-detail-layout">
        {/* Gallery */}
        <div className="product-gallery">
          <div className="product-main-img">
            <img src={product.images[activeImage]} alt={product.title} />
          </div>
          {product.images.length > 1 && (
            <div className="product-thumbs">
              {product.images.map((img, i) => (
                <button
                  key={i}
                  className={`product-thumb ${i === activeImage ? 'active' : ''}`}
                  onClick={() => setActiveImage(i)}
                >
                  <img src={img} alt={`${product.title} view ${i + 1}`} />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Info */}
        <div className="product-info">
          <div>
            <p style={{ fontSize: '13px', color: 'var(--text-secondary)', textTransform: 'capitalize', marginBottom: 8 }}>
              {product.collection}
            </p>
            <h1>{product.title}</h1>
          </div>

          <div className="product-price-row">
            <span className={`product-price ${isOnSale ? 'price-sale' : ''}`}>
              {formatPrice(selectedVariant.price)}
            </span>
            {isOnSale && (
              <span className="product-price-compare">
                {formatPrice(selectedVariant.compareAtPrice)}
              </span>
            )}
            {isOnSale && (
              <span style={{ fontSize: '13px', fontWeight: 700, color: 'var(--danger)' }}>
                Save {Math.round((1 - parseFloat(selectedVariant.price) / parseFloat(selectedVariant.compareAtPrice)) * 100)}%
              </span>
            )}
          </div>

          <div className="product-divider" />

          {/* Variants */}
          <div className="variants-section">
            <p className="variants-label">
              {product.variants.length > 1 ? `Select ${product.collection === 'accessories' && product.variants[0].title.length > 3 ? 'Color' : 'Size'}` : 'Option'}
              {selectedVariant && ` — ${selectedVariant.title}`}
            </p>
            <div className="variant-options">
              {product.variants.map(v => (
                <button
                  key={v.id}
                  className={`variant-btn ${selectedVariant?.id === v.id ? 'selected' : ''} ${!v.available ? 'unavailable' : ''}`}
                  onClick={() => v.available && setSelectedVariant(v)}
                  title={!v.available ? 'Out of stock' : ''}
                >
                  {v.title}
                </button>
              ))}
            </div>
          </div>

          <div className="product-divider" />

          {/* Quantity + Add to Cart */}
          <div className="qty-row">
            <div className="qty-input">
              <button onClick={() => setQuantity(q => Math.max(1, q - 1))}>−</button>
              <span>{quantity}</span>
              <button onClick={() => setQuantity(q => q + 1)}>+</button>
            </div>
            <button
              className="btn btn-primary add-to-cart-btn"
              onClick={handleAddToCart}
              disabled={!selectedVariant?.available}
            >
              {!selectedVariant?.available ? 'Out of Stock' : added ? '✓ Added!' : 'Add to Cart'}
            </button>
          </div>

          <p className="product-desc">{product.description}</p>

          <div className="product-tags">
            {product.tags.map(tag => (
              <span key={tag} className="tag">#{tag}</span>
            ))}
          </div>
        </div>
      </div>

      {/* Related Products */}
      {related.length > 0 && (
        <section className="section">
          <div className="section-header">
            <h2 className="section-title">You May Also Like</h2>
          </div>
          <div className="product-grid">
            {related.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        </section>
      )}
    </div>
  )
}
