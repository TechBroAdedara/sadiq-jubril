"use client";
import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { createTicket } from "@/services/tickets";
import { useRouter } from "next/navigation";

export default function NewTicketPage() {
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState("MEDIUM");

  const mutation = useMutation({
    mutationFn: () => createTicket({ title, description, priority }),
    onSuccess: (data) => router.push("/tickets/")
  });

  return (
    <div className="max-w-2xl bg-white p-6 rounded shadow space-y-4">
      <h1 className="text-2xl font-bold">Create Ticket</h1>
      <input className="w-full border p-2 rounded" placeholder="Title" value={title} onChange={(e) => setTitle(e.target.value)} />
      <textarea className="w-full border p-2 rounded" rows={6} placeholder="Describe the issue" value={description} onChange={(e) => setDescription(e.target.value)} />
      <div className="space-x-2">
        <label className="font-semibold">Priority</label>
        <select className="border p-2 rounded" value={priority} onChange={(e) => setPriority(e.target.value)}>
          {[ 'LOW','MEDIUM','HIGH','CRITICAL'].map((p) => (
            <option key={p} value={p}>{p}</option>
          ))}
        </select>
      </div>
      <button className="bg-primary text-white px-4 py-2 rounded" onClick={() => mutation.mutate()} disabled={mutation.isPending}>
        {mutation.isPending ? "Saving..." : "Submit"}
      </button>
    </div>
  );
}
