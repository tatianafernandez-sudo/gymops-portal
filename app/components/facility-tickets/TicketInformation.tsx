import { Ticket } from "./types";
import { formatDueDate } from "./utils";

type Props = {
  ticket: Ticket;
};

export default function TicketInformation({ ticket }: Props) {
  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <h2 className="text-lg font-bold">Ticket Information</h2>

      <dl className="mt-6 space-y-5">
        <div>
          <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500">
            Location
          </dt>

          <dd className="mt-1 font-medium">
            {ticket.location}
          </dd>
        </div>

        <div>
          <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500">
            Area of Club
          </dt>

          <dd className="mt-1 font-medium">
            {ticket.area || "Not specified"}
          </dd>
        </div>

        <div>
          <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500">
            Category
          </dt>

          <dd className="mt-1 font-medium">
            {ticket.category}
          </dd>
        </div>

        <div>
          <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500">
            Assigned To
          </dt>

          <dd className="mt-1 font-medium">
            {ticket.assignedTo}
          </dd>
        </div>

        <div>
          <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500">
            Status
          </dt>

          <dd className="mt-1">
            <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-700">
              {ticket.status}
            </span>
          </dd>
        </div>

        <div>
          <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500">
            Priority
          </dt>

          <dd className="mt-1">
            <span className="rounded-full bg-orange-100 px-3 py-1 text-xs font-semibold text-orange-700">
              {ticket.priority}
            </span>
          </dd>
        </div>

        <div>
          <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500">
            Target Due Date
          </dt>

          <dd className="mt-1 font-medium">
            {formatDueDate(ticket.dueDate)}
          </dd>
        </div>

        <div>
          <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500">
            Safety Risk
          </dt>

          <dd className="mt-1">
            <span
              className={`rounded-full px-3 py-1 text-xs font-semibold ${
                ticket.safetyRisk === "Yes"
                  ? "bg-red-100 text-red-700"
                  : "bg-green-100 text-green-700"
              }`}
            >
              {ticket.safetyRisk || "No"}
            </span>
          </dd>
        </div>

        <div>
          <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500">
            Last Updated
          </dt>

          <dd className="mt-1 font-medium">
            {ticket.lastUpdated || "Never"}
          </dd>
        </div>
      </dl>
    </article>
  );
}