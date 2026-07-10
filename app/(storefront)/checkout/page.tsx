"use client";
import { CartContext } from "@/context/CartContext";
import { api } from "@/convex/_generated/api";
import { Id } from "@/convex/_generated/dataModel";
import { useMutation, useQuery } from "convex/react";
import { useContext, useState } from "react";
import { useForm } from "react-hook-form";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function Checkout() {
  type FormData = {
    firstName: string;
    lastName: string;
    address: string;
    customerPhone: string;
    city: string;
    governorate: string;
    postalCode?: string;
  };

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({ mode: "onSubmit" });
  const createOrder = useMutation(api.orders.createOrder);
  const { cart, totalPrice } = useContext(CartContext) ?? {
    cart: [],
    totalPrice: 0,
  };
  const router = useRouter();

  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");
  const settings = useQuery(api.settings.getSettings);

  // get shipping price based on selected governorate
  const [selectedGovernorate, setSelectedGovernorate] = useState("");

  const shippingPrice =
    settings?.shippingRates?.find((r) => r.governorate === selectedGovernorate)
      ?.price ?? 0;

  const grandTotal = totalPrice + shippingPrice;
  // Redirect if cart is empty
  if (cart.length === 0) {
    router.push("/");
    return null;
  }

  async function onSubmit(data: FormData) {
    setStatus("loading");
    try {
      await createOrder({
        firstName: data.firstName,
        lastName: data.lastName,
        customerPhone: data.customerPhone,
        shippingAddress: `${data.address}, ${data.city}, ${data.governorate}`,
        items: cart.map((item) => ({
          productId: item._id as Id<"products">,
          name: item.name,
          price: item.price,
          quantity: item.quantity,
          imageUrl: item.imageUrl,
        })),
        totalPrice: grandTotal,
      });
      setStatus("success");
    } catch (error) {
      console.error(error);
      setStatus("error");
    }
  }

  return (
    <div className="px-4 md:px-0">
      <h1 className="mt-8 md:mt-12 text-4xl md:text-7xl text-center text-gray-700">
        Checkout
      </h1>

      {status === "success" && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 px-4">
          <div className="bg-white p-8 md:p-10 rounded-lg flex flex-col items-center gap-4 max-w-sm w-full text-center">
            <p className="text-xl md:text-2xl text-gray-700">
              Order placed successfully!
            </p>
            <p className="text-sm text-gray-400">
              We&apos;ll contact you shortly to confirm your order.
            </p>
            <button
              onClick={() => {
                setStatus("idle");
                router.push("/");
              }}
              className="mt-4 bg-[#5c4a32] text-white px-8 py-3 text-xs uppercase tracking-widest"
            >
              Close
            </button>
          </div>
        </div>
      )}

      <div className="mt-8 md:mt-12 flex flex-col md:flex-row gap-8 md:gap-12">
        {/* Left side - Form */}
        <div className="w-full md:w-3/4">
          <p className="uppercase mb-6 md:mb-10">shipping address</p>
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="flex flex-col gap-5"
          >
            {/* First + Last Name */}
            <div className="flex flex-col md:flex-row gap-4">
              <div className="w-full md:w-1/2 flex flex-col gap-1">
                <label className="uppercase text-sm">first name</label>
                <input
                  {...register("firstName", {
                    required: "First name is required",
                  })}
                  className={`w-full py-1 px-2 bg-gray-100 border-b focus:outline-none ${errors.firstName ? "border-b-red-500" : "focus:border-b-blue-500"}`}
                />
                {errors.firstName && (
                  <p className="text-red-500 text-xs">
                    {errors.firstName.message}
                  </p>
                )}
              </div>
              <div className="w-full md:w-1/2 flex flex-col gap-1">
                <label className="uppercase text-sm">last name</label>
                <input
                  {...register("lastName", {
                    required: "Last name is required",
                  })}
                  className={`w-full py-1 px-2 bg-gray-100 border-b focus:outline-none ${errors.lastName ? "border-b-red-500" : "focus:border-b-blue-500"}`}
                />
                {errors.lastName && (
                  <p className="text-red-500 text-xs">
                    {errors.lastName.message}
                  </p>
                )}
              </div>
            </div>

            {/* Phone */}
            <div className="flex flex-col gap-1">
              <label className="text-sm">Phone number</label>
              <input
                {...register("customerPhone", {
                  required: "Phone number is required",
                  pattern: {
                    value: /^[0-9]{10,15}$/,
                    message: "Enter a valid phone number",
                  },
                })}
                className={`w-full py-1 px-2 bg-gray-100 border-b focus:outline-none ${errors.customerPhone ? "border-b-red-500" : "focus:border-b-blue-500"}`}
              />
              {errors.customerPhone && (
                <p className="text-red-500 text-xs">
                  {errors.customerPhone.message}
                </p>
              )}
            </div>

            {/* Address */}
            <div className="flex flex-col gap-1">
              <label className="text-sm">Address</label>
              <input
                {...register("address", { required: "Address is required" })}
                className={`w-full py-1 px-2 bg-gray-100 border-b focus:outline-none ${errors.address ? "border-b-red-500" : "focus:border-b-blue-500"}`}
              />
              {errors.address && (
                <p className="text-red-500 text-xs">{errors.address.message}</p>
              )}
            </div>

            {/* Governorate + City + Postal */}
            <div className="flex flex-col md:flex-row items-start gap-4">
              <div className="flex flex-col w-full md:w-1/2 gap-1">
                <label className="text-xs uppercase text-gray-400">
                  Governorate
                </label>
                <select
                  {...register("governorate", {
                    required: "Please select a governorate",
                  })}
                  className={`bg-gray-100 border-b focus:outline-none py-2 px-1 cursor-pointer ${errors.governorate ? "border-b-red-500" : "focus:border-b-blue-500"}`}
                  defaultValue=""
                   onChange={(e) => setSelectedGovernorate(e.target.value)}
                >
                  <option value="" disabled>
                    Select Governorate
                  </option>
                  <option value="cairo">Cairo</option>
                  <option value="alexandria">Alexandria</option>
                  <option value="giza">Giza</option>
                  <option value="qalyubia">Qalyubia</option>
                  <option value="port_said">Port Said</option>
                  <option value="suez">Suez</option>
                  <option value="dakahlia">Dakahlia</option>
                  <option value="sharqia">Sharqia</option>
                  <option value="gharbia">Gharbia</option>
                  <option value="monufia">Monufia</option>
                  <option value="beheira">Beheira</option>
                  <option value="kafr_el_sheikh">Kafr El Sheikh</option>
                  <option value="damietta">Damietta</option>
                  <option value="ismailia">Ismailia</option>
                  <option value="faiyum">Faiyum</option>
                  <option value="beni_suef">Beni Suef</option>
                  <option value="minya">Minya</option>
                  <option value="asyut">Asyut</option>
                  <option value="sohag">Sohag</option>
                  <option value="qena">Qena</option>
                  <option value="luxor">Luxor</option>
                  <option value="aswan">Aswan</option>
                  <option value="red_sea">Red Sea</option>
                  <option value="new_valley">New Valley</option>
                  <option value="matrouh">Matrouh</option>
                  <option value="north_sinai">North Sinai</option>
                  <option value="south_sinai">South Sinai</option>
                </select>
                {errors.governorate && (
                  <p className="text-red-500 text-xs">
                    {errors.governorate.message}
                  </p>
                )}
              </div>

              <div className="flex flex-col w-full md:w-1/4 gap-1">
                <label className="text-xs uppercase text-gray-400">City</label>
                <input
                  {...register("city", { required: "City is required" })}
                  className={`bg-gray-100 border-b focus:outline-none py-2 px-1 ${errors.city ? "border-b-red-500" : "focus:border-b-blue-500"}`}
                />
                {errors.city && (
                  <p className="text-red-500 text-xs">{errors.city.message}</p>
                )}
              </div>

              <div className="flex flex-col w-full md:w-1/4 gap-1">
                <label className="text-xs uppercase text-gray-400">
                  Postal Code (optional)
                </label>
                <input
                  {...register("postalCode")}
                  className="bg-gray-100 border-b focus:outline-none focus:border-b-blue-500 py-2 px-1"
                />
              </div>
            </div>

            {status === "error" && (
              <p className="text-red-500 text-sm">
                Something went wrong. Please try again.
              </p>
            )}

            {/* Submit button inside the form this time */}
            <div className="md:hidden">
              <button
                type="submit"
                disabled={status === "loading"}
                className="w-full bg-[#5c4a32] text-white py-4 uppercase tracking-widest disabled:opacity-50 text-xs mt-4"
              >
                {status === "loading"
                  ? "Placing order..."
                  : "Complete Purchase"}
              </button>
            </div>
          </form>
        </div>

        {/* Right side - Order Summary */}
        <div className="w-full md:w-1/4">
          <div className="bg-gray-50 p-6 md:p-8 flex flex-col gap-6 md:sticky md:top-12">
            <h2 className="uppercase text-sm tracking-widest text-gray-700">
              Order Summary
            </h2>

            <div className="flex flex-col gap-4">
              {cart.map((item) => (
                <div key={item._id} className="flex gap-3">
                  <div className="w-16 h-16 relative bg-white flex-shrink-0">
                    <Image
                      src={item.imageUrl}
                      alt={item.name}
                      fill
                      className="object-contain p-2"
                    />
                  </div>
                  <div className="flex flex-col">
                    <p className="text-sm text-gray-700">{item.name}</p>
                    <p className="text-xs text-gray-400 uppercase">
                      {item.subtitle}
                    </p>
                    <p className="text-sm text-gray-600 mt-1">
                      L.E {(item.price * item.quantity).toLocaleString()}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="border-t border-gray-200" />

            <div className="flex flex-col gap-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-500">Subtotal</span>
                <span className="text-gray-700">
                  L.E {totalPrice.toLocaleString()}
                </span>
              </div>
            <div className="flex justify-between">
  <span className="text-gray-500">Shipping</span>
  <span className="text-gray-700">
    {selectedGovernorate
      ? shippingPrice === 0
        ? "Free"
        : `L.E ${shippingPrice.toLocaleString()}`
      : "Select governorate"}
  </span>
</div>
            </div>

            <div className="border-t border-gray-200" />

            <div className="flex justify-between items-center">
              <span className="text-lg text-gray-700">Total</span>
              <span className="text-xl md:text-2xl text-gray-700">
                L.E {grandTotal.toLocaleString()}
              </span>
            </div>

            {/* Desktop submit button inside order summary */}
            <button
              type="submit"
              form="checkout-form"
              onClick={handleSubmit(onSubmit)}
              disabled={status === "loading"}
              className="w-full bg-[#5c4a32] text-white py-4 uppercase tracking-widest disabled:opacity-50 text-xs hidden md:block"
            >
              {status === "loading" ? "Placing order..." : "Complete Purchase"}
            </button>

            <p className="text-center text-xs text-gray-400">
              End-to-end encryption
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
