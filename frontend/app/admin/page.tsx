"use client";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { fetchStats, fetchTickets, fetchUsers, assignTicket } from "@/services/tickets";
import StatusBadge from "@/components/StatusBadge";
import { Ticket } from "@/types";
import { useState } from "react";

export default function AdminPage() {
  const queryClient = useQueryClient();
  const [assignments, setAssignments] = useState<Record<number, number>>({});

  const { data: stats, isLoading: statsLoading } = useQuery({ queryKey: ["admin-stats"], queryFn: fetchStats });
  const { data: ticketsData, isLoading: ticketsLoading } = useQuery({ queryKey: ["admin-tickets"], queryFn: () => fetchTickets() });
  const { data: agents } = useQuery({ queryKey: ["admin-agents"], queryFn: () => fetchUsers("agent") });

  const assignMutation = useMutation({
    mutationFn: ({ ticketId, agentId }: { ticketId: number; agentId: number }) => assignTicket(ticketId, agentId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-tickets"] });
      queryClient.invalidateQueries({ queryKey: ["admin-stats"] });
    },
  });

  const tickets: Ticket[] = ticketsData?.items ?? [];
  const agentOptions: { id: number; name: string }[] = agents ?? [];

  const handleAssign = (ticketId: number) => {
    const agentId = assignments[ticketId];
    if (agentId) {
      assignMutation.mutate({ ticketId, agentId });
      setAssignments((prev) => {
        const next = { ...prev };
        delete next[ticketId];
        return next;
      });
    }
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Admin Overview</h1>

      {/* Stats */}
      {statsLoading ? (
        <p>Loading stats...</p>
      ) : (
        <div className="grid md:grid-cols-3 gap-3">
          {stats && Object.entries(stats).map(([key, value]) => (
            <div key={key} className="bg-white p-4 rounded shadow text-center">
              <div className="text-sm uppercase text-slate-500">{key.replace("_", " ")}</div>
              <div className="text-3xl font-bold">{value as any}</div>
            </div>
          ))}
        </div>
      )}

      {/* Ticket Management */}
      <div className="bg-white rounded shadow">
        <div className="p-4 border-b">
          <h2 className="text-xl font-semibold">All Tickets</h2>
        </div>
        {ticketsLoading ? (
          <p className="p-4">Loading tickets...</p>
        ) : tickets.length === 0 ? (
          <p className="p-4 text-slate-500">No tickets found.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-slate-50 text-left">
                <tr>
                  <th className="p-3 font-semibold">ID</th>
                  <th className="p-3 font-semibold">Title</th>
                  <th className="p-3 font-semibold">Status</th>
                  <th className="p-3 font-semibold">Priority</th>
                  <th className="p-3 font-semibold">Assigned To</th>
                  <th className="p-3 font-semibold">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {tickets.map((ticket) => (
                  <tr key={ticket.id} className="hover:bg-slate-50">
                    <td className="p-3">#{ticket.id}</td>
                    <td className="p-3 font-medium">{ticket.title}</td>
                    <td className="p-3"><StatusBadge status={ticket.status} /></td>
                    <td className="p-3">{ticket.priority}</td>
                    <td className="p-3 text-slate-600">
                      {ticket.assigned_agent_id
                        ? agentOptions.find((a) => a.id === ticket.assigned_agent_id)?.name ?? `Agent #${ticket.assigned_agent_id}`
                        : <span className="text-slate-400">Unassigned</span>}
                    </td>
                    <td className="p-3">
                      <div className="flex gap-2 items-center">
                        <select
                          className="border rounded px-2 py-1 text-sm"
                          value={assignments[ticket.id] ?? ""}
                          onChange={(e) =>
                            setAssignments((prev) => ({
                              ...prev,
                              [ticket.id]: Number(e.target.value),
                            }))
                          }
                        >
                          <option value="" disabled>Select agent</option>
                          {agentOptions.map((agent) => (
                            <option key={agent.id} value={agent.id}>
                              {agent.name}
                            </option>
                          ))}
                        </select>
                        <button
                          className="bg-primary text-white px-3 py-1 rounded text-sm disabled:opacity-50"
                          disabled={!assignments[ticket.id] || assignMutation.isPending}
                          onClick={() => handleAssign(ticket.id)}
                        >
                          {assignMutation.isPending ? "..." : ticket.assigned_agent_id ? "Reassign" : "Assign"}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
