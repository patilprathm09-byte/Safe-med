// backend/routes/stripe.js
import express from 'express';
import Stripe from 'stripe';

const router = express.Router();

const stripe = process.env.STRIPE_SECRET_KEY
  ? new Stripe(process.env.STRIPE_SECRET_KEY)
  : null;

// POST /api/stripe/create-checkout-session
router.post('/create-checkout-session', async (req, res) => {
  const { priceId, userId, customerEmail } = req.body;

  if (!stripe) {
    // Return mock checkout url for demo environment
    return res.json({
      url: `${process.env.FRONTEND_URL || 'http://localhost:5173'}?payment=success&tier=${priceId === 'price_pro_monthly' ? 'pro' : 'enterprise'}`
    });
  }

  try {
    const session = await stripe.checkout.sessions.create({
      mode: 'subscription',
      line_items: [{ price: priceId, quantity: 1 }],
      success_url: `${process.env.FRONTEND_URL || 'http://localhost:5173'}/dashboard?payment=success`,
      cancel_url: `${process.env.FRONTEND_URL || 'http://localhost:5173'}/pricing?payment=cancelled`,
      metadata: { userId },
      customer_email: customerEmail
    });
    res.json({ url: session.url });
  } catch (error) {
    console.error("Stripe session creation failed: ", error);
    res.status(500).json({ error: 'failed_session_creation', message: error.message });
  }
});

// POST /api/stripe/webhook
router.post('/webhook', express.raw({ type: 'application/json' }), async (req, res) => {
  const sig = req.headers['stripe-signature'];
  const payload = req.body;

  if (!stripe || !process.env.STRIPE_WEBHOOK_SECRET) {
    return res.json({ received: true, note: "Stripe webhook simulated successfully in demo mode." });
  }

  try {
    const event = stripe.webhooks.constructEvent(payload, sig, process.env.STRIPE_WEBHOOK_SECRET);
    
    // Process webhook events
    switch (event.type) {
      case 'checkout.session.completed':
        console.log(`[Stripe Webhook] Checkout completed for user: ${event.data.object.metadata.userId}`);
        break;
      case 'customer.subscription.updated':
        console.log(`[Stripe Webhook] Subscription updated`);
        break;
      case 'customer.subscription.deleted':
        console.log(`[Stripe Webhook] Subscription deleted`);
        break;
    }
    
    res.json({ received: true });
  } catch (error) {
    console.error("Webhook processing error: ", error);
    res.status(400).send(`Webhook Error: ${error.message}`);
  }
});

// POST /api/stripe/create-portal-session
router.post('/create-portal-session', async (req, res) => {
  const { customerId } = req.body;

  if (!stripe) {
    return res.json({
      url: `${process.env.FRONTEND_URL || 'http://localhost:5173'}/account?portal=mock_success`
    });
  }

  try {
    const session = await stripe.billingPortal.sessions.create({
      customer: customerId,
      return_url: `${process.env.FRONTEND_URL || 'http://localhost:5173'}/account`
    });
    res.json({ url: session.url });
  } catch (error) {
    console.error("Portal session creation failed: ", error);
    res.status(500).json({ error: 'failed_portal_creation', message: error.message });
  }
});

export default router;
