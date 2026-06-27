import Link from "next/link";

export default function Home() {
  return (
    <main className="space-y-6">
      <h1 className="text-3xl font-bold">Ticketing System</h1>
      <p className="text-slate-600">Create and track support tickets with ease.</p>
      <div className="flex gap-3">
        <Link href="/login" className="bg-primary text-white px-4 py-2 rounded">Login</Link>
        <Link href="/register" className="border border-primary text-primary px-4 py-2 rounded">Register</Link>
      </div>
    </main>
  );
}
