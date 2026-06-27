import { TicketStatus } from "@/types";

const colors: Record<TicketStatus, string> = {
  OPEN: "bg-blue-100 text-blue-700",
  IN_PROGRESS: "bg-amber-100 text-amber-700",
  RESOLVED: "bg-green-100 text-green-700",
  CLOSED: "bg-slate-200 text-slate-600",
};

export default function StatusBadge({ status }: { status: TicketStatus }) {
  return <span className={`px-2 py-1 rounded text-xs font-semibold ${colors[status]}`}>{status.replace("_", " ")}</span>;
}
