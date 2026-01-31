import { NextRequest, NextResponse } from "next/server";
import { getStripe } from "@/lib/stripe";
import { getServiceSupabase } from "@/lib/supabase";
import { generateOrderNumber } from "@/lib/utils";
import { STRIPE_AMOUNT } from "@/lib/constants";

export async function POST(req: NextRequest) {
  try {
    const formData = await req.json();
    const supabase = getServiceSupabase();
    const orderNumber = generateOrderNumber();

    // Save order to database
    const { data: order, error: dbError } = await supabase
      .from("orders")
      .insert({
        order_number: orderNumber,
        status: "pending",
        category: formData.category,
        subcategory: formData.subcategory || null,
        authority_type: formData.authorityType || null,
        authority_name: formData.authorityName || null,
        authority_city: formData.authorityCity || null,
        authority_state: formData.bundesland || null,
        case_reference: formData.caseReferenceUnknown
          ? "nicht bekannt"
          : formData.caseReference || null,
        role_in_case: formData.roleInCase || null,
        description: formData.description || null,
        dsgvo_data_requests: formData.dsgvoDataRequests || null,
        salutation: formData.salutation,
        title: formData.title || null,
        first_name: formData.firstName,
        last_name: formData.lastName,
        birth_date: formData.birthDate,
        birth_place: formData.birthPlace || null,
        street: formData.street,
        postal_code: formData.postalCode,
        city: formData.city,
        email: formData.email,
        phone: formData.phone,
        nationality: formData.nationality || null,
        privacy_accepted: formData.privacyAccepted,
        mandate_accepted: formData.mandateAccepted,
        power_of_attorney_accepted: formData.powerOfAttorneyAccepted,
        withdrawal_waiver_accepted: formData.withdrawalWaiverAccepted,
        amount_paid: STRIPE_AMOUNT,
      })
      .select()
      .single();

    if (dbError) {
      console.error("Database error:", dbError);
      return NextResponse.json(
        { error: "Datenbankfehler" },
        { status: 500 }
      );
    }

    // Create Stripe Checkout session
    const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

    const stripe = getStripe();
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      line_items: [
        {
          price_data: {
            currency: "eur",
            product_data: {
              name: "Akteneinsicht beantragen",
              description: `Auftrag ${orderNumber} – Akteneinsichtsgesuch inkl. Rechtsanwaltsgebühren und Aktenversendungspauschale`,
            },
            unit_amount: STRIPE_AMOUNT,
          },
          quantity: 1,
        },
      ],
      mode: "payment",
      success_url: `${siteUrl}/antrag/bestaetigung?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${siteUrl}/antrag`,
      customer_email: formData.email,
      metadata: {
        order_id: order.id,
        order_number: orderNumber,
      },
    });

    // Update order with Stripe session ID
    await supabase
      .from("orders")
      .update({ stripe_session_id: session.id })
      .eq("id", order.id);

    return NextResponse.json({ url: session.url });
  } catch (error) {
    console.error("Checkout error:", error);
    return NextResponse.json(
      { error: "Interner Serverfehler" },
      { status: 500 }
    );
  }
}
