"use client";

import { useActionState, useEffect, useRef, useState } from "react";
import { useFormStatus } from "react-dom";
import { ImageUpIcon, XIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { CATEGORIES, CONDITIONS, NEIGHBOURHOODS } from "@/lib/types";
import { createListing, type CreateListingState } from "@/app/sell/actions";

const initialState: CreateListingState = { status: "idle" };
const MAX_IMAGES = 3;

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" size="lg" disabled={pending} className="w-full">
      {pending ? "Posting..." : "Post listing"}
    </Button>
  );
}

export function SellForm() {
  const [state, formAction] = useActionState(createListing, initialState);
  const [isFree, setIsFree] = useState(false);
  const [category, setCategory] = useState("");
  const [condition, setCondition] = useState("");
  const [neighbourhood, setNeighbourhood] = useState("");
  const [previews, setPreviews] = useState<string[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [files, setFiles] = useState<File[]>([]);

  useEffect(() => {
    return () => previews.forEach((url) => URL.revokeObjectURL(url));
  }, [previews]);

  function syncInputFiles(nextFiles: File[]) {
    if (!fileInputRef.current) return;
    const dataTransfer = new DataTransfer();
    nextFiles.forEach((f) => dataTransfer.items.add(f));
    fileInputRef.current.files = dataTransfer.files;
  }

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const incoming = Array.from(e.target.files ?? []);
    const combined = [...files, ...incoming].slice(0, MAX_IMAGES);
    setFiles(combined);
    previews.forEach((url) => URL.revokeObjectURL(url));
    setPreviews(combined.map((f) => URL.createObjectURL(f)));
    syncInputFiles(combined);
  }

  function removeImage(index: number) {
    const nextFiles = files.filter((_, i) => i !== index);
    setFiles(nextFiles);
    URL.revokeObjectURL(previews[index]);
    setPreviews(previews.filter((_, i) => i !== index));
    syncInputFiles(nextFiles);
  }

  return (
    <form action={formAction} className="flex flex-col gap-5">
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="title">Title</Label>
        <Input id="title" name="title" required placeholder="IKEA sofa, barely used" />
      </div>

      <div className="flex flex-col gap-1.5">
        <Label htmlFor="description">Description</Label>
        <Textarea
          id="description"
          name="description"
          placeholder="Condition, dimensions, why you're selling..."
          rows={4}
        />
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="flex flex-col gap-1.5">
          <Label>Category</Label>
          <Select value={category} onValueChange={setCategory} required>
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Select" />
            </SelectTrigger>
            <SelectContent>
              {CATEGORIES.map((c) => (
                <SelectItem key={c} value={c}>
                  {c}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <input type="hidden" name="category" value={category} />
        </div>

        <div className="flex flex-col gap-1.5">
          <Label>Condition</Label>
          <Select value={condition} onValueChange={setCondition}>
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Select" />
            </SelectTrigger>
            <SelectContent>
              {CONDITIONS.map((c) => (
                <SelectItem key={c} value={c}>
                  {c}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <input type="hidden" name="condition" value={condition} />
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <Label>Neighbourhood</Label>
        <Select value={neighbourhood} onValueChange={setNeighbourhood} required>
          <SelectTrigger className="w-full">
            <SelectValue placeholder="Select" />
          </SelectTrigger>
          <SelectContent>
            {NEIGHBOURHOODS.map((n) => (
              <SelectItem key={n} value={n}>
                {n}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <input type="hidden" name="neighbourhood" value={neighbourhood} />
      </div>

      <div className="flex items-center justify-between rounded-xl border border-stone-200 bg-white px-3 py-2.5">
        <Label htmlFor="isFree" className="cursor-pointer">
          Give it away for free
        </Label>
        <Switch id="isFree" checked={isFree} onCheckedChange={setIsFree} />
        <input type="hidden" name="isFree" value={isFree ? "on" : ""} />
      </div>

      {!isFree && (
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="price">Price (PHP)</Label>
          <Input id="price" name="price" type="number" min={0} step={1} placeholder="1500" />
        </div>
      )}

      <div className="flex flex-col gap-1.5">
        <Label>Photos (up to {MAX_IMAGES})</Label>
        <div className="grid grid-cols-3 gap-2">
          {previews.map((src, i) => (
            <div key={src} className="relative aspect-square overflow-hidden rounded-xl bg-stone-100">
              {/* eslint-disable-next-line @next/next/no-img-element -- local blob: preview, next/image can't load it */}
              <img src={src} alt="" className="h-full w-full object-cover" />
              <button
                type="button"
                onClick={() => removeImage(i)}
                className="absolute right-1 top-1 rounded-full bg-black/60 p-1 text-white"
              >
                <XIcon className="size-3" />
              </button>
            </div>
          ))}
          {previews.length < MAX_IMAGES && (
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="flex aspect-square flex-col items-center justify-center gap-1 rounded-xl border border-dashed border-stone-300 text-stone-400 hover:bg-stone-50"
            >
              <ImageUpIcon className="size-5" />
              <span className="text-xs">Add</span>
            </button>
          )}
        </div>
        <input
          ref={fileInputRef}
          type="file"
          name="images"
          accept="image/*"
          multiple
          className="hidden"
          onChange={handleFileChange}
        />
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="sellerName">Your first name</Label>
          <Input id="sellerName" name="sellerName" required placeholder="Alex" />
        </div>
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="sellerEmail">Your email</Label>
          <Input
            id="sellerEmail"
            name="sellerEmail"
            type="email"
            required
            placeholder="you@example.com"
          />
        </div>
      </div>

      {state.status === "error" && (
        <p className="text-sm text-red-600">{state.message}</p>
      )}

      <SubmitButton />
    </form>
  );
}
