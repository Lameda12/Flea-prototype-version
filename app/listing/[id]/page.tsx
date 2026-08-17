import Image from "next/image";
import { notFound } from "next/navigation";
import { formatDistanceToNowStrict } from "date-fns";
import { ImageOffIcon } from "lucide-react";

import { createClient } from "@/lib/supabase/server";
import { Badge } from "@/components/ui/badge";
import { InterestDialog } from "@/components/interest-dialog";
import { formatPrice } from "@/lib/format";

export default async function ListingPage({
  params,
}: PageProps<"/listing/[id]">) {
  const { id } = await params;
  const supabase = await createClient();

  const { data: listing } = await supabase
    .from("listings")
    .select(
      "id, title, description, category, condition, price, is_free, neighbourhood, images, seller_name, created_at"
    )
    .eq("id", id)
    .single();

  if (!listing) {
    notFound();
  }

  const images = listing.images ?? [];

  return (
    <div className="mx-auto max-w-md px-4 py-4">
      <div className="flex flex-col gap-2">
        {images.length > 0 ? (
          images.map((src: string, i: number) => (
            <div
              key={src + i}
              className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-stone-100"
            >
              <Image
                src={src}
                alt={`${listing.title} photo ${i + 1}`}
                fill
                sizes="448px"
                priority={i === 0}
                className="object-cover"
              />
            </div>
          ))
        ) : (
          <div className="flex aspect-[4/3] w-full items-center justify-center rounded-2xl bg-stone-100 text-stone-300">
            <ImageOffIcon className="size-10" />
          </div>
        )}
      </div>

      <div className="mt-4 flex flex-col gap-3">
        <div className="flex items-start justify-between gap-3">
          <h1 className="text-xl font-semibold text-stone-900">{listing.title}</h1>
          {listing.is_free && <Badge variant="free">FREE</Badge>}
        </div>

        <p className="text-2xl font-bold text-emerald-700">
          {formatPrice(listing.price, listing.is_free)}
        </p>

        <div className="flex flex-wrap items-center gap-2 text-sm text-stone-500">
          <Badge variant="secondary">{listing.category}</Badge>
          {listing.condition && <Badge variant="outline">{listing.condition}</Badge>}
          <span>{listing.neighbourhood}</span>
          <span>·</span>
          <span>
            {formatDistanceToNowStrict(new Date(listing.created_at), {
              addSuffix: true,
            })}
          </span>
        </div>

        {listing.description && (
          <p className="whitespace-pre-wrap text-sm leading-relaxed text-stone-700">
            {listing.description}
          </p>
        )}

        <p className="text-sm text-stone-500">
          Posted by <span className="font-medium text-stone-700">{listing.seller_name}</span>
        </p>

        <div className="mt-2">
          <InterestDialog listingId={listing.id} />
        </div>
      </div>
    </div>
  );
}
