import Link from "next/link";
import StatusBadge from "./StatusBadge";
import { Ticket } from "@/types";

export default function TicketCard({ ticket }: { ticket: Ticket }) {
  return (
    <Link href={`/tickets/${ticket.id}`} className="block bg-white p-4 rounded border shadow-sm hover:shadow-md transition">
      <div className="flex items-center justify-between">
        <h3 className="font-semibold text-lg">{ticket.title}</h3>
        <StatusBadge status={ticket.status} />
      </div>
      <p className="text-sm text-slate-600 mt-2 line-clamp-2">{ticket.description}</p>
      <div className="text-xs text-slate-500 mt-2">Priority: {ticket.priority}</div>
    </Link>
  );
}
