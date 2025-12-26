'use client'

import { useState, useEffect, Suspense } from 'react'
import { useParams, useSearchParams } from 'next/navigation'
import Link from 'next/link'
import { products } from '../../data/products'

function ProductDetailContent() {
  const params = useParams()
  const searchParams = useSearchParams()
  const productId = params.id
  const product = products.find(p => p.id === productId)
  const [showSuccessMessage, setShowSuccessMessage] = useState(false)

  useEffect(() => {
    const paymentSuccess = searchParams.get('payment')
    if (paymentSuccess === 'success') {
      setShowSuccessMessage(true)
      // Hide message after 5 seconds
      const timer = setTimeout(() => {
        setShowSuccessMessage(false)
      }, 5000)
      return () => clearTimeout(timer)
    }
  }, [searchParams])

  if (!product) {
    return (
      <main className="container product-page">
        <div className="product-wrapper">
          <h1>Product Not Found</h1>
          <Link href="/" className="buy-button">Back to Products</Link>
        </div>
      </main>
    )
  }

  const [selectedPrice, setSelectedPrice] = useState(product.prices[1] || product.prices[0]) // Default to Standard or first option

  const handlePriceSelect = (priceOption) => {
    setSelectedPrice(priceOption)
  }

  return (
    <main className="container product-page">
      <div className="product-wrapper">
        <Link href="/" className="back-link">← Back to Products</Link>
        {showSuccessMessage && (
          <div className="payment-success-message">
            <div className="success-icon">✓</div>
            <div className="success-content">
              <h3>Payment Successful!</h3>
              <p>Your payment has been processed successfully. Thank you for your purchase!</p>
            </div>
          </div>
        )}
        <div className="product-image">
          <img src={product.image} alt={product.name} />
        </div>
        <div className="product-info">
          <h1>{product.name}</h1>
          <p className="product-description">{product.description}</p>
          
          <div className="product-features">
            <h3>Features:</h3>
            <ul>
              {product.features.map((feature, index) => (
                <li key={index}>{feature}</li>
              ))}
            </ul>
          </div>

          <div className="price-selection">
            <h3>Select Plan:</h3>
            <div className="price-options">
              {product.prices.map((priceOption) => (
                <button
                  key={priceOption.id}
                  className={`price-option ${selectedPrice.id === priceOption.id ? 'selected' : ''}`}
                  onClick={() => handlePriceSelect(priceOption)}
                >
                  <span className="price-label">{priceOption.label}</span>
                  <span className="price-value">${priceOption.price.toFixed(2)}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="product-price">
            <span className="price-label-text">Total:</span>
            <span className="price-amount">${selectedPrice.price.toFixed(2)}</span>
          </div>
          
          <Link 
            href={`/checkout?amount=${Math.round(selectedPrice.price * 100)}&product=${encodeURIComponent(product.name)}&variant=${encodeURIComponent(selectedPrice.label)}&productId=${productId}`} 
            className="buy-button"
          >
            Buy {product.name} - ${selectedPrice.price.toFixed(2)}
          </Link>
        </div>
      </div>
    </main>
  )
}

export default function ProductDetail() {
  return (
    <Suspense fallback={
      <main className="container product-page">
        <div className="product-wrapper">
          <h1>Loading...</h1>
        </div>
      </main>
    }>
      <ProductDetailContent />
    </Suspense>
  )
}

