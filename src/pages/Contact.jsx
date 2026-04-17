import { useState } from 'react'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [submitted, setSubmitted] = useState(false)

  function handleChange(e) {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  function handleSubmit(e) {
    e.preventDefault()
    setSubmitted(true)
    setForm({ name: '', email: '', subject: '', message: '' })
  }

  return (
    <div className="container">
      <div className="page-header">
        <h1>Contact Us</h1>
        <p>We'd love to hear from you. Send us a message and we'll respond within 24 hours.</p>
      </div>

      <div className="contact-layout">
        {/* Info */}
        <div className="contact-info">
          <h2>Get in Touch</h2>
          <p>
            Have a question about an order, a product, or just want to say hello? Our
            customer support team is here to help.
          </p>

          <div className="contact-detail">
            <span className="contact-detail-icon">📧</span>
            <span>hello@novastore.co.za</span>
          </div>
          <div className="contact-detail">
            <span className="contact-detail-icon">📞</span>
            <span>+27 61 726 2421</span>
          </div>
          <div className="contact-detail">
            <span className="contact-detail-icon">📍</span>
            <span>33787 Rufiji Rivers Cres, Etwatwa, Benoni, 1519</span>
          </div>
          <div className="contact-detail">
            <span className="contact-detail-icon">🕐</span>
            <span>Mon–Fri, 8am–5pm SAST</span>
          </div>

          <div
            style={{
              marginTop: 32,
              padding: 20,
              background: 'var(--surface)',
              borderRadius: 'var(--radius-lg)',
              fontSize: 14,
              color: 'var(--text-secondary)',
              lineHeight: 1.7,
            }}
          >
            <strong style={{ color: 'var(--text)' }}>Order Support</strong>
            <br />
            For order status, returns, or exchanges, please have your order number ready when you reach out. We process returns within 5–7 business days.
          </div>
        </div>

        {/* Form */}
        <form className="contact-form" onSubmit={handleSubmit}>
          {submitted && (
            <div className="form-success">
              ✓ Message sent! We'll get back to you within 24 hours.
            </div>
          )}

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="name">Name</label>
              <input
                id="name"
                name="name"
                type="text"
                className="form-input"
                placeholder="Your name"
                value={form.name}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input
                id="email"
                name="email"
                type="email"
                className="form-input"
                placeholder="your@email.com"
                value={form.email}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="subject">Subject</label>
            <select
              id="subject"
              name="subject"
              className="form-select form-input"
              value={form.subject}
              onChange={handleChange}
              required
            >
              <option value="">Select a topic…</option>
              <option value="order">Order Status / Tracking</option>
              <option value="return">Returns & Exchanges</option>
              <option value="product">Product Question</option>
              <option value="sizing">Sizing Help</option>
              <option value="other">Other</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="message">Message</label>
            <textarea
              id="message"
              name="message"
              className="form-textarea"
              placeholder="Tell us how we can help…"
              rows={5}
              value={form.message}
              onChange={handleChange}
              required
            />
          </div>

          <button type="submit" className="btn btn-primary btn-full">
            Send Message
          </button>
        </form>
      </div>
    </div>
  )
}
