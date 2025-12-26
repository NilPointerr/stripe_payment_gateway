'use client'

import Link from 'next/link'
import { products } from './data/products'

export default function Home() {
  return (
    <main className="container products-listing">
      <div className="products-header">
        <h1>Our Products</h1>
        <p className="subtitle">Choose from our premium collection</p>
      </div>
      <div className="products-grid">
        {products.map((product) => {
          const minPrice = Math.min(...product.prices.map(p => p.price))
          const maxPrice = Math.max(...product.prices.map(p => p.price))
          return (
            <Link 
              key={product.id} 
              href={`/product/${product.id}`}
              className="product-card"
            >
              <div className="product-card-image">
                <img src={product.image} alt={product.name} />
              </div>
              <div className="product-card-info">
                <h2>{product.name}</h2>
                <p className="product-card-description">{product.description}</p>
                <div className="product-card-price">
                  <span className="price-range">
                    ${minPrice.toFixed(2)} - ${maxPrice.toFixed(2)}
                  </span>
                </div>
                <button className="view-product-btn">View Product</button>
              </div>
            </Link>
          )
        })}
      </div>
    </main>
  )
}
