"use client";
import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { register } from "@/services/tickets";
import { useRouter } from "next/navigation";
import { Role } from "@/types";
import { getApiErrorMessage } from "@/services/api";

export default function RegisterPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<Role>("user");

  const mutation = useMutation({
    mutationFn: () => register({ name, email, password, role }),
    onSuccess: () => router.push("/login")
  });

  return (
    <div className="max-w-md mx-auto bg-white p-6 rounded shadow">
      <h2 className="text-xl font-semibold mb-4">Create account</h2>
      <div className="space-y-3">
        <input className="w-full border p-2 rounded" placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} />
        <input className="w-full border p-2 rounded" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
        <input className="w-full border p-2 rounded" placeholder="Password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
        <label className="block space-y-1">
          <span className="text-sm font-medium text-slate-700">Account type</span>
          <select className="w-full border p-2 rounded" value={role} onChange={(e) => setRole(e.target.value as Role)}>
            <option value="user">User</option>
            <option value="agent">Agent</option>
            <option value="admin">Admin</option>
          </select>
        </label>
        <button className="w-full bg-primary text-white py-2 rounded" onClick={() => mutation.mutate()} disabled={mutation.isPending}>
          {mutation.isPending ? "Registering..." : "Register"}
        </button>
        {mutation.isError && (
          <p className="text-red-600 text-sm">{getApiErrorMessage(mutation.error, "Registration failed")}</p>
        )}
      </div>
    </div>
  );
}
