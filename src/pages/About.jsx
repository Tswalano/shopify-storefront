import { Link } from 'react-router-dom'

const values = [
  {
    icon: '🌿',
    title: 'Sustainably Made',
    description:
      'Every product is crafted with the environment in mind. We use organic materials, responsible manufacturing, and minimal packaging to reduce our footprint.',
  },
  {
    icon: '✦',
    title: 'Premium Quality',
    description:
      'We obsess over details — from fabric weight to stitch density. Our rigorous quality control ensures every item meets the highest standards before it reaches you.',
  },
  {
    icon: '♻',
    title: 'Built to Last',
    description:
      'Fast fashion is out. We design timeless pieces that outlast trends and hold up wash after wash. Buy less, buy better — that\'s the NOVA philosophy.',
  },
]

export default function About() {
  return (
    <>
      <section className="about-hero">
        <div className="container">
          <h1>We Are NOVA</h1>
          <p>Premium essentials built on quality, sustainability, and timeless design.</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 64, alignItems: 'center', marginBottom: 80 }}>
            <div>
              <h2 style={{ fontSize: 32, fontWeight: 800, letterSpacing: '-1px', marginBottom: 20 }}>
                Our Story
              </h2>
              <p style={{ fontSize: 16, lineHeight: 1.8, color: 'var(--text-secondary)', marginBottom: 16 }}>
                NOVA was born from a simple frustration: finding clothes that were both well-made and
                reasonably priced was nearly impossible. So in 2020, we decided to do something about it.
              </p>
              <p style={{ fontSize: 16, lineHeight: 1.8, color: 'var(--text-secondary)', marginBottom: 16 }}>
                We work directly with ethical factories and use premium materials — no middlemen, no
                markups. The result is wardrobe staples that look great, feel incredible, and last for years.
              </p>
              <p style={{ fontSize: 16, lineHeight: 1.8, color: 'var(--text-secondary)' }}>
                Today, thousands of customers trust NOVA for their everyday essentials. We're proud of
                what we've built, and we're just getting started.
              </p>
            </div>
            <div
              style={{
                aspectRatio: '4/3',
                borderRadius: 'var(--radius-lg)',
                overflow: 'hidden',
                background: 'var(--surface)',
              }}
            >
              <img
                src="https://picsum.photos/seed/about-story/800/600"
                alt="Our Story"
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            </div>
          </div>

          <h2 style={{ fontSize: 28, fontWeight: 800, textAlign: 'center', marginBottom: 40 }}>
            What We Stand For
          </h2>
          <div className="about-values">
            {values.map(v => (
              <div key={v.title} className="value-card">
                <div className="value-icon">{v.icon}</div>
                <h3>{v.title}</h3>
                <p>{v.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="newsletter">
        <div className="container">
          <h2>Join the Community</h2>
          <p>20,000+ customers who chose quality over quantity.</p>
          <div style={{ marginTop: 24 }}>
            <Link to="/products" className="btn btn-primary btn-lg">Shop Now</Link>
          </div>
        </div>
      </section>
    </>
  )
}
