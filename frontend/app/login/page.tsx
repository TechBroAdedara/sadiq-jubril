"use client";
import { useState, useEffect } from "react";
import { useMutation } from "@tanstack/react-query";
import { login } from "@/services/tickets";
import { useRouter } from "next/navigation";
import { isLoggedIn } from "@/lib/auth";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  useEffect(() => {
    if (isLoggedIn()) router.push("/dashboard");
  }, [router]);

  const mutation = useMutation({
    mutationFn: () => login({ email, password }),
    onSuccess: (data) => {
      if (typeof window !== "undefined") {
        localStorage.setItem("token", data.access_token);
      }
      router.push("/dashboard");
    }
  });

  return (
    <div className="max-w-md mx-auto bg-white p-6 rounded shadow">
      <h2 className="text-xl font-semibold mb-4">Login</h2>
      <div className="space-y-3">
        <input className="w-full border p-2 rounded" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
        <input className="w-full border p-2 rounded" placeholder="Password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
        <button className="w-full bg-primary text-white py-2 rounded" onClick={() => mutation.mutate()} disabled={mutation.isPending}>
          {mutation.isPending ? "Logging in..." : "Login"}
        </button>
        {mutation.isError && <p className="text-red-600 text-sm">Login failed</p>}
      </div>
    </div>
  );
}
