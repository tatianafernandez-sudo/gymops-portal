"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navigation = [
  { name: "Executive Dashboard", icon: "▦", href: "/" },
  { name: "Facility Tickets", icon: "🔧", href: "/facility-tickets" },
  { name: "Procurement", icon: "🛒", href: "/procurement" },
  { name: "Club Cleanliness", icon: "🧹", href: "/cleanliness" },
  { name: "Staffing", icon: "👥", href: "/staffing" },
  { name: "Revenue", icon: "$", href: "/revenue" },
  { name: "Member Complaints", icon: "💬", href: "/complaints" },
  { name: "Inventory Variances", icon: "📦", href: "/inventory" },
  { name: "Locations", icon: "📍", href: "/locations" },
  { name: "Reports", icon: "📊", href: "/reports" },
  { name: "Settings", icon: "⚙", href: "/settings" },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden min-h-screen w-72 shrink-0 flex-col bg-slate-950 px-5 py-6 text-white lg:flex">
      <div className="mb-10 px-2">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-blue-400">
          Multi-Club Operations
        </p>

        <h1 className="mt-2 text-2xl font-bold">GymOps Portal</h1>

        <p className="mt-2 text-sm text-slate-400">
          Executive Operations Center
        </p>
      </div>

      <nav className="space-y-1">
        {navigation.map((item) => {
          const isActive =
            item.href === "/"
              ? pathname === "/"
              : pathname.startsWith(item.href);

          return (
            <Link
              key={item.name}
              href={item.href}
              className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition ${
                isActive
                  ? "bg-blue-600 text-white"
                  : "text-slate-300 hover:bg-slate-800 hover:text-white"
              }`}
            >
              <span className="flex h-7 w-7 items-center justify-center text-base">
                {item.icon}
              </span>

              <span>{item.name}</span>
            </Link>
          );
        })}
      </nav>

      <div className="mt-auto rounded-2xl border border-slate-800 bg-slate-900 p-4">
        <p className="text-sm font-semibold">Executive Director</p>

        <p className="mt-1 text-xs text-slate-400">
          Access to all three locations
        </p>

        <div className="mt-4 space-y-2 text-xs text-slate-300">
          <p>Powerhouse Gym Miami</p>
          <p>Powerhouse Gym Fort Lauderdale</p>
          <p>Gold&apos;s Gym Daytona</p>
        </div>
      </div>
    </aside>
  );
}