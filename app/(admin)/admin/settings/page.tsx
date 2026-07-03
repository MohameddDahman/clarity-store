"use client";

import { api } from "@/convex/_generated/api";
import { useMutation, useQuery } from "convex/react";
import { useState } from "react";

export default function AdminSettings() {
  const settings = useQuery(api.settings.getSettings);
  const updateShippingPrice = useMutation(api.settings.updateShippingPrice);

  const [saved, setSaved] = useState(false);
  const [shippingPrice, setShippingPrice] = useState<string | null>(null);

  if (settings === undefined) {
    return <p>Loading...</p>;
  }

  const currentValue = shippingPrice ?? settings?.shippingPrice.toString() ?? "";

  async function handleSave() {
    await updateShippingPrice({ shippingPrice: Number(currentValue) });
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  }

  return (
    <div>
      <h1 className="text-3xl text-gray-800 mb-8">Settings</h1>

      <div className="max-w-md flex flex-col gap-4">
        <label className="text-xs uppercase text-gray-400">Shipping Price</label>
        <input
          type="number"
          step="0.01"
          value={currentValue}
          onChange={(e) => setShippingPrice(e.target.value)}
          className="w-full py-2 px-2 bg-gray-100 border-b focus:outline-none focus:border-b-blue-500"
        />

        <button
          onClick={handleSave}
          className="bg-[#5c4a32] text-white py-4 uppercase tracking-widest hover:bg-[#4a3a28] transition-colors"
        >
          {saved ? "Saved!" : "Save Changes"}
        </button>
      </div>
    </div>
  );
}