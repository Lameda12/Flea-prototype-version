export const CATEGORIES = ["Cars", "Furniture", "Tech", "Free Stuff", "Others"] as const;
export type Category = (typeof CATEGORIES)[number];

export const NEIGHBOURHOODS = ["BGC", "Makati", "Pasig"] as const;
export type Neighbourhood = (typeof NEIGHBOURHOODS)[number];

export const CONDITIONS = ["New", "Like New", "Good", "Fair"] as const;
export type Condition = (typeof CONDITIONS)[number];

// Public shape of a listing — never includes seller_email.
export type Listing = {
  id: string;
  title: string;
  description: string | null;
  category: string;
  condition: string | null;
  price: number | null;
  is_free: boolean;
  neighbourhood: string;
  images: string[];
  seller_name: string;
  created_at: string;
};
