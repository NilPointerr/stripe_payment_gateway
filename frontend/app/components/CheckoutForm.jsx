'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { CardElement, useStripe, useElements } from '@stripe/react-stripe-js'

export default function CheckoutForm({ defaultAmount = '1000', productName = null, variant = null, productId = null }) {
  const router = useRouter()
  const stripe = useStripe()
  const elements = useElements()
  const [amount, setAmount] = useState(defaultAmount) // Default $10.00 (in cents)
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')
  const [messageType, setMessageType] = useState('') // 'success' or 'error'

  // Update amount when defaultAmount prop changes
  useEffect(() => {
    setAmount(defaultAmount)
  }, [defaultAmount])

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!stripe || !elements) {
      return
    }

    setLoading(true)
    setMessage('')
    setMessageType('')

    try {
      // Step 1: Create PaymentIntent on backend
      const response = await fetch('http://localhost:8000/create-payment-intent/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          amount: parseInt(amount),
          currency: 'usd',
        }),
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.detail || 'Failed to create payment intent')
      }

      const { client_secret } = await response.json()

      // Step 2: Get card element
      const cardElement = elements.getElement(CardElement)

      // Step 3: Confirm payment with Stripe
      const { error, paymentIntent } = await stripe.confirmCardPayment(client_secret, {
        payment_method: {
          card: cardElement,
        },
      })

      if (error) {
        setMessage(error.message)
        setMessageType('error')
      } else if (paymentIntent && paymentIntent.status === 'succeeded') {
        setMessage('Payment succeeded! Your transaction was completed successfully.')
        setMessageType('success')
        // Clear card element
        cardElement.clear()
        
        // Redirect to product detail page after 2 seconds
        setTimeout(() => {
          if (productId) {
            router.push(`/product/${productId}?payment=success`)
          } else {
            router.push('/')
          }
        }, 2000)
      }
    } catch (err) {
      setMessage(err.message || 'An error occurred. Please try again.')
      setMessageType('error')
    } finally {
      setLoading(false)
    }
  }

  const cardElementOptions = {
    style: {
      base: {
        fontSize: '16px',
        color: '#424770',
        '::placeholder': {
          color: '#aab7c4',
        },
      },
      invalid: {
        color: '#9e2146',
      },
    },
  }

  return (
    <form onSubmit={handleSubmit} className="checkout-form">
      {productName && (
        <div className="form-group product-summary">
          <div className="product-summary-content">
            {productName && <p className="summary-product">Product: <strong>{productName}</strong></p>}
            {variant && <p className="summary-variant">Variant: <strong>{variant}</strong></p>}
          </div>
        </div>
      )}
      <div className="form-group">
        <label>Total Amount</label>
        <div className="amount-display">
          <span className="amount-currency">$</span>
          <span className="amount-value">{(parseInt(amount) / 100).toFixed(2)}</span>
        </div>
        <input
          id="amount"
          type="hidden"
          value={amount}
        />
      </div>

      <div className="form-group">
        <label>Card Details</label>
        <div className="card-element-wrapper">
          <CardElement options={cardElementOptions} />
        </div>
      </div>

      {message && (
        <div className={`message ${messageType}`}>
          {message}
        </div>
      )}

      <button
        type="submit"
        disabled={!stripe || loading}
        className="pay-button"
      >
        {loading ? 'Processing...' : 'Pay Now'}
      </button>

      <div className="test-info">
        <p><strong>Test Card:</strong></p>
        <p>Card Number: 4242 4242 4242 4242</p>
        <p>Expiry: Any future date</p>
        <p>CVC: Any 3 digits</p>
      </div>
    </form>
  )
}

