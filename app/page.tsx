import { createClient } from "@/lib/supabase/server";
import { Filters } from "@/components/filters";
import { ListingCard } from "@/components/listing-card";
import { EmptyState } from "@/components/empty-state";
import type { Listing } from "@/lib/types";

export default async function HomePage({
  searchParams,
}: PageProps<"/">) {
  const params = await searchParams;
  const category = typeof params.category === "string" ? params.category : undefined;
  const neighbourhood =
    typeof params.neighbourhood === "string" ? params.neighbourhood : undefined;
  const q = typeof params.q === "string" ? params.q : undefined;

  const supabase = await createClient();

  let query = supabase
    .from("listings")
    .select(
      "id, title, description, category, condition, price, is_free, neighbourhood, images, seller_name, created_at"
    )
    .order("created_at", { ascending: false });

  if (category && category !== "All") {
    query = query.eq("category", category);
  }
  if (neighbourhood && neighbourhood !== "All") {
    query = query.eq("neighbourhood", neighbourhood);
  }
  if (q) {
    query = query.ilike("title", `%${q}%`);
  }

  const { data: listings, error } = await query;

  return (
    <div className="mx-auto max-w-md px-4 py-4">
      <Filters />

      {error ? (
        <EmptyState message="Something went wrong loading listings. Please try again." />
      ) : !listings || listings.length === 0 ? (
        <EmptyState />
      ) : (
        <div className="mt-4 grid grid-cols-2 gap-3">
          {listings.map((listing) => (
            <ListingCard key={listing.id} listing={listing as Listing} />
          ))}
        </div>
      )}
    </div>
  );
}
