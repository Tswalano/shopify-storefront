import { useState, useMemo } from 'react'
import { useParams, Link } from 'react-router-dom'
import { products, getCollectionByHandle, collections } from '../lib/mockData'
import ProductCard from '../components/ProductCard'

export default function Products() {
  const { handle } = useParams()
  const collection = handle ? getCollectionByHandle(handle) : null

  const [search, setSearch] = useState('')
  const [selectedCollection, setSelectedCollection] = useState(handle || 'all')
  const [sort, setSort] = useState('default')

  const filtered = useMemo(() => {
    let list = products

    if (selectedCollection !== 'all') {
      list = list.filter(p => p.collection === selectedCollection)
    }

    if (search.trim()) {
      const q = search.toLowerCase()
      list = list.filter(
        p => p.title.toLowerCase().includes(q) || p.tags.some(t => t.includes(q))
      )
    }

    switch (sort) {
      case 'price-asc':
        list = [...list].sort((a, b) => parseFloat(a.variants[0].price) - parseFloat(b.variants[0].price))
        break
      case 'price-desc':
        list = [...list].sort((a, b) => parseFloat(b.variants[0].price) - parseFloat(a.variants[0].price))
        break
      case 'name-asc':
        list = [...list].sort((a, b) => a.title.localeCompare(b.title))
        break
      default:
        break
    }

    return list
  }, [search, selectedCollection, sort])

  return (
    <div className="container">
      <div className="page-header">
        <div className="breadcrumb">
          <Link to="/">Home</Link>
          <span>›</span>
          {collection ? (
            <>
              <Link to="/collections">Collections</Link>
              <span>›</span>
              <span>{collection.title}</span>
            </>
          ) : (
            <span>All Products</span>
          )}
        </div>
        <h1>{collection ? collection.title : 'All Products'}</h1>
        {collection && <p>{collection.description}</p>}
      </div>

      <div className="products-layout">
        {/* Sidebar Filters */}
        <aside className="filters-panel">
          <div className="filter-group">
            <h3>Search</h3>
            <input
              type="text"
              placeholder="Search products…"
              className="search-input"
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>

          <div className="filter-group">
            <h3>Collection</h3>
            <div className="filter-option">
              <input
                type="radio"
                id="col-all"
                name="collection"
                checked={selectedCollection === 'all'}
                onChange={() => setSelectedCollection('all')}
              />
              <label htmlFor="col-all">All Products</label>
            </div>
            {collections.map(col => (
              <div key={col.id} className="filter-option">
                <input
                  type="radio"
                  id={`col-${col.handle}`}
                  name="collection"
                  checked={selectedCollection === col.handle}
                  onChange={() => setSelectedCollection(col.handle)}
                />
                <label htmlFor={`col-${col.handle}`}>{col.title}</label>
              </div>
            ))}
          </div>
        </aside>

        {/* Products */}
        <div>
          <div className="products-toolbar">
            <p className="products-count">{filtered.length} product{filtered.length !== 1 ? 's' : ''}</p>
            <select
              className="sort-select"
              value={sort}
              onChange={e => setSort(e.target.value)}
            >
              <option value="default">Sort: Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="name-asc">Name: A–Z</option>
            </select>
          </div>

          {filtered.length === 0 ? (
            <div className="empty-state">
              <p>No products found. Try adjusting your filters.</p>
            </div>
          ) : (
            <div className="product-grid">
              {filtered.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
