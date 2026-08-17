"use client";

import { useEffect, useState, useTransition } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { SearchIcon } from "lucide-react";

import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { CATEGORIES, NEIGHBOURHOODS } from "@/lib/types";
import { cn } from "@/lib/utils";

export function Filters() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [, startTransition] = useTransition();

  const category = searchParams.get("category") ?? "All";
  const neighbourhood = searchParams.get("neighbourhood") ?? "All";
  const [q, setQ] = useState(searchParams.get("q") ?? "");

  function updateParams(updates: Record<string, string>) {
    const params = new URLSearchParams(searchParams.toString());
    for (const [key, value] of Object.entries(updates)) {
      if (!value || value === "All") params.delete(key);
      else params.set(key, value);
    }
    startTransition(() => {
      router.replace(params.size ? `${pathname}?${params.toString()}` : pathname);
    });
  }

  useEffect(() => {
    const currentQ = searchParams.get("q") ?? "";
    if (q === currentQ) return;
    const timeout = setTimeout(() => updateParams({ q }), 300);
    return () => clearTimeout(timeout);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [q]);

  return (
    <div className="flex flex-col gap-3">
      <div className="relative">
        <SearchIcon className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-stone-400" />
        <Input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search listings..."
          className="pl-9"
        />
      </div>

      <div className="flex items-center gap-2 overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {["All", ...CATEGORIES].map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => updateParams({ category: c })}
            className="shrink-0"
          >
            <Badge
              variant={category === c ? "default" : "outline"}
              className={cn(
                "cursor-pointer px-3 py-1 transition-colors",
                category !== c && "bg-white hover:bg-stone-50"
              )}
            >
              {c}
            </Badge>
          </button>
        ))}
      </div>

      <Select
        value={neighbourhood}
        onValueChange={(v) => updateParams({ neighbourhood: v })}
      >
        <SelectTrigger className="w-full">
          <SelectValue placeholder="Neighbourhood" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="All">All neighbourhoods</SelectItem>
          {NEIGHBOURHOODS.map((n) => (
            <SelectItem key={n} value={n}>
              {n}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}
