// app/(storefront)/layout.tsx
import Navbar from "@/components/Navbar";

export default function StorefrontLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Navbar />
      {children}
    </>
  );
}