import { PackageSearchIcon } from "lucide-react";

export function EmptyState({
  message = "No listings found. Try a different search or filter.",
}: {
  message?: string;
}) {
  return (
    <div className="flex flex-col items-center gap-3 py-20 text-center text-stone-400">
      <PackageSearchIcon className="size-10" />
      <p className="max-w-[16rem] text-sm">{message}</p>
    </div>
  );
}
