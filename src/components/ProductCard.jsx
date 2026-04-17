import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { formatPrice } from '../lib/mockData'

export default function ProductCard({ product }) {
  const { addItem } = useCart()
  const defaultVariant = product.variants.find(v => v.available) || product.variants[0]
  const isOnSale = defaultVariant.compareAtPrice && parseFloat(defaultVariant.compareAtPrice) > parseFloat(defaultVariant.price)

  function handleQuickAdd(e) {
    e.preventDefault()
    e.stopPropagation()
    if (defaultVariant.available) {
      addItem(product, defaultVariant)
    }
  }

  return (
    <Link to={`/products/${product.handle}`} className="product-card">
      <div className="product-card-img-wrap">
        <img src={product.images[0]} alt={product.title} loading="lazy" />
        {isOnSale && <span className="product-card-badge">Sale</span>}
        <div className="product-card-quick">
          <button
            className="btn btn-primary btn-full btn-sm"
            onClick={handleQuickAdd}
            disabled={!defaultVariant.available}
          >
            {defaultVariant.available ? 'Quick Add' : 'Sold Out'}
          </button>
        </div>
      </div>
      <div className="product-card-info">
        <p className="product-card-title">{product.title}</p>
        <div className="product-card-price">
          <span className={`price-current ${isOnSale ? 'price-sale' : ''}`}>
            {formatPrice(defaultVariant.price)}
          </span>
          {isOnSale && (
            <span className="price-compare">{formatPrice(defaultVariant.compareAtPrice)}</span>
          )}
        </div>
      </div>
    </Link>
  )
}
