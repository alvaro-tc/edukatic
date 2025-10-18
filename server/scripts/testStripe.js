import 'dotenv/config'
import Stripe from 'stripe'

if (!process.env.STRIPE_SECRET_KEY) {
  console.error('STRIPE_SECRET_KEY is not set in environment')
  process.exit(1)
}

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY)

async function run() {
  try {
    console.log('Calling Stripe API: products.list({ limit: 1 })')
    const res = await stripe.products.list({ limit: 1 })
    console.log('Stripe API OK — products returned:', res.data.length)
    process.exit(0)
  } catch (err) {
    console.error('Stripe API error:')
    console.error('message:', err.message)
    if (err.type) console.error('type:', err.type)
    if (err.statusCode) console.error('statusCode:', err.statusCode)
    console.error('full error:', err)
    process.exit(1)
  }
}

run()
