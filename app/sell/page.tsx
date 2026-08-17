import { SellForm } from "@/components/sell-form";

export const metadata = {
  title: "Sell — BGC Flea",
};

export default function SellPage() {
  return (
    <div className="mx-auto max-w-md px-4 py-6">
      <h1 className="mb-5 text-xl font-semibold text-stone-900">
        Post a listing
      </h1>
      <SellForm />
    </div>
  );
}
