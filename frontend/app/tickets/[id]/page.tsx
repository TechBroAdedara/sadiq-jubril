"use client";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { addComment, fetchTicket, getComments, updateTicket } from "@/services/tickets";
import { useParams } from "next/navigation";
import { useState } from "react";
import StatusBadge from "@/components/StatusBadge";
import { TicketStatus } from "@/types";
import { getTokenRole } from "@/lib/auth";

const STATUS_OPTIONS: TicketStatus[] = ["OPEN", "IN_PROGRESS", "RESOLVED", "CLOSED"];

export default function TicketDetailPage() {
  const params = useParams();
  const id = Number(params?.id);
  const queryClient = useQueryClient();
  const role = getTokenRole();
  const canManage = role === "agent" || role === "admin";

  const { data: ticket } = useQuery({ queryKey: ["ticket", id], queryFn: () => fetchTicket(id), enabled: !!id });
  const { data: comments } = useQuery({ queryKey: ["comments", id], queryFn: () => getComments(id), enabled: !!id });
  const [message, setMessage] = useState("");
  const [newStatus, setNewStatus] = useState<TicketStatus | "">("");

  const commentMutation = useMutation({
    mutationFn: () => addComment(id, message),
    onSuccess: () => {
      setMessage("");
      queryClient.invalidateQueries({ queryKey: ["comments", id] });
    }
  });

  const statusMutation = useMutation({
    mutationFn: (status: TicketStatus) => updateTicket(id, { status }),
    onSuccess: () => {
      setNewStatus("");
      queryClient.invalidateQueries({ queryKey: ["ticket", id] });
    }
  });

  if (!ticket) return <p>Loading...</p>;

  return (
    <div className="space-y-4">
      <div className="bg-white p-6 rounded shadow">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold">{ticket.title}</h1>
          <StatusBadge status={ticket.status} />
        </div>

        <p className="mt-2 text-slate-700 whitespace-pre-line">{ticket.description}</p>

        <div className="flex gap-4 text-sm text-slate-500 mt-3">
          <span>Priority: {ticket.priority}</span>
          {ticket.user && <span>Created by: {ticket.user.name}</span>}
          {ticket.assigned_agent && <span>Assigned to: {ticket.assigned_agent.name}</span>}
        </div>

        {canManage && (
          <div className="flex gap-2 items-center mt-4 pt-4 border-t">
            <label className="font-semibold text-sm">Status:</label>
            <select
              className="border rounded px-2 py-1 text-sm"
              value={newStatus}
              onChange={(e) => setNewStatus(e.target.value as TicketStatus)}
            >
              <option value="">{ticket.status.replace("_", " ")}</option>
              {STATUS_OPTIONS.filter((s) => s !== ticket.status).map((s) => (
                <option key={s} value={s}>{s.replace("_", " ")}</option>
              ))}
            </select>
            <button
              className="bg-primary text-white px-3 py-1 rounded text-sm disabled:opacity-50"
              disabled={!newStatus || statusMutation.isPending}
              onClick={() => statusMutation.mutate(newStatus as TicketStatus)}
            >
              {statusMutation.isPending ? "Updating..." : "Update"}
            </button>
          </div>
        )}
      </div>

      <div className="bg-white p-4 rounded shadow space-y-3">
        <h3 className="font-semibold">Comments</h3>
        <div className="space-y-2">
          {comments?.map((c) => (
            <div key={c.id} className="border p-2 rounded">
              <div className="text-xs text-slate-500">{new Date(c.created_at).toLocaleString()}</div>
              <p>{c.message}</p>
            </div>
          )) || <p className="text-sm text-slate-500">No comments yet</p>}
        </div>
        <textarea className="w-full border p-2 rounded" rows={3} placeholder="Add a comment" value={message} onChange={(e) => setMessage(e.target.value)} />
        <button className="bg-primary text-white px-3 py-2 rounded" onClick={() => commentMutation.mutate()} disabled={commentMutation.isPending || !message}>
          {commentMutation.isPending ? "Posting..." : "Post Comment"}
        </button>
      </div>
    </div>
  );
}
