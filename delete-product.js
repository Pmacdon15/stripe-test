import Stripe from 'stripe';
import dotenv from 'dotenv';

dotenv.config()

const stripe = Stripe(process.env.SECRET);
const deleted = await stripe.products.del('prod_SBCNuJowashIDu');

console.log(deleted);