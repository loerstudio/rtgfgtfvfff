import { NextRequest, NextResponse } from "next/server";
import Stripe from "stripe";

const secret = process.env.STRIPE_SECRET_KEY;
const stripe = secret ? new Stripe(secret) : null;

export async function POST(req: NextRequest) {
  try {
    if (!stripe) throw new Error("Stripe not configured");
    
    const { customerId } = await req.json();
    
    // In a real app, you'd find the customer ID from your database
    // For now, we'll create a portal session without a customer
    const session = await stripe.billingPortal.sessions.create({
      customer: customerId, // You'll need to map user ID to Stripe customer ID
      return_url: `${process.env.NEXT_PUBLIC_SITE_URL}/plans`,
    });

    return NextResponse.json({ url: session.url });
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || "Failed to create billing portal session" },
      { status: 500 }
    );
  }
}