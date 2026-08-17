import * as React from "react";

import { cn } from "@/lib/utils";

function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        "placeholder:text-stone-400 flex min-h-20 w-full rounded-xl border border-stone-200 bg-white px-3 py-2 text-sm shadow-sm transition-[color,box-shadow] outline-none disabled:cursor-not-allowed disabled:opacity-50",
        "focus-visible:border-emerald-500 focus-visible:ring-2 focus-visible:ring-emerald-500/30",
        "aria-invalid:border-red-500 aria-invalid:ring-red-500/30",
        className
      )}
      {...props}
    />
  );
}

export { Textarea };
