import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <div className="footer-logo">NOVA</div>
            <p>Premium essentials for modern living. Thoughtfully designed, sustainably made.</p>
          </div>

          <div className="footer-col">
            <h4>Shop</h4>
            <ul>
              <li><Link to="/products">All Products</Link></li>
              <li><Link to="/collections/apparel">Apparel</Link></li>
              <li><Link to="/collections/accessories">Accessories</Link></li>
              <li><Link to="/collections/electronics">Electronics</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Company</h4>
            <ul>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/contact">Contact</Link></li>
              <li><a href="#">Sustainability</a></li>
              <li><a href="#">Careers</a></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Support</h4>
            <ul>
              <li><a href="#">FAQ</a></li>
              <li><a href="#">Shipping & Returns</a></li>
              <li><a href="#">Size Guide</a></li>
              <li><a href="#">Privacy Policy</a></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Contact</h4>
            <ul>
              <li><a href="tel:+27617262421">+27 61 726 2421</a></li>
              <li><a href="mailto:hello@novastore.co.za">hello@novastore.co.za</a></li>
              <li style={{ color: 'rgba(255,255,255,0.6)', fontSize: 13, lineHeight: 1.6 }}>
                33787 Rufiji Rivers Cres,<br />
                Etwatwa, Benoni, 1519
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} NOVA Store. All rights reserved.</p>
          <p style={{ marginTop: 6 }}>Developed by <strong style={{ color: 'rgba(255,255,255,0.7)' }}>Tswalano Inc.</strong></p>
        </div>
      </div>
    </footer>
  )
}
