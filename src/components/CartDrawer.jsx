import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { formatPrice } from '../lib/mockData'

export default function CartDrawer() {
  const { items, removeItem, updateQuantity, subtotal, isOpen, setIsOpen } = useCart()

  return (
    <>
      <div className={`drawer-overlay ${isOpen ? 'open' : ''}`} onClick={() => setIsOpen(false)} />

      <aside className={`cart-drawer ${isOpen ? 'open' : ''}`}>
        <div className="drawer-header">
          <h2>Your Cart ({items.length})</h2>
          <button className="drawer-close" onClick={() => setIsOpen(false)} aria-label="Close cart">×</button>
        </div>

        {items.length === 0 ? (
          <div className="drawer-empty">
            <CartEmptyIcon />
            <p>Your cart is empty</p>
            <button className="btn btn-primary btn-sm" onClick={() => setIsOpen(false)}>
              Continue Shopping
            </button>
          </div>
        ) : (
          <>
            <div className="drawer-items">
              {items.map(item => (
                <div key={item.id} className="drawer-item">
                  <img src={item.image} alt={item.title} />
                  <div className="drawer-item-info">
                    <p className="drawer-item-title">{item.title}</p>
                    <p className="drawer-item-variant">{item.variantTitle}</p>
                    <div className="qty-control">
                      <button onClick={() => updateQuantity(item.id, item.quantity - 1)}>−</button>
                      <span>{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
                    </div>
                    <button className="remove-btn" onClick={() => removeItem(item.id)}>Remove</button>
                  </div>
                  <div className="drawer-item-price">{formatPrice(item.price * item.quantity)}</div>
                </div>
              ))}
            </div>

            <div className="drawer-footer">
              <div className="drawer-subtotal">
                <span>Subtotal</span>
                <span>{formatPrice(subtotal)}</span>
              </div>
              <p style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>
                Shipping and taxes calculated at checkout.
              </p>
              <Link
                to="/cart"
                className="btn btn-secondary btn-full"
                onClick={() => setIsOpen(false)}
              >
                View Cart
              </Link>
              <button className="btn btn-primary btn-full" onClick={() => alert('Connect your Shopify store to enable checkout.')}>
                Checkout
              </button>
            </div>
          </>
        )}
      </aside>
    </>
  )
}

function CartEmptyIcon() {
  return (
    <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ opacity: 0.3 }}>
      <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
      <line x1="3" y1="6" x2="21" y2="6" />
      <path d="M16 10a4 4 0 01-8 0" />
    </svg>
  )
}
