type Props = {
  note: string;
  createdBy: string;
  isSavingNote: boolean;
  onNoteChange: (value: string) => void;
  onCreatedByChange: (value: string) => void;
  onSubmit: () => void;
};

export default function TicketNotes({
  note,
  createdBy,
  isSavingNote,
  onNoteChange,
  onCreatedByChange,
  onSubmit,
}: Props) {
  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:p-8">
      <h2 className="text-xl font-bold">Add Internal Note</h2>

      <p className="mt-1 text-sm text-slate-500">
        Add updates, vendor information, repair progress, or
        management notes.
      </p>

      <div className="mt-6 grid gap-5">
        <label className="block">
          <span className="text-sm font-semibold">Added By</span>

          <input
            type="text"
            value={createdBy}
            onChange={(event) =>
              onCreatedByChange(event.target.value)
            }
            placeholder="Operations"
            className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:border-blue-500"
          />
        </label>

        <label className="block">
          <span className="text-sm font-semibold">Note</span>

          <textarea
            rows={5}
            value={note}
            onChange={(event) =>
              onNoteChange(event.target.value)
            }
            placeholder="Example: Vendor contacted and scheduled for Friday."
            className="mt-2 w-full resize-y rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:border-blue-500"
          />
        </label>

        <div className="flex justify-end">
          <button
            type="button"
            disabled={isSavingNote || !note.trim()}
            onClick={onSubmit}
            className="rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isSavingNote ? "Adding Note..." : "Add Internal Note"}
          </button>
        </div>
      </div>
    </article>
  );
}