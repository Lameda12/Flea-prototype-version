import "dotenv/config";

import { createAdminClient } from "../lib/supabase/admin";
import seedData from "../data/seed.json";

type SeedListing = {
  title: string;
  description: string;
  category: string;
  condition: string;
  price: number | null;
  is_free: boolean;
  neighbourhood: string;
  images: string[];
  seller_name: string;
  seller_email: string;
  hoursAgo: number;
};

async function main() {
  const supabase = createAdminClient();

  const rows = (seedData as SeedListing[]).map(
    ({ hoursAgo, ...listing }) => ({
      ...listing,
      created_at: new Date(Date.now() - hoursAgo * 60 * 60 * 1000).toISOString(),
    })
  );

  const { data, error } = await supabase
    .from("listings")
    .insert(rows)
    .select("id");

  if (error) {
    console.error("Seed failed:", error.message);
    process.exit(1);
  }

  console.log(`Seeded ${data?.length ?? 0} listings.`);
}

main();
