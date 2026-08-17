import Image from "next/image";
import Link from "next/link";
import { formatDistanceToNowStrict } from "date-fns";
import { ImageOffIcon } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { formatPrice } from "@/lib/format";
import type { Listing } from "@/lib/types";

export function ListingCard({ listing }: { listing: Listing }) {
  const image = listing.images?.[0];

  return (
    <Link
      href={`/listing/${listing.id}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md"
    >
      <div className="relative aspect-square w-full overflow-hidden bg-stone-100">
        {image ? (
          <Image
            src={image}
            alt={listing.title}
            fill
            sizes="(max-width: 448px) 50vw, 224px"
            className="object-cover transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-stone-300">
            <ImageOffIcon className="size-8" />
          </div>
        )}
        {listing.is_free && (
          <Badge variant="free" className="absolute left-2 top-2 shadow-sm">
            FREE
          </Badge>
        )}
      </div>
      <div className="flex flex-col gap-1 p-3">
        <p className="line-clamp-1 text-sm font-medium text-stone-900">
          {listing.title}
        </p>
        <p className="text-sm font-semibold text-emerald-700">
          {formatPrice(listing.price, listing.is_free)}
        </p>
        <div className="flex items-center justify-between text-xs text-stone-400">
          <span>{listing.neighbourhood}</span>
          <span>
            {formatDistanceToNowStrict(new Date(listing.created_at), {
              addSuffix: true,
            })}
          </span>
        </div>
      </div>
    </Link>
  );
}
