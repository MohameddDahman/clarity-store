"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    { label: "Dashboard", href: "/admin" },
    { label: "Products", href: "/admin/products" },
    { label: "Orders", href: "/admin/orders" },
    { label: "Settings", href: "/admin/settings" },
  ];

  return (
    <div className="min-h-screen">
      {/* Mobile top bar */}
      <div className="md:hidden flex items-center justify-between px-6 py-4 border-b border-gray-200">
        <p className="text-sm uppercase tracking-widest text-gray-800">
          Clarity Admin
        </p>
        <button onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden flex flex-col gap-4 px-6 py-4 border-b border-gray-200 bg-white">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className={`text-sm uppercase tracking-widest transition-colors ${
                pathname === link.href
                  ? "text-gray-800"
                  : "text-gray-400 hover:text-gray-800"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>
      )}

      <div className="flex">
        {/* Desktop Sidebar */}
        <aside className="hidden md:flex w-64 border-r border-gray-200 p-8 flex-col gap-8 fixed h-screen">
          <p className="text-xl uppercase tracking-widest text-gray-800">
            Clarity Admin
          </p>
          <nav className="flex flex-col gap-4">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm uppercase tracking-widest transition-colors ${
                  pathname === link.href
                    ? "text-gray-800"
                    : "text-gray-400 hover:text-gray-800"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </aside>

        {/* Main content */}
        <main className="w-full md:ml-64 p-6 md:p-12">{children}</main>
      </div>
    </div>
  );
}