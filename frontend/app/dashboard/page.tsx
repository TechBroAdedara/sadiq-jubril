"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { getTokenRole, logout } from "@/lib/auth";

export default function DashboardPage() {
  const router = useRouter();
  const role = getTokenRole();
  const isAdmin = role === "admin";

  const cards = [
    { href: "/tickets", title: "Tickets", desc: "View and manage tickets" },
    { href: "/tickets/new", title: "Create Ticket", desc: "Open a new support request" },
    ...(isAdmin ? [{ href: "/admin", title: "Admin", desc: "Stats and assignments" }] : []),
  ];

  const handleLogout = () => {
    logout();
    router.push("/");
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Dashboard</h1>
        <button onClick={handleLogout} className="text-sm text-red-600 border border-red-600 px-3 py-1 rounded hover:bg-red-50">
          Logout
        </button>
      </div>
      <div className="grid md:grid-cols-3 gap-4">
        {cards.map((card) => (
          <Link key={card.href} href={card.href} className="bg-white border rounded p-4 shadow-sm hover:shadow-md">
            <h3 className="font-semibold">{card.title}</h3>
            <p className="text-slate-600 text-sm">{card.desc}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
