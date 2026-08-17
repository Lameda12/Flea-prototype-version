"use server";

import { createClient } from "@/lib/supabase/server";
import { sendInterestEmail } from "@/lib/resend";

export type ExpressInterestState = {
  status: "idle" | "success" | "error";
  message?: string;
};

export async function expressInterest(
  _prevState: ExpressInterestState,
  formData: FormData
): Promise<ExpressInterestState> {
  const listingId = String(formData.get("listingId") ?? "");
  const buyerEmail = String(formData.get("buyerEmail") ?? "").trim();
  const message = String(formData.get("message") ?? "").trim();

  if (!listingId) {
    return { status: "error", message: "Missing listing." };
  }
  if (!buyerEmail || !buyerEmail.includes("@")) {
    return { status: "error", message: "Enter a valid email address." };
  }

  const supabase = await createClient();

  const { error: insertError } = await supabase.from("interests").insert({
    listing_id: listingId,
    buyer_email: buyerEmail,
    message: message || null,
  });

  if (insertError) {
    return { status: "error", message: "Could not send your interest. Try again." };
  }

  const { data: listing } = await supabase
    .from("listings")
    .select("title, seller_name, seller_email")
    .eq("id", listingId)
    .single();

  if (listing?.seller_email) {
    try {
      await sendInterestEmail({
        sellerEmail: listing.seller_email,
        sellerName: listing.seller_name,
        listingTitle: listing.title,
        buyerEmail,
        message: message || null,
      });
    } catch {
      // The interest is already recorded — don't fail the user's action if
      // the email provider has a hiccup.
    }
  }

  return { status: "success" };
}
