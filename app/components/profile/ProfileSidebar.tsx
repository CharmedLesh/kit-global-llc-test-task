"use client";

import Link from "next/link";

const items = [
  { key: "profile", label: "Profile", href: "/profile" },
  { key: "settings", label: "Settings", href: "/profile/settings" },
] as const;

export function ProfileSidebar({ active }: { active: "profile" | "settings" }) {
  return (
    <nav className="w-full md:w-56 shrink-0">
      <ul className="flex md:flex-col gap-1 bg-white rounded-xl border border-gray-200 p-2">
        {items.map((item) => (
          <li key={item.key}>
            <Link
              href={item.href}
              className={`block px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                active === item.key
                  ? "bg-blue-50 text-blue-700"
                  : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
              }`}
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
