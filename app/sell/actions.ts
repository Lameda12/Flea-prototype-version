"use server";

import { redirect } from "next/navigation";

import { createClient } from "@/lib/supabase/server";

export type CreateListingState = {
  status: "idle" | "error";
  message?: string;
};

export async function createListing(
  _prevState: CreateListingState,
  formData: FormData
): Promise<CreateListingState> {
  const title = String(formData.get("title") ?? "").trim();
  const description = String(formData.get("description") ?? "").trim();
  const category = String(formData.get("category") ?? "").trim();
  const condition = String(formData.get("condition") ?? "").trim();
  const neighbourhood = String(formData.get("neighbourhood") ?? "").trim();
  const isFree = formData.get("isFree") === "on";
  const priceRaw = String(formData.get("price") ?? "").trim();
  const sellerName = String(formData.get("sellerName") ?? "").trim();
  const sellerEmail = String(formData.get("sellerEmail") ?? "").trim();
  const files = formData
    .getAll("images")
    .filter((f): f is File => f instanceof File && f.size > 0);

  if (!title || !category || !neighbourhood || !sellerName || !sellerEmail) {
    return { status: "error", message: "Please fill in all required fields." };
  }
  if (!sellerEmail.includes("@")) {
    return { status: "error", message: "Enter a valid email address." };
  }

  let price: number | null = null;
  if (!isFree) {
    const parsed = Number(priceRaw);
    if (!priceRaw || Number.isNaN(parsed) || parsed < 0) {
      return { status: "error", message: "Enter a valid price, or mark it free." };
    }
    price = Math.round(parsed);
  }

  const supabase = await createClient();

  const imageUrls: string[] = [];
  for (const file of files.slice(0, 3)) {
    const ext = file.name.split(".").pop() || "jpg";
    const path = `${crypto.randomUUID()}.${ext}`;
    const { error: uploadError } = await supabase.storage
      .from("listing-images")
      .upload(path, file, { contentType: file.type || undefined });

    if (uploadError) {
      return {
        status: "error",
        message: "Could not upload one of your photos. Try again.",
      };
    }

    const { data } = supabase.storage.from("listing-images").getPublicUrl(path);
    imageUrls.push(data.publicUrl);
  }

  const { data: listing, error: insertError } = await supabase
    .from("listings")
    .insert({
      title,
      description: description || null,
      category,
      condition: condition || null,
      price,
      is_free: isFree,
      neighbourhood,
      images: imageUrls,
      seller_name: sellerName,
      seller_email: sellerEmail,
    })
    .select("id")
    .single();

  if (insertError || !listing) {
    return { status: "error", message: "Could not create your listing. Try again." };
  }

  redirect(`/listing/${listing.id}`);
}
