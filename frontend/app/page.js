import CheckoutForm from './components/CheckoutForm'

export default function Home() {
  return (
    <main className="container">
      <div className="checkout-wrapper">
        <h1>Stripe Payment Gateway</h1>
        <p className="subtitle">Enter your payment details to complete the purchase</p>
        <CheckoutForm />
      </div>
    </main>
  )
}

