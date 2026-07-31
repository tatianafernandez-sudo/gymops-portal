type Props = {
  currentStatus: string;
  nextStatus: string;
  isSaving: boolean;
  onChangeStatus: () => void;
  onEdit: () => void;
};

export default function TicketQuickActions({
  currentStatus,
  nextStatus,
  isSaving,
  onChangeStatus,
  onEdit,
}: Props) {
  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <h2 className="text-lg font-bold">
        Quick Actions
      </h2>

      <div className="mt-5 space-y-3">

        <button
          type="button"
          disabled={isSaving}
          onClick={onChangeStatus}
          className="w-full rounded-xl border border-slate-300 px-4 py-3 text-left text-sm font-semibold hover:bg-slate-50 disabled:opacity-60"
        >
          {isSaving
            ? "Updating..."
            : `Change Status → ${nextStatus}`}
        </button>

        <button
          type="button"
          onClick={onEdit}
          className="w-full rounded-xl border border-slate-300 px-4 py-3 text-left text-sm font-semibold hover:bg-slate-50"
        >
          Edit Ticket
        </button>

        <button
          type="button"
          disabled
          className="w-full cursor-not-allowed rounded-xl border border-slate-300 px-4 py-3 text-left text-sm text-slate-400"
        >
          Upload Photos (Coming Soon)
        </button>

        <button
          type="button"
          disabled
          className="w-full cursor-not-allowed rounded-xl border border-slate-300 px-4 py-3 text-left text-sm text-slate-400"
        >
          Create Vendor Work Order (Coming Soon)
        </button>

      </div>
    </article>
  );
}