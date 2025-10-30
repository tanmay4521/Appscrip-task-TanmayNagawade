import React, { useEffect, useState } from 'react'
import { fetchProducts } from '../api/productsApi'
import ProductCard from './ProductCard'

function ProductList() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('all')

  useEffect(() => {
    let mounted = true
    fetchProducts()
      .then(data => {
        if (!mounted) return
        setProducts(data)
      })
      .catch(e => setError('Unable to load products.'))
      .finally(() => setLoading(false))
    return () => (mounted = false)
  }, [])

  // categories derived from data
  const categories = ['all', ...Array.from(new Set(products.map(p => p.category)))]

  const filtered = products
    .filter(p => (category === 'all' ? true : p.category === category))
    .filter(p => p.title.toLowerCase().includes(query.toLowerCase()))

  return (
    <section className="product-list-section">
      <div className="toolbar">
        <div className="search">
          <label htmlFor="search" className="visually-hidden">Search products</label>
          <input
            id="search"
            type="search"
            placeholder="Search products..."
            value={query}
            onChange={e => setQuery(e.target.value)}
            aria-label="Search products"
          />
        </div>

        <div className="filters">
          <label htmlFor="category" className="visually-hidden">Filter by category</label>
          <select id="category" value={category} onChange={e => setCategory(e.target.value)}>
            {categories.map(c => (
              <option key={c} value={c}>
                {c === 'all' ? 'All categories' : c}
              </option>
            ))}
          </select>
        </div>
      </div>

      {loading && <p className="status-msg">Loading products…</p>}
      {error && <p className="status-msg status-error">{error}</p>}

      <div className="product-grid" role="list">
        {filtered.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      {!loading && filtered.length === 0 && <p className="status-msg">No products match your search.</p>}
    </section>
  )
}

export default ProductList
