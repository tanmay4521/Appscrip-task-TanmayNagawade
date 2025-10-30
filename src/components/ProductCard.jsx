import React from 'react'

function ProductCard({ product }) {
  const {
    id,
    title,
    price,
    category,
    description,
    image,
    rating = { rate: 0, count: 0 }
  } = product

  // Compose SEO-friendly image alt and (since images come from API) a meaningful alt text
  const imgAlt = `${title} - ${category}`

  return (
    <article className="product-card" role="listitem" aria-labelledby={`product-title-${id}`}>
      <div className="product-image-wrap">
        <img
          src={image}
          alt={imgAlt}
          loading="lazy"
          className="product-image"
          onError={(e) => { e.currentTarget.src = '/src/assets/placeholder-product-image-seo.jpg' }}
        />
      </div>

      <div className="product-body">
        <h3 id={`product-title-${id}`} className="product-title">{title}</h3>
        <p className="product-category">{category}</p>
        <p className="product-price">₹{(price * 82).toFixed(0)} <span className="price-us">({price.toFixed(2)}$)</span></p>
        <p className="product-description" title={description}>{description.slice(0, 110)}{description.length > 110 ? '…' : ''}</p>

        <div className="product-meta">
          <span className="rating" aria-label={`Rating ${rating.rate} out of 5`}>⭐ {rating.rate}</span>
          <span className="rating-count">({rating.count})</span>
        </div>

        <div className="product-actions">
          <button className="btn btn-primary" type="button">Add to Cart</button>
          <a className="btn btn-light" href="#" onClick={(e) => e.preventDefault()}>View</a>
        </div>
      </div>
    </article>
  )
}

export default ProductCard
