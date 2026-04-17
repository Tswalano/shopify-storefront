import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { formatPrice } from '../lib/mockData'

export default function Cart() {
  const { items, removeItem, updateQuantity, subtotal, clearCart } = useCart()

  if (items.length === 0) {
    return (
      <div className="container">
        <div className="cart-empty">
          <h2>Your cart is empty</h2>
          <p>Looks like you haven't added anything yet.</p>
          <Link to="/products" className="btn btn-primary">Start Shopping</Link>
        </div>
      </div>
    )
  }

  const shipping = subtotal >= 1500 ? 0 : 149.99
  const tax = subtotal * 0.08
  const total = subtotal + shipping + tax

  return (
    <div className="container">
      <div className="page-header">
        <h1>Shopping Cart</h1>
        <p>{items.length} item{items.length !== 1 ? 's' : ''}</p>
      </div>

      <div className="cart-layout">
        {/* Items */}
        <div>
          <div className="cart-items">
            {items.map(item => (
              <div key={item.id} className="cart-item">
                <Link to={`/products/${item.handle}`}>
                  <img src={item.image} alt={item.title} />
                </Link>

                <div className="cart-item-info">
                  <Link to={`/products/${item.handle}`}>
                    <p className="cart-item-title">{item.title}</p>
                  </Link>
                  <p className="cart-item-variant">{item.variantTitle}</p>
                  <p className="cart-item-price">{formatPrice(item.price)} each</p>
                </div>

                <div className="cart-item-right">
                  <p className="cart-item-total">{formatPrice(item.price * item.quantity)}</p>
                  <div className="cart-item-actions">
                    <div className="qty-input">
                      <button onClick={() => updateQuantity(item.id, item.quantity - 1)}>−</button>
                      <span>{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
                    </div>
                  </div>
                  <button className="cart-remove" onClick={() => removeItem(item.id)}>Remove</button>
                </div>
              </div>
            ))}
          </div>

          <div style={{ marginTop: 16, display: 'flex', justifyContent: 'flex-end' }}>
            <button
              className="btn btn-secondary btn-sm"
              onClick={clearCart}
            >
              Clear Cart
            </button>
          </div>
        </div>

        {/* Summary */}
        <div className="cart-summary">
          <h2>Order Summary</h2>

          <div className="summary-row">
            <span>Subtotal</span>
            <span>{formatPrice(subtotal)}</span>
          </div>
          <div className="summary-row">
            <span>Shipping</span>
            <span>{shipping === 0 ? 'Free' : formatPrice(shipping)}</span>
          </div>
          {shipping > 0 && (
            <p style={{ fontSize: '12px', color: 'var(--text-secondary)', margin: '4px 0 8px' }}>
              Free shipping on orders over R1 500
            </p>
          )}
          <div className="summary-row">
            <span>Estimated Tax</span>
            <span>{formatPrice(tax)}</span>
          </div>
          <div className="summary-row total">
            <span>Total</span>
            <span>{formatPrice(total)}</span>
          </div>

          <button
            className="btn btn-primary btn-full"
            style={{ marginTop: 20 }}
            onClick={() => alert('Connect your Shopify store to enable checkout.')}
          >
            Proceed to Checkout
          </button>

          <Link to="/products" className="btn btn-secondary btn-full" style={{ marginTop: 10 }}>
            Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  )
}
