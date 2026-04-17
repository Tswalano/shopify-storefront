import { Link } from 'react-router-dom'
import { collections } from '../lib/mockData'

export default function Collections() {
  return (
    <div className="container">
      <div className="page-header">
        <div className="breadcrumb">
          <Link to="/">Home</Link>
          <span>›</span>
          <span>Collections</span>
        </div>
        <h1>Collections</h1>
        <p>Shop our curated collections</p>
      </div>

      <div className="collections-page-grid" style={{ paddingBottom: 80 }}>
        {collections.map(col => (
          <Link key={col.id} to={`/collections/${col.handle}`} className="collection-card" style={{ aspectRatio: '16/9' }}>
            <img src={col.image} alt={col.title} loading="lazy" />
            <div className="collection-card-overlay">
              <h3>{col.title}</h3>
              <p>{col.description}</p>
              <p style={{ marginTop: 8, fontWeight: 700, fontSize: '14px' }}>{col.count} products →</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}
