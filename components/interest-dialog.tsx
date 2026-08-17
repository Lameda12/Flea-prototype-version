"use client";

import { useActionState, useEffect, useState } from "react";
import { useFormStatus } from "react-dom";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { expressInterest, type ExpressInterestState } from "@/app/listing/[id]/actions";

const initialState: ExpressInterestState = { status: "idle" };

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full">
      {pending ? "Sending..." : "Send"}
    </Button>
  );
}

export function InterestDialog({ listingId }: { listingId: string }) {
  const [open, setOpen] = useState(false);
  const [state, formAction] = useActionState(expressInterest, initialState);

  useEffect(() => {
    if (state.status === "success") {
      const timeout = setTimeout(() => setOpen(false), 2000);
      return () => clearTimeout(timeout);
    }
  }, [state.status]);

  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        setOpen(next);
      }}
    >
      <DialogTrigger asChild>
        <Button size="lg" className="w-full">
          I want this
        </Button>
      </DialogTrigger>
      <DialogContent>
        {state.status === "success" ? (
          <div className="py-6 text-center">
            <DialogTitle className="mb-2">Sent!</DialogTitle>
            <p className="text-sm text-stone-500">
              Sent, the seller has your email.
            </p>
          </div>
        ) : (
          <form action={formAction} className="flex flex-col gap-4">
            <DialogHeader>
              <DialogTitle>I want this</DialogTitle>
              <DialogDescription>
                Share your email so the seller can reach you.
              </DialogDescription>
            </DialogHeader>

            <input type="hidden" name="listingId" value={listingId} />

            <div className="flex flex-col gap-1.5">
              <Label htmlFor="buyerEmail">Your email</Label>
              <Input
                id="buyerEmail"
                name="buyerEmail"
                type="email"
                required
                placeholder="you@example.com"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <Label htmlFor="message">Message (optional)</Label>
              <Textarea
                id="message"
                name="message"
                placeholder="Is this still available?"
              />
            </div>

            {state.status === "error" && (
              <p className="text-sm text-red-600">{state.message}</p>
            )}

            <DialogFooter>
              <SubmitButton />
            </DialogFooter>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}
