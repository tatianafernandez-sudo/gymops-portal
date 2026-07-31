import { Ticket } from "./types";

type Props = {
  ticket: Ticket;
  isSaving: boolean;
  onChange: (ticket: Ticket) => void;
  onSave: () => void;
  onCancel: () => void;
};

export default function TicketEditForm({
  ticket,
  isSaving,
  onChange,
  onSave,
  onCancel,
}: Props) {
  return (
    <section className="rounded-2xl border border-blue-200 bg-white p-6 shadow-sm lg:p-8">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-xl font-bold">Edit Ticket</h2>

          <p className="mt-1 text-sm text-slate-500">
            Update the ticket information and save your changes.
          </p>
        </div>

        <p className="text-sm font-bold text-blue-600">
          {ticket.id}
        </p>
      </div>

      <div className="mt-6 grid gap-6 md:grid-cols-2">
        <label className="block md:col-span-2">
          <span className="text-sm font-semibold">
            Ticket Title
          </span>

          <input
            type="text"
            value={ticket.title}
            onChange={(event) =>
              onChange({
                ...ticket,
                title: event.target.value,
              })
            }
            className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:border-blue-500"
          />
        </label>

        <label className="block">
          <span className="text-sm font-semibold">
            Status
          </span>

          <select
            value={ticket.status}
            onChange={(event) =>
              onChange({
                ...ticket,
                status: event.target.value,
              })
            }
            className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm outline-none focus:border-blue-500"
          >
            <option value="Open">Open</option>
            <option value="Assigned">Assigned</option>
            <option value="In Progress">In Progress</option>
            <option value="Waiting on Vendor">
              Waiting on Vendor
            </option>
            <option value="Vendor Scheduled">
              Vendor Scheduled
            </option>
            <option value="Completed">Completed</option>
            <option value="Closed">Closed</option>
          </select>
        </label>

        <label className="block">
          <span className="text-sm font-semibold">
            Priority
          </span>

          <select
            value={ticket.priority}
            onChange={(event) =>
              onChange({
                ...ticket,
                priority: event.target.value,
              })
            }
            className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm outline-none focus:border-blue-500"
          >
            <option value="Low">Low</option>
            <option value="Medium">Medium</option>
            <option value="High">High</option>
            <option value="Critical">Critical</option>
          </select>
        </label>

        <label className="block">
          <span className="text-sm font-semibold">
            Category
          </span>

          <input
            type="text"
            value={ticket.category}
            onChange={(event) =>
              onChange({
                ...ticket,
                category: event.target.value,
              })
            }
            className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:border-blue-500"
          />
        </label>

        <label className="block">
          <span className="text-sm font-semibold">
            Assign To
          </span>

          <select
            value={ticket.assignedTo}
            onChange={(event) =>
              onChange({
                ...ticket,
                assignedTo: event.target.value,
              })
            }
            className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm outline-none focus:border-blue-500"
          >
            <option value="Unassigned">Unassigned</option>
            <option value="Operations">Operations</option>
            <option value="General Manager">
              General Manager
            </option>
            <option value="Assistant General Manager">
              Assistant General Manager
            </option>
            <option value="Maintenance Team">
              Maintenance Team
            </option>
            <option value="Housekeeping">
              Housekeeping
            </option>
            <option value="Front Desk">Front Desk</option>
            <option value="IT">IT</option>
            <option value="Outside Vendor">
              Outside Vendor
            </option>
          </select>
        </label>

        <label className="block">
          <span className="text-sm font-semibold">
            Target Due Date
          </span>

          <input
            type="date"
            value={ticket.dueDate || ""}
            onChange={(event) =>
              onChange({
                ...ticket,
                dueDate: event.target.value,
              })
            }
            className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:border-blue-500"
          />
        </label>

        <label className="block">
          <span className="text-sm font-semibold">
            Area of Club
          </span>

          <input
            type="text"
            value={ticket.area || ""}
            onChange={(event) =>
              onChange({
                ...ticket,
                area: event.target.value,
              })
            }
            className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:border-blue-500"
          />
        </label>

        <label className="block">
          <span className="text-sm font-semibold">
            Safety Risk
          </span>

          <select
            value={ticket.safetyRisk || "No"}
            onChange={(event) =>
              onChange({
                ...ticket,
                safetyRisk: event.target.value,
              })
            }
            className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm outline-none focus:border-blue-500"
          >
            <option value="No">No</option>
            <option value="Yes">Yes</option>
          </select>
        </label>

        <label className="block md:col-span-2">
          <span className="text-sm font-semibold">
            Description
          </span>

          <textarea
            rows={5}
            value={ticket.description || ""}
            onChange={(event) =>
              onChange({
                ...ticket,
                description: event.target.value,
              })
            }
            className="mt-2 w-full resize-y rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:border-blue-500"
          />
        </label>
      </div>

      <div className="mt-6 flex flex-col-reverse justify-end gap-3 sm:flex-row">
        <button
          type="button"
          disabled={isSaving}
          onClick={onCancel}
          className="rounded-xl border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-60"
        >
          Cancel
        </button>

        <button
          type="button"
          disabled={isSaving}
          onClick={onSave}
          className="rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isSaving ? "Saving..." : "Save Changes"}
        </button>
      </div>
    </section>
  );
}