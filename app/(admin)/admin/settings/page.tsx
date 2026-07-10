"use client";

import { api } from "@/convex/_generated/api";
import { useMutation, useQuery } from "convex/react";
import { useState } from "react";

const governorates = [
  "cairo", "alexandria", "giza", "qalyubia", "port_said", "suez",
  "dakahlia", "sharqia", "gharbia", "monufia", "beheira", "kafr_el_sheikh",
  "damietta", "ismailia", "faiyum", "beni_suef", "minya", "asyut",
  "sohag", "qena", "luxor", "aswan", "red_sea", "new_valley",
  "matrouh", "north_sinai", "south_sinai",
];

export default function AdminSettings() {
  const settings = useQuery(api.settings.getSettings);
  const updateShippingRates = useMutation(api.settings.updateShippingRates);
  const [saved, setSaved] = useState(false);
  const [rates, setRates] = useState<Record<string, number>>({});

  const currentRates = settings?.shippingRates ?? [];

  function getRate(governorate: string) {
    if (rates[governorate] !== undefined) return rates[governorate];
    const found = currentRates.find((r) => r.governorate === governorate);
    return found?.price ?? 0;
  }

  function handleChange(governorate: string, value: string) {
    setRates((prev) => ({
      ...prev,
      [governorate]: Number(value),
    }));
  }

  async function handleSave() {
    const merged = governorates.map((gov) => ({
      governorate: gov,
      price: getRate(gov),
    }));
    await updateShippingRates({ shippingRates: merged });
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  }

  return (
    <div className="px-4 md:px-0">
      <h1 className="text-2xl md:text-3xl text-gray-800 mb-6 md:mb-8">
        Shipping Settings
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-8 max-w-2xl">
        {governorates.map((gov) => (
          <div key={gov} className="flex items-center gap-3">
            <label className="text-xs uppercase tracking-widest text-gray-500 w-32 flex-shrink-0 capitalize">
              {gov.replace(/_/g, " ")}
            </label>
            <div className="flex items-center gap-2 flex-1">
              <span className="text-xs text-gray-400 flex-shrink-0">L.E</span>
              <input
                type="number"
                value={getRate(gov)}
                onChange={(e) => handleChange(gov, e.target.value)}
                className="w-full py-1 px-2 bg-gray-100 border-b focus:outline-none focus:border-b-blue-500 text-sm"
              />
            </div>
          </div>
        ))}
      </div>

      <button
        onClick={handleSave}
        className="w-full md:w-auto bg-[#5c4a32] text-white py-4 px-8 uppercase tracking-widest hover:bg-[#4a3a28] transition-colors text-sm"
      >
        {saved ? "Saved!" : "Save Changes"}
      </button>
    </div>
  );
}