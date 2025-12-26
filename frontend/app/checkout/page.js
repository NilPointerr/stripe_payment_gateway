'use client'

import { Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import CheckoutForm from '../components/CheckoutForm'

function CheckoutContent() {
  const searchParams = useSearchParams()
  const amount = searchParams.get('amount') || '1000'
  const productName = searchParams.get('product') || null
  const variant = searchParams.get('variant') || null
  const productId = searchParams.get('productId') || null

  return (
    <main className="container">
      <div className="checkout-wrapper">
        <h1>Checkout</h1>
        {productName && (
          <div className="checkout-product-info">
            <p className="product-name">Product: <strong>{productName}</strong></p>
            {variant && (
              <p className="product-variant">Variant: <strong>{variant}</strong></p>
            )}
          </div>
        )}
        <p className="subtitle">Enter your payment details to complete the purchase</p>
        <CheckoutForm 
          defaultAmount={amount} 
          productName={productName} 
          variant={variant}
          productId={productId}
        />
      </div>
    </main>
  )
}

export default function CheckoutPage() {
  return (
    <Suspense fallback={
      <main className="container">
        <div className="checkout-wrapper">
          <h1>Loading...</h1>
        </div>
      </main>
    }>
      <CheckoutContent />
    </Suspense>
  )
}

