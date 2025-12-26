from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import stripe
import os
from dotenv import load_dotenv

# Load environment variables
# Try to load from .env file in the same directory as this script
from pathlib import Path
env_path = Path(__file__).parent / '.env'
load_dotenv(dotenv_path=env_path)

# Initialize Stripe
stripe.api_key = os.getenv("STRIPE_SECRET_KEY")

if not stripe.api_key:
    raise ValueError("STRIPE_SECRET_KEY environment variable is required. Please create a .env file with STRIPE_SECRET_KEY=sk_test_xxx")

# Initialize FastAPI app
app = FastAPI(title="Stripe Payment Gateway")

# CORS middleware to allow frontend requests
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],  # Next.js default port
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class PaymentIntentRequest(BaseModel):
    amount: int  # Amount in cents
    currency: str = "usd"


@app.post("/create-payment-intent/")
async def create_payment_intent(request: PaymentIntentRequest):
    """
    Create a Stripe PaymentIntent and return the client_secret.
    """
    try:
        # Validate amount
        if request.amount <= 0:
            raise HTTPException(status_code=400, detail="Amount must be greater than 0")
        
        # Create PaymentIntent
        payment_intent = stripe.PaymentIntent.create(
            amount=request.amount,
            currency=request.currency,
            automatic_payment_methods={
                "enabled": True,
            },
        )
        
        return {"client_secret": payment_intent.client_secret}
    
    except stripe.error.StripeError as e:
        raise HTTPException(status_code=400, detail=str(e))
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Internal server error: {str(e)}")


@app.get("/")
async def root():
    return {"message": "Stripe Payment Gateway API is running"}

