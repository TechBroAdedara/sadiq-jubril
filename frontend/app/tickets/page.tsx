"use client";
import { useQuery } from "@tanstack/react-query";
import { fetchTickets } from "@/services/tickets";
import TicketCard from "@/components/TicketCard";
import Link from "next/link";

export default function TicketsPage() {
  const { data, isLoading } = useQuery({ queryKey: ["tickets"], queryFn: () => fetchTickets() });

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Tickets</h1>
        <Link href="/tickets/new" className="bg-primary text-white px-3 py-2 rounded">New Ticket</Link>
      </div>
      {isLoading && <p>Loading...</p>}
      <div className="grid md:grid-cols-2 gap-3">
        {data?.items?.map((ticket: any) => (
          <TicketCard key={ticket.id} ticket={ticket} />
        ))}
      </div>
    </div>
  );
}
