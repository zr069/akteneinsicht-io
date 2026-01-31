import { NextRequest, NextResponse } from "next/server";
import { getStripe } from "@/lib/stripe";
import { getServiceSupabase } from "@/lib/supabase";
import { generateSchriftsatz, generateVollmacht } from "@/lib/pdf";
import { sendKanzleiNotification, sendClientConfirmation } from "@/lib/email";
import Stripe from "stripe";

export async function POST(req: NextRequest) {
  const body = await req.text();
  const sig = req.headers.get("stripe-signature");

  if (!sig) {
    return NextResponse.json({ error: "No signature" }, { status: 400 });
  }

  let event: Stripe.Event;
  try {
    event = getStripe().webhooks.constructEvent(
      body,
      sig,
      process.env.STRIPE_WEBHOOK_SECRET!
    );
  } catch (err) {
    console.error("Webhook signature verification failed:", err);
    return NextResponse.json(
      { error: "Invalid signature" },
      { status: 400 }
    );
  }

  if (event.type === "checkout.session.completed") {
    const session = event.data.object as Stripe.Checkout.Session;
    const orderId = session.metadata?.order_id;
    const orderNumber = session.metadata?.order_number;

    if (!orderId || !orderNumber) {
      console.error("Missing metadata in session:", session.id);
      return NextResponse.json({ received: true });
    }

    const supabase = getServiceSupabase();

    // 1. Update order status to "paid"
    const { data: order, error: updateError } = await supabase
      .from("orders")
      .update({
        status: "paid",
        paid_at: new Date().toISOString(),
        stripe_payment_intent: session.payment_intent as string,
      })
      .eq("id", orderId)
      .select()
      .single();

    if (updateError || !order) {
      console.error("Failed to update order:", updateError);
      return NextResponse.json({ received: true });
    }

    try {
      // 2 & 3. Generate PDFs
      const orderForPdf = {
        salutation: order.salutation,
        title: order.title,
        firstName: order.first_name,
        lastName: order.last_name,
        birthDate: order.birth_date,
        birthPlace: order.birth_place,
        street: order.street,
        postalCode: order.postal_code,
        city: order.city,
        authorityName: order.authority_name,
        authorityCity: order.authority_city,
        caseReference: order.case_reference,
        companyName: order.description, // DSGVO company stored in description
      };

      const schriftsatzPdf = await generateSchriftsatz(orderForPdf);
      const vollmachtPdf = await generateVollmacht(orderForPdf);

      // 4. Send notification email to Kanzlei
      await sendKanzleiNotification(
        {
          orderNumber: order.order_number,
          firstName: order.first_name,
          lastName: order.last_name,
          email: order.email,
          category: order.category,
          authorityName: order.authority_name,
          companyName: order.description,
          authorityCity: order.authority_city,
        },
        schriftsatzPdf,
        vollmachtPdf
      );

      // 5. Send confirmation email to client
      await sendClientConfirmation({
        orderNumber: order.order_number,
        firstName: order.first_name,
        lastName: order.last_name,
        email: order.email,
        category: order.category,
        authorityName: order.authority_name,
        companyName: order.description,
        authorityCity: order.authority_city,
      });

      // 6. Update order to "processing"
      await supabase
        .from("orders")
        .update({
          status: "processing",
          document_generated: true,
          document_sent_at: new Date().toISOString(),
        })
        .eq("id", orderId);
    } catch (processingError) {
      console.error("Error processing order:", processingError);
      // Order is already marked as paid, so we still return success
      // to prevent Stripe from retrying
    }
  }

  return NextResponse.json({ received: true });
}
