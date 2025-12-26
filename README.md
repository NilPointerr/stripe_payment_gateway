# Stripe Payment Gateway

A minimal, working Stripe payment integration using FastAPI (backend) and Next.js App Router (frontend) with PaymentIntents API.

## 📁 Project Structure

```
Strpie_payment_gateway/
├── backend/
│   ├── main.py                 # FastAPI application
│   ├── pyproject.toml          # Python dependencies (uv)
│   ├── .env.example            # Environment variables template
│   └── .env                    # Your actual environment variables (create this)
├── frontend/
│   ├── app/
│   │   ├── layout.js           # Root layout
│   │   ├── page.js             # Main page
│   │   ├── globals.css         # Global styles
│   │   └── components/
│   │       ├── StripeProvider.jsx   # Stripe Elements provider (client)
│   │       └── CheckoutForm.jsx     # Payment form (client)
│   ├── package.json            # Node.js dependencies
│   └── .env.local              # Your actual environment variables (create this)
└── README.md
```

## 🔧 Prerequisites

- **Python 3.12+** with [`uv`](https://github.com/astral-sh/uv) package manager installed
- **Node.js 18+** and npm
- **Stripe Account** with test mode API keys ([Get your keys](https://dashboard.stripe.com/test/apikeys))

## 🚀 Quick Start

### Step 1: Backend Setup (FastAPI)

1. **Navigate to backend directory:**
   ```bash
   cd backend
   ```

2. **Create virtual environment and install dependencies:**
   ```bash
   uv venv
   source .venv/bin/activate  # On Windows: .venv\Scripts\activate
   uv sync  # Installs dependencies from pyproject.toml
   ```

3. **Create `.env` file:**
   ```bash
   cp .env.example .env
   ```

4. **Edit `.env` and add your Stripe secret key:**
   ```env
   STRIPE_SECRET_KEY=sk_test_your_actual_key_here
   ```

5. **Start the backend server:**
   ```bash
   uvicorn main:app --reload --port 8000
   ```

   ✅ Backend API is now running at `http://localhost:8000`

### Step 2: Frontend Setup (Next.js)

1. **Open a new terminal and navigate to frontend directory:**
   ```bash
   cd frontend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Create `.env.local` file:**
   ```bash
   cp .env.example .env.local
   ```

4. **Edit `.env.local` and add your Stripe publishable key:**
   ```env
   NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_your_actual_key_here
   ```

5. **Start the frontend development server:**
   ```bash
   npm run dev
   ```

   ✅ Frontend app is now running at `http://localhost:3000`

### Step 3: Test the Payment

1. **Open your browser:** Navigate to `http://localhost:3000`

2. **Use Stripe test card:**
   - **Card Number:** `4242 4242 4242 4242`
   - **Expiry Date:** Any future date (e.g., `12/25`)
   - **CVC:** Any 3 digits (e.g., `123`)
   - **ZIP Code:** Any 5 digits (e.g., `12345`)

3. **Test payment:**
   - Enter an amount (in cents, e.g., `1000` = $10.00)
   - Fill in the test card details
   - Click **"Pay Now"**
   - You should see a success message! 🎉

## 🔌 API Endpoint

### `POST /create-payment-intent/`

Creates a Stripe PaymentIntent and returns the `client_secret`.

**Request:**
```bash
curl -X POST http://localhost:8000/create-payment-intent/ \
  -H "Content-Type: application/json" \
  -d '{"amount": 1000, "currency": "usd"}'
```

**Request Body:**
```json
{
  "amount": 1000,
  "currency": "usd"
}
```

**Response:**
```json
{
  "client_secret": "pi_xxx_secret_xxx"
}
```

## 🛠️ Running Both Services

### Option 1: Separate Terminals (Recommended for Development)

**Terminal 1 - Backend:**
```bash
cd backend
source .venv/bin/activate  # Activate virtual environment
uvicorn main:app --reload --port 8000
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```

### Option 2: Using Background Processes

**Backend:**
```bash
cd backend
source .venv/bin/activate
uvicorn main:app --reload --port 8000 &
```

**Frontend:**
```bash
cd frontend
npm run dev &
```

## 🔒 Security Features

- ✅ Secret keys stored in environment variables (never in code)
- ✅ Uses Stripe PaymentIntents API (modern, secure approach)
- ✅ Client-side only uses publishable key
- ✅ Server-side securely handles secret key
- ✅ CORS configured for local development
- ✅ No deprecated Stripe Charges API

## 🐛 Troubleshooting

### Backend Issues

**Error: `STRIPE_SECRET_KEY environment variable is required`**
- Make sure you created `.env` file in the `backend/` directory
- Verify the file contains: `STRIPE_SECRET_KEY=sk_test_xxx`
- Ensure you're running uvicorn from the `backend/` directory

**Error: `ModuleNotFoundError`**
- Make sure virtual environment is activated: `source .venv/bin/activate`
- Reinstall dependencies: `uv sync`

### Frontend Issues

**Error: `createContext only works in Client Components`**
- This should be fixed (we use `StripeProvider` component with `'use client'`)
- If you see this, clear cache: `rm -rf .next node_modules && npm install`

**Error: `Cannot find module 'next'`**
- Install dependencies: `npm install`

**CORS errors in browser console**
- Make sure backend is running on port 8000
- Make sure frontend is running on port 3000
- Check that backend CORS is configured correctly

**Stripe errors**
- Verify your API keys are correct
- Ensure keys are in **test mode** (start with `sk_test_` and `pk_test_`)
- Check Stripe Dashboard for error details

## 📝 Environment Variables Reference

### Backend (.env)
```env
STRIPE_SECRET_KEY=sk_test_your_secret_key_here
```

### Frontend (.env.local)
```env
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_your_publishable_key_here
```

## 🔗 Important Links

- [Stripe Dashboard](https://dashboard.stripe.com/test/dashboard)
- [Stripe Test Cards](https://stripe.com/docs/testing#cards)
- [Stripe API Documentation](https://stripe.com/docs/api)
- [FastAPI Documentation](https://fastapi.tiangolo.com/)
- [Next.js Documentation](https://nextjs.org/docs)

## 📚 Tech Stack

- **Backend:** FastAPI, Python 3.12+, Stripe API, uvicorn
- **Frontend:** Next.js 14 (App Router), React 18, Stripe Elements
- **Package Managers:** `uv` (Python), `npm` (Node.js)

## ⚠️ Important Notes

- This is a **learning/demo implementation only**
- Uses **test mode** Stripe keys (safe for development)
- No authentication, database, or webhooks included
- Not production-ready (missing security, error handling, etc.)

## 🚀 Next Steps for Production

If you want to make this production-ready, consider adding:

- [ ] User authentication
- [ ] Database for storing transactions
- [ ] Webhook endpoints for payment confirmation
- [ ] Error logging and monitoring
- [ ] HTTPS/SSL certificates
- [ ] Environment-specific configurations
- [ ] Rate limiting
- [ ] Input validation and sanitization
- [ ] Comprehensive error handling

---

**Happy coding! 💳✨**
