// src/app/api/checkout/route.js
import { NextResponse } from "next/server";
import Stripe from "stripe";

// Prices live on the server, so users can't tamper with them
const PLANS = {
  free:               { name: "Tester Package",             price: 1 },
  starter:            { name: "Starter Package",            price: 149 },
  professional:       { name: "Professional Package",       price: 399 },
  enterprise:         { name: "Enterprise Package",         price: 899 },
  ecommerce:          { name: "E-Commerce Package",         price: 799 },
  seogrowth:          { name: "SEO Growth Package",         price: 199, monthly: true },
  metaadspro:         { name: "Meta Ads Package",           price: 249, monthly: true },
  googleadsexpert:    { name: "Google Ads Package",         price: 299, monthly: true },
  businessmanagement: { name: "Business Management Package", price: 399, monthly: true },
  socialmediagrowth:  { name: "Social Media Package",       price: 179, monthly: true },
};

export async function POST(req) {
  try {
    if (!process.env.STRIPE_SECRET_KEY) {
      return NextResponse.json(
        { error: "STRIPE_SECRET_KEY is missing. Check .env.local and restart the server." },
        { status: 500 }
      );
    }

    const { planId } = await req.json();
    const plan = PLANS[planId];

    if (!plan) {
      return NextResponse.json({ error: `Unknown plan: ${planId}` }, { status: 400 });
    }

    const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
    const siteUrl = "https://unisoftpvt.com" || "http://localhost:3000";

    const session = await stripe.checkout.sessions.create({
      mode: plan.monthly ? "subscription" : "payment",
      line_items: [
        {
          price_data: {
            currency: "usd",
            product_data: { name: plan.name },
            unit_amount: plan.price * 100,
            ...(plan.monthly && { recurring: { interval: "month" } }),
          },
          quantity: 1,
        },
      ],
      success_url: `${siteUrl}/success`,
      cancel_url: `${siteUrl}/pricing`,
    });

    return NextResponse.json({ url: session.url });
  } catch (err) {
    console.error("Checkout error:", err);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}