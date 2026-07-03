"use client";
import { CartContext } from "@/context/CartContext";
import { ShoppingBag, Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useContext, useState } from "react";

const links = [
  { label: "collections", href: "/" },
  { label: "about", href: "/about" },
 
];

export default function Navbar() {
  const pathName = usePathname();
  const { cartCount } = useContext(CartContext) ?? { cartCount: 0 };
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div>
      <nav className="flex items-center justify-between py-5">
        {/* Desktop links */}
        <ul className="hidden md:flex gap-6 uppercase flex-1">
          {links.map((link) => (
            <li key={link.label}>
              <Link
                className={`text-sm ${pathName === link.href ? "border-b border-black pb-1" : ""}`}
                href={link.href}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Mobile hamburger */}
        <button
          className="md:hidden"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>

        {/* Logo */}
        <div className="flex-1 flex justify-center">
          <p className="uppercase">clarity</p>
        </div>

        {/* Cart */}
        <div className="flex-1 flex justify-end">
          <Link href="/cart" className="relative">
            <ShoppingBag size={18} strokeWidth={1.2} />
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-black text-white text-xs w-4 h-4 rounded-full flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </Link>
        </div>
      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden flex flex-col gap-4 pb-4 border-b border-gray-200">
          {links.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className={`uppercase text-sm ${pathName === link.href ? "border-b border-black pb-1 w-fit" : ""}`}
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}