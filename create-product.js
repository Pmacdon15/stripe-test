import Stripe from 'stripe';
import dotenv from 'dotenv';

dotenv.config()

const stripe = Stripe(process.env.SECRET);

const product = await stripe.products.create({
  name: 'Gold Plan',
});

console.log(product.id)