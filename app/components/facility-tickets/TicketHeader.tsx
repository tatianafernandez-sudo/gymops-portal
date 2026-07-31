import Link from "next/link";
import { Ticket } from "./types";
import {
  getPriorityStyle,
  getStatusStyle,
} from "./utils";

type Props = {
  ticket: Ticket;
  onEdit: () => void;
};

export default function TicketHeader({
  ticket,
  onEdit,
}: Props) {
  return (
    <header className="border-b border-slate-200 bg-white px-6 py-5 lg:px-10">
      <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
        <div>
          <Link
            href="/facility-tickets"
            className="text-sm font-semibold text-blue-600 hover:text-blue-700"
          >
            ← Back to Facility Tickets
          </Link>

          <div className="mt-4 flex flex-wrap items-center gap-3">
            <p className="text-sm font-bold text-blue-600">
              {ticket.id}
            </p>

            <span
              className={`rounded-full px-3 py-1 text-xs font-semibold ${getPriorityStyle(
                ticket.priority
              )}`}
            >
              {ticket.priority}
            </span>

            <span
              className={`rounded-full px-3 py-1 text-xs font-semibold ${getStatusStyle(
                ticket.status
              )}`}
            >
              {ticket.status}
            </span>
          </div>

          <h1 className="mt-3 text-2xl font-bold lg:text-3xl">
            {ticket.title}
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            Submitted {ticket.submitted}
          </p>
        </div>

        <button
          onClick={onEdit}
          className="rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-700"
        >
          Edit Ticket
        </button>
      </div>
    </header>
  );
}