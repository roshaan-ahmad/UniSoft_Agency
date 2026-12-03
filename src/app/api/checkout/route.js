import { NextResponse } from "next/server";
import Stripe from "stripe";
import { findPlan } from "../../lib/plans";

export async function POST(req) {
  try {
    if (!process.env.STRIPE_SECRET_KEY) {
      return NextResponse.json(
        { error: "STRIPE_SECRET_KEY is missing. Check .env.local and restart the server." },
        { status: 500 }
      );
    }

    const { planId } = await req.json();
    const plan = findPlan(planId);

    if (!plan || plan.custom) {
      return NextResponse.json({ error: `Plan not available for checkout: ${planId}` }, { status: 400 });
    }

    const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
    const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://unisoftpvt.com";

    const session = await stripe.checkout.sessions.create({
      mode: plan.monthly ? "subscription" : "payment",
      line_items: [
        {
          price_data: {
            currency: "usd",
            product_data: { name: `UniSoft ${plan.title}` },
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